
import { Component, effect, input, output, signal } from '@angular/core';
import {
  FormField,
  form,
  min,
  minLength,
  required,
  submit,
} from '@angular/forms/signals';

import { ProductData, IProduct } from '../../../models';

@Component({
  selector: 'app-product-form',
  imports: [FormField],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  product = input<IProduct | undefined>();

  submittedProduct = output<FormData>();

  imageFile = signal<File | null>(null);
  imageError = signal('');
  imagePreview = signal<string | undefined>(undefined);

  productModel = signal<ProductData>({
    title: '',
    price: 0,
    stock: 0,
    category: '',
    description: '',
  });

  productForm = form(this.productModel, (path) => {
    required(path.title, { message: 'Title is required' });
    minLength(path.title, 3, {
      message: 'Title must be at least 3 characters',
    });

    required(path.price, { message: 'Price is required' });
    min(path.price, 1, {
      message: 'Price must be greater than 0',
    });

    required(path.stock, { message: 'Stock is required' });
    min(path.stock, 0, {
      message: 'Stock cannot be negative',
    });

    required(path.category, { message: 'Category is required' });

    required(path.description, {
      message: 'Description is required',
    });
    minLength(path.description, 10, {
      message: 'Description must be at least 10 characters',
    });
  });

  constructor() {
    effect(() => {
      const product = this.product();

      if (!product) return;

      this.productModel.set({
        title: product.title ?? '',
        price: product.price ?? 0,
        stock: product.stock ?? 0,
        category: typeof product.category === 'string'
          ? product.category
          : '',
        description: product.description ?? '',
      });

      this.imagePreview.set(product.images?.[0]?.url);
    });
  }

  showError(field: any) {
    return field.errors().length > 0 &&
      (field.touched() || field.dirty());
  }

  errorMessage(field: any) {
    const errors = field.errors();
    return errors.length ? errors[0].message : '';
  }

  onImageChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      this.imageError.set('Only JPEG, PNG and WEBP images are allowed');
      input.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.imageError.set('Image must be below 5MB');
      input.value = '';
      return;
    }

    this.imageError.set('');
    this.imageFile.set(file);
    this.imagePreview.set(URL.createObjectURL(file));
  }

  onSubmit(event: SubmitEvent) {
    event.preventDefault();

    submit(this.productForm, async () => {
      const productData = this.productModel();
      const file = this.imageFile();

      if (!this.product() && !file) {
        this.imageError.set('Product image is required');
        return;
      }

      const formData = new FormData();

      formData.append('title', productData.title);
      formData.append('price', String(productData.price));
      formData.append('stock', String(productData.stock));
      formData.append('category', productData.category);
      formData.append('description', productData.description);

      if (file) {
        formData.append('images', file);
      }

      this.submittedProduct.emit(formData);
    });
  }
}
