
export interface IProductImage {
  _id?: string;
  url: string;
  public_id?: string;
}

export interface ICategory {
  _id: string;
  name: string;
  description?: string;
  images?: ICategoryImage[];
  banner?: ICategoryBanner;
}

export interface ICategoryImage {
  _id?: string;
  name: string;
  description?: string;
  url: string;
  public_id?: string;
}

export interface ICategoryBanner {
  title?: string;
  description?: string;
  image?: {
    url: string;
    public_id?: string;
  };
}

export interface IProduct {
  _id: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  category: ICategory | string;
  rating: number;
  ratingCount: number;
  images: IProductImage[];
  createdAt?: string;
  updatedAt?: string;
}

// Product data sent to backend
export interface ProductData {
  title: string;
  price: number;
  stock: number;
  category: string;
  description: string;
}

// Product with frontend-only properties
export interface IProductViewModel extends IProduct {
  isAdded?: boolean;
  isFavorite?: boolean;
}
