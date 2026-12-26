export type ProductStatus = 'In stock' | 'Low stock' | 'Out of stock';

export interface Product {
  sku: string;
  name: string;
  category: string;
  status: ProductStatus;
  stock: number;
  price: number;
}
