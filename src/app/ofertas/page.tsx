'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';

const CATEGORIES = ['Todos', 'Calentadores', 'Cocina', 'Hogar', 'Refrigeración'];

export default function OfertasPage() {
  const { products } = useStore();
  const [selectedCat, setSelectedCat] = useState('Todos');
  const [search, setSearch] = useState('');

  const offerProducts = products.filter((p) => {
    const isOffer = (p.discountPercent && p.discountPercent > 0) || p.originalPrice;
    const matchesCat = selectedCat === 'Todos' || p.category === selectedCat;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return isOffer && matchesCat && matchesSearch;
  });

  return (
    <div>
      {/* Banner Naranja */}
      <div className="bg-[#F2673A] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] font-bold tracking-widest uppercase text-white/80 mb-3">
            PRECIOS ESPECIALES
          </p>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4">
            Grandes productos.
            <br />
            Mejores precios.
          </h1>
          <p className="text-white/90 text-sm md:text-base">
            Aprovecha descuentos seleccionados por tiempo limitado.
          </p>
        </div>
      </div>

      {/* Filtros y Productos */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-gray-200 mb-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#111521] text-white'
                    : 'bg-white border border-gray-200 text-gray-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-full text-sm focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offerProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}