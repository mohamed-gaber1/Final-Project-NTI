import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Card } from '../../components/card/card';
import { IProduct } from '../../models';
import { ProductService } from '../../services/product-service';

@Component({
  selector: 'app-products',
  imports: [Card, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);

  // Debounce timer for typing, and a counter to ignore outdated responses
  private searchTimer?: ReturnType<typeof setTimeout>;
  private requestId = 0;

  products = signal<IProduct[]>([]);
  search = signal('');
  category = signal('');
  currentPage = signal(1);
  totalPages = signal(1);
  loading = signal(false);
  error = signal('');

  constructor() {
    this.route.queryParamMap.subscribe(params => {
      this.category.set(params.get('category') ?? '');
      // The header search hands its term over in the query string.
      this.search.set(params.get('search') ?? '');
      this.loadProducts(1);
    });
  }

  async loadProducts(page = 1) {
    clearTimeout(this.searchTimer);
    const requestId = ++this.requestId;

    this.loading.set(true);
    this.error.set('');

    try {
      const response = await this.productService.getProducts({
        page,
        limit: 10,
        search: this.search(),
        category: this.category() || undefined,
      });

      // A newer request has started, so drop this result
      if (requestId !== this.requestId) return;

      this.products.set(response?.Data ?? response?.data ?? []);
      this.currentPage.set(page);

      const totalProducts = response?.productsCount ?? 0;

      this.totalPages.set(
        response?.pagination?.totalPages ??
        (Math.ceil(totalProducts / 10) || 1)
      );

    } catch (error: any) {
      if (requestId !== this.requestId) return;
      this.error.set(error?.error?.message ?? 'Could not load products.');
    } finally {
      if (requestId === this.requestId) this.loading.set(false);
    }
  }

  // Search while typing (also covers clearing the input)
  onSearchChange(value: string) {
    this.search.set(value);
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.loadProducts(1), 400);
  }

  onSearch() {
    this.loadProducts(1);
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.loadProducts(this.currentPage() + 1);
    }
  }

  previousPage() {
    if (this.currentPage() > 1) {
      this.loadProducts(this.currentPage() - 1);
    }
  }

  selectCategory(category: string) {
    this.category.set(category);
    this.loadProducts(1);
  }
}
