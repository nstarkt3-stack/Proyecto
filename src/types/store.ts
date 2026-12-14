export type Category = 'Calentadores' | 'Cocina' | 'Hogar' | 'Refrigeración';

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  cost: number;
  originalPrice?: number;
  discountPercent?: number;
  image: string;
  stock: number;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface SaleItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  cost: number;
}

export interface SaleRecord {
  id: string;
  orderCode: string;
  date: string;
  items: SaleItem[];
  totalRevenue: number;
  totalProfit: number;
}