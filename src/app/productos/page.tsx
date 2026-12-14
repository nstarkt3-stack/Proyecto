'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';

const CATEGORIES = ['Todos', 'Calentadores', 'Cocina', 'Hogar', 'Refrigeración'];

function CatalogoContent() {
  const { products } = useStore();
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('categoria') || 'Todos';

  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [search, setSearch] = useState('');

  const filtered = products.filter((p) => {
    const matchesCat = selectedCat === 'Todos' || p.category === selectedCat;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <p className="text-[11px] font-bold tracking-widest uppercase text-[#F2673A] mb-2">
        CATÁLOGO COMPLETO
      </p>
      <h1 className="text-4xl md:text-5xl font-black text-[#111521] mb-3">
        Electrodomésticos
      </h1>
      <p className="text-gray-500 mb-10">
        Cocina, refrigeración, hogar y calentadores. Todo lo que necesitas para equipar tu espacio.
      </p>

      {/* Filtros y Buscador */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-gray-200 mb-10">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                selectedCat === cat
                  ? 'bg-[#111521] text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-400'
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
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#111521]"
          />
        </div>
      </div>

      {/* Grid de productos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default function ProductosPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Cargando catálogo...</div>}>
      <CatalogoContent />
    </Suspense>
  );
}