import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IProduct } from '../../../models';
import { ProductService } from '../../../services/product-service';

@Component({
  selector: 'app-manage-products',
  imports: [ReactiveFormsModule],
  templateUrl: './manage-products.html',
  styleUrl: './manage-products.css',
})
export class ManageProducts {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);

  products = signal<IProduct[]>([]);
  categories = ['Sportes', 'Colses', 'Electronics'];

  editingId = signal<string | null>(null);
  error = signal('');
  message = signal('');
  loading = signal(false);

  selectedImages: File[] = [];
  saving = signal(false);
  private imageInput = viewChild<ElementRef<HTMLInputElement>>('imageInput');

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    price: [1, [Validators.required, Validators.min(1)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    category: ['', [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(10)]],
  });

  constructor() {
    this.load();
  }

  async load() {
    this.loading.set(true);
    this.error.set('');

    try {
      const response: any = await this.productService.getProducts({ page: 1, limit: 100 });
      this.products.set(response?.Data ?? response?.data ?? []);
    } catch (error: any) {
      this.error.set(error?.error?.message ?? 'Could not load products.');
    } finally {
      this.loading.set(false);
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    this.selectedImages = Array.from(input.files ?? []).slice(0, 5);
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.saving()) return;

    if (!this.editingId() && this.selectedImages.length === 0) {
      this.error.set('Add at least one product image.');
      return;
    }

    const data = new FormData();

    data.append('title', this.form.value.title!);
    data.append('price', String(this.form.value.price!));
    data.append('stock', String(this.form.value.stock!));
    data.append('category', this.form.value.category!);
    data.append('description', this.form.value.description!);

    this.selectedImages.forEach((image) => {
      data.append('images', image);
    });

    this.error.set('');
    this.message.set('');

    this.saving.set(true);

    try {
      const id = this.editingId();

      if (id) {
        await this.productService.editProduct(id, data);
        this.message.set('Product updated successfully.');
      } else {
        await this.productService.addProduct(data);
        this.message.set('Product added successfully.');
      }

      this.resetForm();
      await this.load();
    } catch (error: any) {
      this.error.set(
        error?.error?.message ?? error?.error?.errors?.[0]?.msg ?? 'Could not save the product.'
      );
    } finally {
      this.saving.set(false);
    }
  }

  edit(product: IProduct) {
    this.editingId.set(product._id);

    this.clearImages();
    this.form.setValue({
      title: product.title,
      price: product.price,
      stock: product.stock ?? 0,
      category: this.categoryName(product),
      description: product.description,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async remove(product: IProduct) {
    if (!confirm(`Delete ${product.title}?`)) return;

    this.error.set('');
    this.message.set('');

    try {
      await this.productService.deleteProduct(product._id);
      this.message.set('Product deleted.');
      if (this.editingId() === product._id) this.resetForm();
      await this.load();
    } catch (error: any) {
      this.error.set(error?.error?.message ?? 'Could not delete the product.');
    }
  }

  resetForm() {
    this.editingId.set(null);
    this.clearImages();

    this.form.reset({
      title: '',
      price: 1,
      stock: 0,
      category: '',
      description: '',
    });
  }

  private clearImages() {
    this.selectedImages = [];
    const input = this.imageInput()?.nativeElement;
    if (input) input.value = '';
  }

  // The API stores category slugs (Sportes, Colses); show the readable label.
  private readonly categoryLabels: Record<string, string> = {
    Sportes: 'Sports',
    Colses: 'Clothes',
    Electronics: 'Electronics',
  };

  categoryName(product: IProduct) {
    if (typeof product.category === 'string') {
      return this.categoryLabels[product.category] ?? product.category;
    }

    return product.category?.name ?? '';
  }
}
