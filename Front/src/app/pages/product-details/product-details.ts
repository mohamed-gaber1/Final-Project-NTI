import { Component, effect, inject, input, signal, untracked } from '@angular/core';
import { IProduct } from '../../models';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  private productService = inject(ProductService);

  id = input.required<string>();
  product = signal<IProduct | null>(null);
  error = signal('');

  constructor() {
    // Reload whenever the route id changes
    effect(() => {
      this.id();
      untracked(() => this.loadProduct());
    });
  }

  async loadProduct() {
    const id = this.id();
    this.error.set('');
    this.product.set(null);

    try {
      const response = await this.productService.getProduct(id);
      if (id !== this.id()) return; // ignore stale responses

      // Same envelope handling as the home page
      const product = response?.Data ?? response?.data;

      if (product) {
        this.product.set(product);
      } else {
        this.error.set('Product not found.');
      }
    } catch (error: any) {
      if (id !== this.id()) return;
      this.error.set(error?.error?.message ?? 'Could not load this product.');
    }
  }

  imageUrl() {
    return this.product()?.images?.[0]?.url ?? 'https://placehold.co/600x400?text=No+Image';
  }

  // The API stores category slugs (Sportes, Colses); show the readable label.
  private readonly categoryLabels: Record<string, string> = {
    Sportes: 'Sports',
    Colses: 'Clothes',
    Electronics: 'Electronics',
  };

  categoryName() {
    const category = this.product()?.category;

    if (typeof category === 'object' && category) {
      return category.name ?? '';
    }

    return category ? (this.categoryLabels[category] ?? category) : '';
  }
}
