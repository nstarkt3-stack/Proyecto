'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, SaleRecord } from '@/types/store';

type ThemeMode = 'light' | 'dark';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Calentador SmartHeat 2000W',
    category: 'Calentadores',
    description: 'Temperatura confortable con termostato inteligente, temporizador y bajo ruido.',
    price: 149.00,
    cost: 95.00,
    originalPrice: 179.00,
    discountPercent: 17,
    image: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=800&q=80',
    stock: 8,
    featured: false,
  },
  {
    id: '2',
    name: 'Licuadora PowerMix 1200',
    category: 'Cocina',
    description: 'Motor de alto rendimiento y vaso resistente para mezclas suaves en segundos.',
    price: 84.00,
    cost: 50.00,
    originalPrice: 109.00,
    discountPercent: 23,
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=800&q=80',
    stock: 12,
    featured: false,
  },
  {
    id: '3',
    name: 'Horno Compact Pro 28L',
    category: 'Cocina',
    description: 'Hornea, tuesta y gratina con control preciso y tamaño ideal para cualquier cocina.',
    price: 189.00,
    cost: 125.00,
    image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=800&q=80',
    stock: 5,
    featured: false,
  },
  {
    id: '4',
    name: 'Freidora Air Crisp 6L',
    category: 'Cocina',
    description: 'Resultados crujientes con menos aceite, pantalla digital y ocho programas.',
    price: 99.00,
    cost: 60.00,
    originalPrice: 139.00,
    discountPercent: 29,
    image: 'https://images.unsplash.com/photo-1648436916834-b08d6c959b0c?auto=format&fit=crop&w=800&q=80',
    stock: 15,
    featured: true,
  },
  {
    id: '5',
    name: 'Cafetera Barista One',
    category: 'Cocina',
    description: 'Café intenso en casa con preparación programable y jarra térmica de larga duración.',
    price: 129.00,
    cost: 80.00,
    originalPrice: 159.00,
    discountPercent: 19,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80',
    stock: 10,
    featured: true,
  },
  {
    id: '6',
    name: 'Lavadora EcoWash 12kg',
    category: 'Hogar',
    description: 'Lavado eficiente con múltiples ciclos, carga frontal y ahorro inteligente de agua.',
    price: 579.00,
    cost: 410.00,
    originalPrice: 649.00,
    discountPercent: 11,
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80',
    stock: 4,
    featured: true,
  },
  {
    id: '7',
    name: 'Refrigerador Inverter Nova 420L',
    category: 'Refrigeración',
    description: 'Refrigeración uniforme, compresor inverter silencioso y amplio espacio interior.',
    price: 899.00,
    cost: 650.00,
    originalPrice: 1099.00,
    discountPercent: 18,
    image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=800&q=80',
    stock: 3,
    featured: true,
  },
  {
    id: '8',
    name: 'Refrigerador Black Cool 360L',
    category: 'Refrigeración',
    description: 'Diseño negro contemporáneo con dispensador y control digital de temperatura.',
    price: 749.00,
    cost: 530.00,
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=800&q=80',
    stock: 0,
    featured: false,
  },
];

const createInitialSales = (): SaleRecord[] => {
  const now = new Date();
  const twoDaysAgo = new Date(now);
  twoDaysAgo.setDate(now.getDate() - 2);
  const fifteenDaysAgo = new Date(now);
  fifteenDaysAgo.setDate(now.getDate() - 15);

  return [
    {
      id: 's1',
      orderCode: 'EL-20261213-012AC6',
      date: now.toISOString(),
      items: [
        { productId: '1', name: 'Calentador SmartHeat 2000W', quantity: 1, price: 149, cost: 95 },
        { productId: '5', name: 'Cafetera Barista One', quantity: 1, price: 129, cost: 80 },
        { productId: '8', name: 'Refrigerador Black Cool 360L', quantity: 1, price: 749, cost: 530 },
      ],
      totalRevenue: 1027,
      totalProfit: 322,
    },
    {
      id: 's2',
      orderCode: 'EL-20261211-884B10',
      date: twoDaysAgo.toISOString(),
      items: [
        { productId: '4', name: 'Freidora Air Crisp 6L', quantity: 2, price: 99, cost: 60 },
      ],
      totalRevenue: 198,
      totalProfit: 78,
    },
    {
      id: 's3',
      orderCode: 'EL-20261201-449F21',
      date: fifteenDaysAgo.toISOString(),
      items: [
        { productId: '6', name: 'Lavadora EcoWash 12kg', quantity: 1, price: 579, cost: 410 },
      ],
      totalRevenue: 579,
      totalProfit: 169,
    },
  ];
};

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  sales: SaleRecord[];
  theme: ThemeMode;
  toggleTheme: () => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  confirmPurchase: () => string | null;
  addProduct: (newProd: Omit<Product, 'id'>) => void;
  deleteProduct: (id: string) => void;
  toggleOutOfStock: (id: string) => void;
  updateStock: (id: string, stock: number) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [sales, setSales] = useState<SaleRecord[]>([]);
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedProducts = localStorage.getItem('electro_products');
    const savedSales = localStorage.getItem('electro_sales');
    const savedTheme = localStorage.getItem('electro_theme') as ThemeMode | null;

    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedSales) {
      setSales(JSON.parse(savedSales));
    } else {
      setSales(createInitialSales());
    }
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem('electro_products', JSON.stringify(products));
      localStorage.setItem('electro_sales', JSON.stringify(sales));
      localStorage.setItem('electro_theme', theme);
    }
  }, [products, sales, theme, loaded]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) return prev;
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const confirmPurchase = (): string | null => {
    if (cart.length === 0) return null;

    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const randomHex = Math.random().toString(16).substring(2, 8).toUpperCase();
    const orderCode = `EL-${dateStr}-${randomHex}`;

    let totalRevenue = 0;
    let totalProfit = 0;

    const saleItems = cart.map((item) => {
      const rev = item.product.price * item.quantity;
      const prof = (item.product.price - item.product.cost) * item.quantity;
      totalRevenue += rev;
      totalProfit += prof;
      return {
        productId: item.product.id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        cost: item.product.cost,
      };
    });

    setProducts((prev) =>
      prev.map((prod) => {
        const bought = cart.find((c) => c.product.id === prod.id);
        if (!bought) return prod;
        return { ...prod, stock: Math.max(0, prod.stock - bought.quantity) };
      })
    );

    const newSale: SaleRecord = {
      id: Date.now().toString(),
      orderCode,
      date: now.toISOString(),
      items: saleItems,
      totalRevenue,
      totalProfit,
    };

    setSales((prev) => [newSale, ...prev]);
    setCart([]);
    return orderCode;
  };

  const addProduct = (newProd: Omit<Product, 'id'>) => {
    const product: Product = {
      ...newProd,
      id: Date.now().toString(),
    };
    setProducts((prev) => [product, ...prev]);
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((c) => c.product.id !== id));
  };

  const toggleOutOfStock = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, stock: p.stock > 0 ? 0 : 5 } : p
      )
    );
  };

  const updateStock = (id: string, stock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, stock) } : p))
    );
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        sales,
        theme,
        toggleTheme,
        addToCart,
        removeFromCart,
        confirmPurchase,
        addProduct,
        deleteProduct,
        toggleOutOfStock,
        updateStock,
      }}
    >
      <div
        className={
          theme === 'dark'
            ? 'dark bg-[#0F131C] text-gray-100 min-h-screen flex flex-col transition-colors'
            : 'bg-[#FAFAFB] text-[#111521] min-h-screen flex flex-col transition-colors'
        }
      >
        {children}
      </div>
    </StoreContext.Provider>
  );
}

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore debe usarse dentro de StoreProvider');
  return context;
};