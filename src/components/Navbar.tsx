'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Sun, Moon } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function Navbar() {
  const pathname = usePathname();
  const { cart, theme, toggleTheme } = useStore();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const isDark = theme === 'dark';

  const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/productos', label: 'Productos' },
    { href: '/ofertas', label: 'Ofertas' },
    { href: '/admin', label: 'Administrar' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur border-b transition-colors ${
        isDark
          ? 'bg-[#141926]/95 border-gray-800 text-white'
          : 'bg-white/95 border-gray-100 text-[#111521]'
      }`}
    >
      <div className="bg-[#111521] text-white text-[10px] font-bold tracking-[0.15em] uppercase text-center py-2">
        ENVÍO GRATIS EN COMPRAS SUPERIORES A $150
      </div>

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1.5 group">
          <span
            className={`text-2xl font-black tracking-tight ${
              isDark ? 'text-white' : 'text-[#111521]'
            }`}
          >
            electro
          </span>
          <span className="w-6 h-6 rounded-md bg-[#F2673A] text-white font-bold flex items-center justify-center text-sm group-hover:scale-105 transition">
            +
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#F2673A] font-semibold'
                    : isDark
                    ? 'text-gray-300 hover:text-white'
                    : 'text-gray-600 hover:text-[#111521]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/* Botón Modo Claro / Modo Oscuro */}
          <button
            onClick={toggleTheme}
            type="button"
            aria-label="Cambiar entre modo claro y modo oscuro"
            className={`px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-2 border transition cursor-pointer ${
              isDark
                ? 'bg-[#1E2536] border-gray-700 text-amber-300 hover:bg-[#273046]'
                : 'bg-gray-100 border-gray-200 text-[#111521] hover:bg-gray-200'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4" />
                <span>Claro</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" />
                <span>Oscuro</span>
              </>
            )}
          </button>

          {/* Botón Carrito */}
          <Link
            href="/carrito"
            className={`relative p-2.5 rounded-full transition ${
              isDark
                ? 'bg-[#1E2536] hover:bg-[#273046] text-white'
                : 'bg-gray-100 hover:bg-gray-200 text-[#111521]'
            }`}
            aria-label="Carrito de compras"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#F2673A] text-white text-xs font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}