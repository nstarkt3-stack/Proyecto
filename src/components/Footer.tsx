import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#111521] text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-800">
        <div>
          <div className="flex items-center gap-1 mb-4">
            <span className="text-2xl font-black tracking-tight">electro</span>
            <span className="text-[#F2673A] text-2xl font-black">+</span>
          </div>
          <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
            Tecnología útil para una casa que funciona mejor, con garantía y soporte en cada compra.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-4">
            COMPRAR
          </h4>
          <ul className="space-y-2.5 text-sm text-gray-300">
            <li><Link href="/productos" className="hover:text-white">Todos los productos</Link></li>
            <li><Link href="/ofertas" className="hover:text-white">Ofertas</Link></li>
            <li><Link href="/carrito" className="hover:text-white">Mi carrito</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-4">
            ADMINISTRACIÓN
          </h4>
          <ul className="space-y-2.5 text-sm text-gray-300">
            <li><Link href="/admin" className="hover:text-white">Panel administrador</Link></li>
            <li><Link href="/admin#gestion" className="hover:text-white">Gestionar productos</Link></li>
            <li><Link href="/admin#ventas" className="hover:text-white">Ventas realizadas</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
        <p>© 2026 Electro+. Todos los derechos reservados.</p>
        <p>Compra segura · Garantía oficial · Soporte experto</p>
      </div>
    </footer>
  );
}