'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  CalculatorIcon,
  ArrowLeftIcon,
  SearchIcon,
  FilterIcon,
  TrashIcon,
  EyeIcon,
  DownloadIcon,
  CalendarIcon,
  BoxIcon
} from '@/components/ui/Icons';
import { calculationHistory, stats } from '@/data/mockData';

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('all');

  const filteredHistory = calculationHistory.filter(item => {
    const matchesSearch = item.productName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = selectedTier === 'all' || item.tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  const tiers = ['all', ...Array.from(new Set(calculationHistory.map(h => h.tier)))];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2 text-slate-600 hover:text-primary transition-colors">
                <ArrowLeftIcon className="w-5 h-5" />
                <span>Volver</span>
              </Link>
              <div className="hidden sm:block h-6 w-px bg-slate-300"></div>
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <CalendarIcon className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-slate-900">Historial</span>
              </div>
            </div>
            <Link href="/calculator">
              <Button size="sm">Nueva Calculación</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="card p-4">
            <div className="text-sm text-slate-500 mb-1">Total Cálculos</div>
            <div className="text-2xl font-bold text-slate-900">{stats.totalCalculations}</div>
          </div>
          <div className="card p-4">
            <div className="text-sm text-slate-500 mb-1">Valor Importado</div>
            <div className="text-2xl font-bold text-slate-900">${stats.totalImportValue.toLocaleString()}</div>
          </div>
          <div className="card p-4">
            <div className="text-sm text-slate-500 mb-1">Ahorro Promedio</div>
            <div className="text-2xl font-bold text-secondary">{stats.averageSavings}%</div>
          </div>
          <div className="card p-4">
            <div className="text-sm text-slate-500 mb-1">Tarifa Más Usada</div>
            <div className="text-2xl font-bold text-slate-900">{stats.mostUsedTier}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="card p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por nombre de producto..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <FilterIcon className="w-5 h-5 text-slate-400" />
              <select
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                className="input-field"
              >
                <option value="all">Todas las tarifas</option>
                {tiers.filter(t => t !== 'all').map(tier => (
                  <option key={tier} value={tier}>{tier}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* History Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Fecha</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Producto</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Cantidad</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Peso</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Tarifa</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-slate-700">Total</th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-slate-700">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredHistory.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-600">
                          {new Date(item.date).toLocaleDateString('es-AR', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <BoxIcon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium text-slate-900">{item.productName}</div>
                          <div className="text-xs text-slate-500">
                            ${item.unitPrice.toFixed(2)} × {item.quantity} unidades
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-slate-900">{item.quantity}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-slate-900">{item.weight} kg</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <span className={`tier-badge tier-${
                          item.tier === 'Básico' ? '1' :
                          item.tier === 'Intermedio' ? '2' :
                          item.tier === 'Mayorista' ? '3' : '4'
                        }`}>
                          {item.tier}
                        </span>
                        <div className="text-xs text-slate-500 mt-1">
                          ${item.pricePerKg.toFixed(2)}/kg
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-lg font-semibold text-slate-900">
                        ${item.totalCost.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                          <EyeIcon className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                          <DownloadIcon className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                          <TrashIcon className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredHistory.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <SearchIcon className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No se encontraron resultados</h3>
              <p className="text-slate-500">Intenta con otros términos de búsqueda o filtros</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {filteredHistory.length > 0 && (
          <div className="flex justify-between items-center mt-6">
            <p className="text-sm text-slate-500">
              Mostrando {filteredHistory.length} de {calculationHistory.length} registros
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Anterior</Button>
              <Button variant="outline" size="sm" disabled>Siguiente</Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
