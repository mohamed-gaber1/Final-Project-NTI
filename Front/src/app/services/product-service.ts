
import { HttpClient, HttpParams, httpResource } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import { IApiResponse, IProduct } from '../models';

export interface IProductQuery {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  sort?: string;
  fields?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);

  private apiLink = `${environment.apiUrl}/products`;

  id = signal<string | undefined>(undefined);

  // Get product reactively by ID
  product = httpResource<IApiResponse<IProduct>>(() =>
    this.id() ? `${this.apiLink}/${this.id()}` : undefined
  );

  // Get All Products
  async getProducts(query: IProductQuery = {}) {
    let params = new HttpParams();

    if (query.page != null) {
      params = params.set('page', query.page);
    }

    if (query.limit != null) {
      params = params.set('limit', query.limit);
    }

    if (query.search?.trim()) {
      params = params.set('search', query.search.trim());
    }

    if (query.category) {
      params = params.set('category', query.category);
    }

    if (query.sort) {
      params = params.set('sort', query.sort);
    }

    if (query.fields) {
      params = params.set('fields', query.fields);
    }

    return await firstValueFrom(
      this.http.get<IApiResponse<IProduct[]>>(
        this.apiLink,
        { params }
      )
    );
  }

  // Get Product By ID
  async getProduct(id: string) {
    return await firstValueFrom(
      this.http.get<IApiResponse<IProduct>>(
        `${this.apiLink}/${id}`
      )
    );
  }

  // Add Product
  async addProduct(product: FormData) {
    return await firstValueFrom(
      this.http.post<IApiResponse<IProduct>>(
        this.apiLink,
        product
      )
    );
  }

  // Keep old method name for existing components
  async createProduct(data: FormData) {
    return await this.addProduct(data);
  }

  // Edit Product
  async editProduct(id: string, product: FormData) {
    return await firstValueFrom(
      this.http.patch<IApiResponse<IProduct>>(
        `${this.apiLink}/${id}`,
        product
      )
    );
  }

  // Update Product using selected ID
  async updateProduct(data: FormData) {
    const id = this.id();

    if (!id) {
      throw new Error('Product ID is required');
    }

    return await this.editProduct(id, data);
  }

  // Delete Product
  async deleteProduct(id: string) {
    return await firstValueFrom(
      this.http.delete<IApiResponse<null>>(
        `${this.apiLink}/${id}`
      )
    );
  }

  // Get Deleted Products
  async getDeletedProducts() {
    return await firstValueFrom(
      this.http.get<IApiResponse<IProduct[]>>(
        `${this.apiLink}/deleted`
      )
    );
  }
  // Soft Delete Product
  async softDeleteProduct(id: string) {
    return await firstValueFrom(
      this.http.patch<IApiResponse<IProduct>>(
        `${this.apiLink}/${id}/soft-delete`,
        {}
      )
    );
  }
}
