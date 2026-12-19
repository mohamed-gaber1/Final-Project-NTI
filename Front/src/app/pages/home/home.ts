import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product-service';
import { IProduct } from '../../models';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private productService = inject(ProductService);

  products = signal<IProduct[]>([]);
  loading = signal(false);
  showCategories = false;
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
