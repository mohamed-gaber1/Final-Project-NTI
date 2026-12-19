
export interface IApiResponse<T> {
  status: 'success' | 'error';
  message?: string;
  results?: number;
  data?: T;
  Data?: T;
  productsCount?: number;
  pagination?: IPagination;
}

export interface IPagination {
  currentPage: number;
  limit: number;
  totalPages: number;
  totalProducts?: number;
  totalCategories?: number;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin';
  image?: {
    url: string;
    public_id?: string;
  };
  isConfirmed?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface IAuthPayload {
  id: string;
  role: 'user' | 'admin';
  iat?: number;
  exp?: number;
}
