'use client';

import React, { useState } from 'react';
import { CheckCircle2, ShoppingBag, ShoppingCart, Trash2 } from 'lucide-react';
import { Locale } from '@/lib/i18n/types';

interface StoreProduct {
  id: string;
  name: string;
  category: string;
  price: number;
}

export const EcommerceDemo: React.FC<{ locale: Locale }> = ({ locale }) => {
  const isEs = locale === 'es';
  const products: StoreProduct[] = [
    { id: 'p1', name: 'Ergonomic Studio Keyboard', category: 'Workspace', price: 129 },
    { id: 'p2', name: 'Minimalist USB-C Dock Pro', category: 'Accessories', price: 89 },
    { id: 'p3', name: 'Precision Wireless Mouse', category: 'Workspace', price: 69 },
    { id: 'p4', name: '4K Conference Webcam', category: 'Audio & Video', price: 149 },
  ];

  const [cart, setCart] = useState<{ product: StoreProduct; qty: number }[]>([
    { product: products[0], qty: 1 },
  ]);
  const [orders, setOrders] = useState<
    { id: string; customer: string; total: number; status: string }[]
  >([
    { id: 'ORD-204', customer: 'Laura Vega', total: 218, status: isEs ? 'Completado' : 'Fulfilled' },
    { id: 'ORD-203', customer: 'Daniel Brooks', total: 149, status: isEs ? 'En camino' : 'Shipped' },
  ]);
  const [customerName, setCustomerName] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToCart = (product: StoreProduct) => {
    setOrderPlaced(false);
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  };

  const subtotal = cart.reduce((acc, i) => acc + i.product.price * i.qty, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setOrders((prev) => [
      {
        id: `ORD-${205 + prev.length}`,
        customer: customerName.trim() || (isEs ? 'Cliente Demo' : 'Demo Customer'),
        total: subtotal,
        status: isEs ? 'Nuevo Pedido' : 'New Order',
      },
      ...prev,
    ]);
    setCart([]);
    setCustomerName('');
    setOrderPlaced(true);
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-8">
      <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#101827] flex items-center gap-2.5">
            <ShoppingBag className="w-6 h-6 text-[#2563EB]" />
            <span>{isEs ? 'Plataforma E-commerce Demo' : 'E-commerce Storefront & Orders Demo'}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {isEs
              ? 'Catálogo interactivo, carrito de compras y cola administrativa de pedidos.'
              : 'Interactive catalog, live shopping cart, simulated checkout, and order queue.'}
          </p>
        </div>
        <span className="px-3.5 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-xs font-bold text-[#2563EB]">
          {isEs ? 'Pedidos totales:' : 'Total Orders:'} {orders.length}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Catalog */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase text-slate-500">{p.category}</span>
                <h2 className="text-base font-bold text-[#101827] mt-1">{p.name}</h2>
                <p className="text-xl font-extrabold text-[#2563EB] mt-2">${p.price}</p>
              </div>
              <button
                type="button"
                onClick={() => addToCart(p)}
                className="w-full py-2 rounded-lg bg-[#101827] hover:bg-[#2563EB] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {isEs ? 'Añadir al Carrito' : 'Add to Cart'}
              </button>
            </div>
          ))}
        </div>

        {/* Cart & Orders */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-4">
            <h3 className="text-sm font-bold text-[#101827] flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-[#2563EB]" />
              <span>{isEs ? 'Carrito de Compras' : 'Shopping Cart'}</span>
            </h3>

            {orderPlaced && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{isEs ? 'Pedido demo registrado abajo.' : 'Demo order recorded below.'}</span>
              </div>
            )}

            {cart.length === 0 ? (
              <p className="text-xs text-slate-500">
                {isEs ? 'Tu carrito está vacío.' : 'Your cart is empty.'}
              </p>
            ) : (
              <div className="space-y-2.5">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-200 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-[#101827] block">{item.product.name}</span>
                      <span className="text-slate-500">
                        {item.qty} × ${item.product.price}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id)}
                      aria-label="Remove item"
                      className="text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                <div className="flex justify-between items-center pt-2 border-t border-slate-200 font-bold text-sm">
                  <span>Subtotal</span>
                  <span className="text-[#2563EB]">${subtotal}</span>
                </div>

                <form onSubmit={handleCheckout} className="space-y-2.5 pt-1">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={isEs ? 'Nombre del cliente (Demo)' : 'Customer name (Demo)'}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#2563EB]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    {isEs ? 'Simular Pedido' : 'Place Demo Order'}
                  </button>
                </form>
              </div>
            )}
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {isEs ? 'Pedidos Recientes' : 'Recent Orders'}
            </h4>
            <div className="space-y-2">
              {orders.map((ord) => (
                <div key={ord.id} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 last:border-0">
                  <div>
                    <span className="font-mono font-bold text-[#101827]">{ord.id}</span>
                    <span className="text-slate-500 ml-2">{ord.customer}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#101827]">${ord.total}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                      {ord.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
