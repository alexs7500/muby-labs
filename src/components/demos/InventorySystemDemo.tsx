'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Package,
  Plus,
  Search
} from 'lucide-react';
import { Locale } from '@/lib/i18n/types';

interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unitPrice: number;
}

export const InventorySystemDemo: React.FC<{ locale: Locale }> = ({ locale }) => {
  const isEs = locale === 'es';
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [newName, setNewName] = useState('');
  const [newSku, setNewSku] = useState('');
  const [newCategory, setNewCategory] = useState('Electronics');

  const [items, setItems] = useState<InventoryItem[]>([
    { id: '1', sku: 'SKU-1001', name: 'Thermal Receipt Printer 80mm', category: 'Hardware', stock: 18, minStock: 6, unitPrice: 145 },
    { id: '2', sku: 'SKU-1002', name: 'Wireless Barcode Scanner 2D', category: 'Hardware', stock: 4, minStock: 8, unitPrice: 89 },
    { id: '3', sku: 'SKU-2040', name: 'Industrial Label Roll (1000u)', category: 'Supplies', stock: 42, minStock: 15, unitPrice: 22 },
    { id: '4', sku: 'SKU-3012', name: 'Touchscreen POS Terminal 15"', category: 'Electronics', stock: 3, minStock: 5, unitPrice: 490 },
  ]);

  const categories = ['All', 'Hardware', 'Supplies', 'Electronics'];

  const adjustStock = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, stock: Math.max(0, item.stock + delta) } : item
      )
    );
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newSku.trim()) return;
    setItems((prev) => [
      {
        id: String(Date.now()),
        sku: newSku.trim().toUpperCase(),
        name: newName.trim(),
        category: newCategory,
        stock: 10,
        minStock: 5,
        unitPrice: 120,
      },
      ...prev,
    ]);
    setNewName('');
    setNewSku('');
  };

  const filtered = items.filter(
    (item) =>
      (selectedCategory === 'All' || item.category === selectedCategory) &&
      (item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.sku.toLowerCase().includes(search.toLowerCase()))
  );

  const lowStockCount = items.filter((i) => i.stock <= i.minStock).length;
  const totalUnits = items.reduce((acc, i) => acc + i.stock, 0);
  const totalValuation = items.reduce((acc, i) => acc + i.stock * i.unitPrice, 0);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
      {/* Header & KPIs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[#101827] flex items-center gap-2.5">
            <Package className="w-6 h-6 text-[#2563EB]" />
            <span>{isEs ? 'Panel de Gestión de Inventario' : 'Inventory Management Dashboard'}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {isEs
              ? 'Control interactivo de productos, SKU, entradas (compras), salidas (ventas) y alertas de reposición.'
              : 'Interactive product, SKU, purchase (+), sales (-), low-stock alerts, and reporting concept.'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200">
            <span className="text-[11px] text-slate-500 block">{isEs ? 'Unidades' : 'Total Units'}</span>
            <span className="text-lg font-extrabold text-[#101827]">{totalUnits}</span>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200">
            <span className="text-[11px] text-slate-500 block">{isEs ? 'Valorizado' : 'Valuation'}</span>
            <span className="text-lg font-extrabold text-[#2563EB]">${totalValuation.toLocaleString()}</span>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200">
            <span className="text-[11px] text-amber-800 block">{isEs ? 'Alertas' : 'Low Alerts'}</span>
            <span className="text-lg font-extrabold text-amber-700">{lowStockCount}</span>
          </div>
        </div>
      </div>

      {/* Add Product + Filter Toolbar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-5 flex items-center gap-2 bg-[#F8FAFC] border border-slate-200 rounded-xl px-3.5 py-2">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isEs ? 'Buscar por nombre o SKU...' : 'Search by product or SKU...'}
            className="w-full bg-transparent text-sm focus:outline-none"
          />
        </div>

        <div className="lg:col-span-7 flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#101827] text-white border-[#101827]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Create SKU Form */}
      <form
        onSubmit={handleAddProduct}
        className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 grid grid-cols-1 sm:grid-cols-4 gap-3"
      >
        <input
          type="text"
          value={newSku}
          onChange={(e) => setNewSku(e.target.value)}
          placeholder="SKU (e.g. SKU-4050)"
          className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#2563EB]"
        />
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder={isEs ? 'Nombre del producto' : 'Product name'}
          className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#2563EB]"
        />
        <select
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#2563EB]"
        >
          <option value="Hardware">Hardware</option>
          <option value="Supplies">Supplies</option>
          <option value="Electronics">Electronics</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{isEs ? 'Agregar SKU' : 'Add Product'}</span>
        </button>
      </form>

      {/* Inventory Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase">
              <th className="py-3 px-4">SKU</th>
              <th className="py-3 px-4">{isEs ? 'Producto' : 'Product'}</th>
              <th className="py-3 px-4">{isEs ? 'Categoría' : 'Category'}</th>
              <th className="py-3 px-4">{isEs ? 'Stock Actual' : 'Stock'}</th>
              <th className="py-3 px-4">{isEs ? 'Estado' : 'Status'}</th>
              <th className="py-3 px-4 text-right">{isEs ? 'Compra / Venta' : 'Purchase / Sale'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((item) => {
              const isLow = item.stock <= item.minStock;
              return (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-mono text-xs text-slate-500">{item.sku}</td>
                  <td className="py-3 px-4 font-semibold text-[#101827]">{item.name}</td>
                  <td className="py-3 px-4 text-xs text-slate-600">{item.category}</td>
                  <td className="py-3 px-4 font-bold text-[#101827]">{item.stock}</td>
                  <td className="py-3 px-4">
                    {isLow ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
                        <AlertTriangle className="w-3 h-3" />
                        <span>{isEs ? 'Stock Bajo' : 'Low Stock'}</span>
                      </span>
                    ) : (
                      <span className="inline-flex px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                        {isEs ? 'Óptimo' : 'Healthy'}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => adjustStock(item.id, 1)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold cursor-pointer"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      <span>{isEs ? 'Compra +1' : 'Buy +1'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustStock(item.id, -1)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      <ArrowDownRight className="w-3.5 h-3.5" />
                      <span>{isEs ? 'Venta -1' : 'Sell -1'}</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
