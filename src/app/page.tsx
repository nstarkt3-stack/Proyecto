'use client';

import Link from 'next/link';
import { ArrowRight, ShieldCheck, Truck, Lock } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';

export default function HomePage() {
  const { products } = useStore();
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const heroProduct = products.find((p) => p.name.includes('Freidora')) || products[0];

  const categories = [
    {
      num: '01',
      name: 'Calentadores',
      desc: 'Confort y temperatura ideal en todos tus espacios.',
      bg: 'bg-[#FDF4D7]',
      text: 'text-[#111521]',
      numColor: 'text-[#E5D49B]',
    },
    {
      num: '02',
      name: 'Cocina',
      desc: 'Preparación, cocción y pequeños aliados para cada receta.',
      bg: 'bg-[#FCE9E1]',
      text: 'text-[#F2673A]',
      numColor: 'text-[#F3C5B4]',
    },
    {
      num: '03',
      name: 'Hogar',
      desc: 'Soluciones prácticas para limpieza y cuidado diario.',
      bg: 'bg-[#E5F2E8]',
      text: 'text-[#2D6A4F]',
      numColor: 'text-[#B7D8BF]',
    },
    {
      num: '04',
      name: 'Refrigeración',
      desc: 'Frescura eficiente para conservar mejor tus alimentos.',
      bg: 'bg-[#E6EFFC]',
      text: 'text-[#2563EB]',
      numColor: 'text-[#B8CEF5]',
    },
  ];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block bg-[#FCE9E1] text-[#F2673A] text-[11px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            TECNOLOGÍA PARA TU HOGAR
          </span>

          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-[#111521] leading-[1.08] mb-6">
            Todo funciona{' '}
            <span className="text-[#F2673A] block">mejor en casa.</span>
          </h1>

          <p className="text-gray-500 text-lg max-w-md mb-8 leading-relaxed">
            Electrodomésticos confiables, eficientes y pensados para hacer más fácil cada momento de tu día.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <Link
              href="/productos"
              className="bg-[#111521] text-white font-semibold px-7 py-4 rounded-full flex items-center gap-2 hover:bg-[#F2673A] transition"
            >
              Explorar productos <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/ofertas"
              className="bg-white border border-gray-200 text-[#111521] font-semibold px-7 py-4 rounded-full hover:border-gray-400 transition"
            >
              Ver ofertas
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-gray-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#F2673A]" /> Garantía oficial
            </span>
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#F2673A]" /> Entrega rápida
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-[#F2673A]" /> Pago seguro
            </span>
          </div>
        </div>

        {/* Columna derecha Hero con círculo naranja */}
        <div className="relative flex justify-center items-center">
          <div className="w-80 h-80 md:w-[440px] md:h-[440px] rounded-full bg-[#F2673A] absolute right-4 md:right-8" />
          <div className="relative z-10 w-72 md:w-80 h-[430px] rounded-2xl overflow-hidden shadow-2xl bg-black">
            {heroProduct && (
              <img
                src={heroProduct.image}
                alt={heroProduct.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {heroProduct && (
            <div className="absolute bottom-6 left-4 md:left-12 z-20 bg-white p-5 rounded-2xl shadow-xl border border-gray-100">
              <p className="text-[10px] font-bold tracking-widest uppercase text-[#F2673A] mb-1">
                RECOMENDADO
              </p>
              <p className="font-extrabold text-[#111521] text-sm">
                {heroProduct.name}
              </p>
              <p className="font-black text-[#111521] text-base mt-0.5">
                ${heroProduct.price.toFixed(2)}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* COMPRA POR CATEGORÍA */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[11px] font-bold tracking-widest uppercase text-[#F2673A] mb-2">
              ENCUENTRA LO QUE BUSCAS
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#111521]">
              Compra por categoría
            </h2>
          </div>
          <Link
            href="/productos"
            className="text-sm font-semibold text-[#111521] flex items-center gap-1 hover:text-[#F2673A]"
          >
            Ver todo <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.num}
              href={`/productos?categoria=${cat.name}`}
              className={`${cat.bg} p-8 rounded-3xl flex flex-col justify-between min-h-[220px] hover:-translate-y-1 transition`}
            >
              <div>
                <span className={`text-4xl font-black ${cat.numColor} block mb-4`}>
                  {cat.num}
                </span>
                <h3 className={`text-xl font-extrabold ${cat.text} mb-2`}>
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {cat.desc}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#111521] mt-6" />
            </Link>
          ))}
        </div>
      </section>

      {/* PRODUCTOS DESTACADOS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[11px] font-bold tracking-widest uppercase text-[#F2673A] mb-2">
              LOS FAVORITOS
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#111521]">
              Productos destacados
            </h2>
          </div>
          <Link
            href="/productos"
            className="text-sm font-semibold text-[#111521] flex items-center gap-1 hover:text-[#F2673A]"
          >
            Todos los productos <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}