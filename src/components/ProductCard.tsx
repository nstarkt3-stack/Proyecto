'use client';

import { ShoppingCart } from 'lucide-react';
import { Product } from '@/types/store';
import { useStore } from '@/context/StoreContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, theme } = useStore();
  const isOutOfStock = product.stock <= 0;
  const isDark = theme === 'dark';

  const formatPrice = (val: number) =>
    val.toLocaleString('es-ES', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + ' US$';

  return (
    <div
      className={`rounded-3xl border overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between group ${
        isDark
          ? 'bg-[#181E2C] border-gray-800 text-white'
          : 'bg-white border-gray-100 text-[#111521]'
      }`}
    >
      <div>
        <div className="relative h-64 bg-gray-200 dark:bg-gray-800 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover group-hover:scale-105 transition duration-500 ${
              isOutOfStock ? 'opacity-50 grayscale' : ''
            }`}
          />
          {product.discountPercent && !isOutOfStock && (
            <span className="absolute top-3 left-3 bg-[#F2673A] text-white text-xs font-bold px-3 py-1 rounded-full">
              -{product.discountPercent}%
            </span>
          )}
          {isOutOfStock && (
            <span className="absolute top-3 left-3 bg-[#111521] text-white text-xs font-bold px-3 py-1 rounded-full">
              Sin stock
            </span>
          )}
        </div>

        <div className="p-6 pb-3">
          <p className="text-[11px] font-bold tracking-wider uppercase text-[#F2673A] mb-1">
            {product.category}
          </p>
          <h3
            className={`text-lg font-extrabold leading-snug mb-2 ${
              isDark ? 'text-white' : 'text-[#111521]'
            }`}
          >
            {product.name}
          </h3>
          <p
            className={`text-xs line-clamp-2 leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-gray-500'
            }`}
          >
            {product.description}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span
            className={`text-base font-black ${
              isDark ? 'text-white' : 'text-[#111521]'
            }`}
          >
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <button
          onClick={() => addToCart(product)}
          disabled={isOutOfStock}
          title={isOutOfStock ? 'Producto agotado' : 'Agregar al carrito'}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
            isOutOfStock
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-[#F2673A] text-white hover:bg-[#d9552a] cursor-pointer'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}