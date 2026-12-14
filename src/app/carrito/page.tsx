'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, ArrowRight, Trash2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function CarritoPage() {
  const { cart, removeFromCart, confirmPurchase } = useStore();
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 15;
  const total = subtotal + shipping;

  const handleConfirm = () => {
    const code = confirmPurchase();
    if (code) setConfirmedCode(code);
  };

  // Vista de Compra Confirmada (Imagen 9)
  if (confirmedCode) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-28 text-center">
        <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-6">
          <Check className="w-7 h-7" />
        </div>
        <p className="text-[11px] font-bold tracking-widest uppercase text-[#F2673A] mb-2">
          COMPRA CONFIRMADA
        </p>
        <h1 className="text-4xl font-black text-[#111521] mb-3">
          ¡Gracias por tu compra!
        </h1>
        <p className="text-gray-500 text-sm mb-8">
          Tu número de venta es{' '}
          <span className="font-bold text-[#111521]">{confirmedCode}</span>
        </p>
        <Link
          href="/productos"
          className="inline-flex items-center gap-2 bg-[#111521] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#F2673A] transition"
        >
          Seguir comprando <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <p className="text-[11px] font-bold tracking-widest uppercase text-[#F2673A] mb-2">
        SELECCIÓN
      </p>
      <h1 className="text-4xl font-black text-[#111521] mb-10">
        Carrito de compras
      </h1>

      {cart.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100">
          <p className="text-gray-500 mb-6">Tu carrito está vacío.</p>
          <Link
            href="/productos"
            className="inline-flex items-center gap-2 bg-[#111521] text-white font-semibold px-6 py-3 rounded-full"
          >
            Ir al catálogo
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Lista de productos */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="bg-white p-5 rounded-3xl border border-gray-100 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 rounded-2xl object-cover"
                  />
                  <div>
                    <p className="text-[10px] font-bold uppercase text-[#F2673A]">
                      {product.category}
                    </p>
                    <h3 className="font-extrabold text-[#111521]">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500">Cantidad: {quantity}</p>
                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="text-xs text-red-500 hover:underline flex items-center gap-1 mt-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Eliminar
                    </button>
                  </div>
                </div>
                <p className="font-black text-[#111521]">
                  {(product.price * quantity).toFixed(2)} US$
                </p>
              </div>
            ))}
          </div>

          {/* Resumen de compra */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 h-fit">
            <h2 className="text-xl font-black text-[#111521] mb-6">
              Resumen de compra
            </h2>
            <div className="space-y-3 text-sm border-b border-gray-100 pb-4 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{subtotal.toFixed(2)} US$</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Envío</span>
                <span>{shipping === 0 ? 'Gratis' : `${shipping.toFixed(2)} US$`}</span>
              </div>
            </div>
            <div className="flex justify-between font-black text-lg text-[#111521] mb-6">
              <span>Total</span>
              <span>{total.toFixed(2)} US$</span>
            </div>
            <button
              onClick={handleConfirm}
              className="w-full bg-[#111521] text-white font-semibold py-4 rounded-full hover:bg-[#F2673A] transition cursor-pointer"
            >
              Confirmar compra
            </button>
          </div>
        </div>
      )}
    </div>
  );
}