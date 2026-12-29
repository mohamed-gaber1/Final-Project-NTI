import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../components/card/card';
import { ProductService } from '../../services/product-service';
import { IProduct } from '../../models';

interface IPromoCategory {
  label: string;
  value: string;
  tone: 'surface' | 'ink';
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, Card],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private productService = inject(ProductService);

  products = signal<IProduct[]>([]);
  loading = signal(false);

  // The backend stores these category slugs; the labels are what people read.
  // The hero column holds two stacked cards (kit), the chips row lists all three.
  heroCategories: IPromoCategory[] = [
    { label: 'Sports', value: 'Sportes', tone: 'surface' },
    { label: 'Clothes', value: 'Colses', tone: 'ink' },
  ];

  promoCategories: IPromoCategory[] = [
    { label: 'Sports', value: 'Sportes', tone: 'surface' },
    { label: 'Clothes', value: 'Colses', tone: 'ink' },
    { label: 'Electronics', value: 'Electronics', tone: 'surface' },
  ];

  constructor() {
    this.loadProducts();
  }

  async loadProducts() {
    this.loading.set(true);

    try {
      const response = await this.productService.getProducts({
        page: 1,
        limit: 4,
      });

      this.products.set(response?.Data ?? response?.data ?? []);
    } catch (error) {
      console.error('Failed to load featured products', error);
    } finally {
      this.loading.set(false);
    }
  }
}
