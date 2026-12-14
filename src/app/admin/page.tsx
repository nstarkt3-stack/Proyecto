'use client';

import { useState, useEffect } from 'react';
import {
  TrendingUp,
  Calendar,
  DollarSign,
  PlusCircle,
  Trash2,
  Upload,
  AlertTriangle,
  CheckCircle2,
  PackageX,
  RefreshCw,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { Category, SaleItem } from '@/types/store';

const CATEGORIES: Category[] = [
  'Calentadores',
  'Cocina',
  'Hogar',
  'Refrigeración',
];

export default function AdminPage() {
  const {
    products,
    sales,
    addProduct,
    deleteProduct,
    toggleOutOfStock,
    updateStock,
  } = useStore();

  // Estados del formulario para nuevo producto
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>('Cocina');
  const [price, setPrice] = useState('');
  const [cost, setCost] = useState('');
  const [stock, setStock] = useState('10');
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [filterStock, setFilterStock] = useState<'all' | 'out'>('all');

  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const calcMetrics = (fromDate: Date | null) => {
    if (!fromDate) {
      return { count: 0, revenue: 0, profit: 0, marginPercent: '0.0' };
    }
    const filteredSales = sales.filter((s) => new Date(s.date) >= fromDate);
    const revenue = filteredSales.reduce((acc, s) => acc + s.totalRevenue, 0);
    const profit = filteredSales.reduce((acc, s) => acc + s.totalProfit, 0);
    const marginPercent =
      revenue > 0 ? ((profit / revenue) * 100).toFixed(1) : '0.0';
    return {
      count: filteredSales.length,
      revenue,
      profit,
      marginPercent,
    };
  };

  const startOfToday = now
    ? new Date(now.getFullYear(), now.getMonth(), now.getDate())
    : null;
  const sevenDaysAgo = now
    ? new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7)
    : null;
  const startOfMonth = now
    ? new Date(now.getFullYear(), now.getMonth(), 1)
    : null;

  const todayStats = calcMetrics(startOfToday);
  const weekStats = calcMetrics(sevenDaysAgo);
  const monthStats = calcMetrics(startOfMonth);

  // Subir imagen desde archivos locales (FileReader -> Base64)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !imagePreview) {
      alert(
        'Por favor completa el nombre, precio y sube una imagen desde tus archivos.'
      );
      return;
    }

    const numPrice = parseFloat(price);
    const numCost = cost ? parseFloat(cost) : numPrice * 0.65;

    addProduct({
      name,
      category,
      price: numPrice,
      cost: numCost,
      stock: parseInt(stock, 10) || 0,
      description:
        description ||
        'Electrodoméstico de alta eficiencia con garantía oficial Electro+.',
      image: imagePreview,
      featured: true,
    });

    // Limpiar formulario
    setName('');
    setPrice('');
    setCost('');
    setStock('10');
    setDescription('');
    setImagePreview('');
  };

  const outOfStockProducts = products.filter((p) => p.stock <= 0);
  const displayedProducts =
    filterStock === 'out' ? outOfStockProducts : products;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Encabezado */}
      <div className="mb-10">
        <p className="text-[11px] font-bold tracking-widest uppercase text-[#F2673A] mb-2">
          PANEL DE CONTROL
        </p>
        <h1 className="text-4xl font-black text-[#111521]">
          Administración Electro+
        </h1>
        <p className="text-gray-500 mt-1">
          Control de ventas, margen de ganancia e inventario en tiempo real.
        </p>
      </div>

      {/* 1. TARJETAS DE VENTAS Y MARGEN DE GANANCIA (DÍA, SEMANA, MES) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
        {/* Cierre del Día */}
        <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Al final del día (Hoy)
            </span>
            <span className="p-2.5 rounded-2xl bg-[#FCE9E1] text-[#F2673A]">
              <DollarSign className="w-5 h-5" />
            </span>
          </div>
          <p className="text-3xl font-black text-[#111521]">
            {todayStats.revenue.toFixed(2)} US$
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Ventas realizadas: <strong>{todayStats.count}</strong>
          </p>
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">
              Margen de ganancia:
            </span>
            <span className="text-sm font-black text-emerald-600">
              +{todayStats.profit.toFixed(2)} US$ ({todayStats.marginPercent}%)
            </span>
          </div>
        </div>

        {/* Esta Semana */}
        <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Últimos 7 días (Semana)
            </span>
            <span className="p-2.5 rounded-2xl bg-[#E6EFFC] text-[#2563EB]">
              <TrendingUp className="w-5 h-5" />
            </span>
          </div>
          <p className="text-3xl font-black text-[#111521]">
            {weekStats.revenue.toFixed(2)} US$
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Ventas realizadas: <strong>{weekStats.count}</strong>
          </p>
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500">
              Margen de ganancia:
            </span>
            <span className="text-sm font-black text-emerald-600">
              +{weekStats.profit.toFixed(2)} US$ ({weekStats.marginPercent}%)
            </span>
          </div>
        </div>

        {/* Este Mes */}
        <div className="bg-[#111521] text-white p-7 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Acumulado del Mes
            </span>
            <span className="p-2.5 rounded-2xl bg-white/10 text-[#F2673A]">
              <Calendar className="w-5 h-5" />
            </span>
          </div>
          <p className="text-3xl font-black">
            {monthStats.revenue.toFixed(2)} US$
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Ventas realizadas:{' '}
            <strong className="text-white">{monthStats.count}</strong>
          </p>
          <div className="mt-4 pt-4 border-t border-gray-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">
              Margen de ganancia:
            </span>
            <span className="text-sm font-black text-emerald-400">
              +{monthStats.profit.toFixed(2)} US$ ({monthStats.marginPercent}%)
            </span>
          </div>
        </div>
      </div>

      {/* 2. SECCIÓN PRINCIPAL: INGRESAR NUEVO PRODUCTO + GESTIÓN DE INVENTARIO */}
      <div id="gestion" className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Formulario Nuevo Producto (Subida desde archivos) */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm h-fit">
          <div className="flex items-center gap-2 mb-6">
            <PlusCircle className="w-5 h-5 text-[#F2673A]" />
            <h2 className="text-xl font-black text-[#111521]">
              Ingresar Nuevo Producto
            </h2>
          </div>

          <form onSubmit={handleAddProduct} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                Imagen del producto (Desde archivos)
              </label>
              <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer hover:border-[#F2673A] bg-gray-50 overflow-hidden transition">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Vista previa"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center text-gray-400 p-4 text-center">
                    <Upload className="w-7 h-7 mb-2 text-[#F2673A]" />
                    <span className="text-xs font-semibold text-gray-600">
                      Haz clic para seleccionar imagen
                    </span>
                    <span className="text-[11px]">PNG, JPG o WEBP</span>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                Nombre del producto
              </label>
              <input
                type="text"
                required
                placeholder="Ej. Microondas Digital 25L"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#111521]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                Categoría
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:border-[#111521]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                  Precio Venta (US$)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="199.00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#111521]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                  Costo Compra (US$)
                </label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="130.00"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#111521]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                Stock inicial (unidades)
              </label>
              <input
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#111521]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                Descripción breve
              </label>
              <textarea
                rows={2}
                placeholder="Características principales..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#111521]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#111521] text-white font-semibold py-3.5 rounded-full hover:bg-[#F2673A] transition cursor-pointer"
            >
              Guardar y Publicar Producto
            </button>
          </form>
        </div>

        {/* Lista de Productos: Eliminar y Control de Stock */}
        <div className="lg:col-span-2 space-y-6">
          {outOfStockProducts.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-red-800">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
                <p className="text-sm font-semibold">
                  Tienes {outOfStockProducts.length} producto(s) sin stock:{' '}
                  <span className="font-normal">
                    {outOfStockProducts.map((p) => p.name).join(', ')}
                  </span>
                </p>
              </div>
            </div>
          )}

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-xl font-black text-[#111521]">
                Inventario y Productos ({displayedProducts.length})
              </h2>

              <div className="flex gap-2">
                <button
                  onClick={() => setFilterStock('all')}
                  className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${
                    filterStock === 'all'
                      ? 'bg-[#111521] text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  Todos ({products.length})
                </button>
                <button
                  onClick={() => setFilterStock('out')}
                  className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${
                    filterStock === 'out'
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-600'
                  }`}
                >
                  Sin Stock ({outOfStockProducts.length})
                </button>
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {displayedProducts.map((product) => {
                const isOut = product.stock <= 0;
                const unitProfit = product.price - product.cost;

                return (
                  <div
                    key={product.id}
                    className={`py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isOut ? 'bg-red-50/40 -mx-4 px-4 rounded-2xl' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 rounded-2xl object-cover bg-gray-100 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase text-[#F2673A]">
                            {product.category}
                          </span>
                          {isOut ? (
                            <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              <PackageX className="w-3 h-3" /> AGOTADO
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              <CheckCircle2 className="w-3 h-3" /> {product.stock} en
                              stock
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-[#111521] text-sm">
                          {product.name}
                        </h3>
                        <p className="text-xs text-gray-500">
                          Precio: <strong>{product.price.toFixed(2)} US$</strong> ·
                          Ganancia/u:{' '}
                          <span className="text-emerald-600 font-semibold">
                            +{unitProfit.toFixed(2)} US$
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <input
                        type="number"
                        min="0"
                        value={product.stock}
                        onChange={(e) =>
                          updateStock(
                            product.id,
                            parseInt(e.target.value, 10) || 0
                          )
                        }
                        className="w-16 px-2 py-1.5 text-center border border-gray-200 rounded-xl text-xs font-bold"
                        title="Cantidad en stock"
                      />

                      <button
                        onClick={() => toggleOutOfStock(product.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition cursor-pointer ${
                          isOut
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                        }`}
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        {isOut ? 'Reponer' : 'Marcar Sin Stock'}
                      </button>

                      <button
                        onClick={() => deleteProduct(product.id)}
                        title="Eliminar producto"
                        className="p-2 rounded-xl bg-red-100 text-red-600 hover:bg-red-600 hover:text-white transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Historial de Ventas Recientes */}
          <div
            id="ventas"
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
          >
            <h2 className="text-xl font-black text-[#111521] mb-4">
              Últimas Ventas Registradas
            </h2>
            <div className="space-y-3">
              {sales.map((sale) => (
                <div
                  key={sale.id}
                  className="p-4 rounded-2xl bg-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <p className="font-bold text-[#111521]">
                      Orden #{sale.orderCode}
                    </p>
                    <p className="text-gray-500">
                      {new Date(sale.date).toLocaleString('es-ES')} ·{' '}
                      {sale.items
                        .map((i: SaleItem) => `${i.quantity}x ${i.name}`)
                        .join(', ')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-[#111521] text-sm">
                      {sale.totalRevenue.toFixed(2)} US$
                    </p>
                    <p className="text-emerald-600 font-bold">
                      Ganancia: +{sale.totalProfit.toFixed(2)} US$
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}