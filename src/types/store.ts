export type Category = 'Calentadores' | 'Cocina' | 'Hogar' | 'Refrigeración';

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  cost: number; // Para calcular el margen de ganancia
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

export interface SaleRecord {
  id: string;
  orderCode: string;
  date: string; // ISO String
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
    cost: number;
  }[];
  totalRevenue: number;
  totalProfit: number;
}