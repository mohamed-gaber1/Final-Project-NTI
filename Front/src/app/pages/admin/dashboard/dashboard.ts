import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IProduct } from '../../../models';
import { ProductService } from '../../../services/product-service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private productService = inject(ProductService);

  totalProducts = signal(0);
  outOfStock = signal(0);
  loading = signal(true);
  error = signal('');

  constructor() {
    this.load();
  }

  async load() {
    this.loading.set(true);
    this.error.set('');

    try {
      const response: any = await this.productService.getProducts({ page: 1, limit: 100 });
      const list: IProduct[] = response?.Data ?? response?.data ?? [];

      this.totalProducts.set(response?.pagination?.totalProducts ?? list.length);
      this.outOfStock.set(list.filter((product) => !product.stock).length);
    } catch (error: any) {
      this.error.set(error?.error?.message ?? 'Could not load the dashboard numbers.');
    } finally {
      this.loading.set(false);
    }
  }
}
