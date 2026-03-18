'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  ArrowLeftIcon,
  SettingsIcon,
  ScaleIcon,
  DollarIcon,
  EditIcon,
  SaveIcon,
  PlusIcon,
  TrashIcon,
  CheckCircleIcon
} from '@/components/ui/Icons';
import { weightTiers, taxRates, calculationConfig, WeightTier, TaxRate } from '@/data/mockData';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'tiers' | 'taxes' | 'config'>('tiers');
  const [editingTier, setEditingTier] = useState<string | null>(null);
  const [editingTax, setEditingTax] = useState<string | null>(null);
  const [tiers, setTiers] = useState<WeightTier[]>(weightTiers);
  const [taxes, setTaxes] = useState<TaxRate[]>(taxRates);
  const [config, setConfig] = useState(calculationConfig);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleTierChange = (id: string, field: keyof WeightTier, value: string | number | null) => {
    setTiers(prev => prev.map(tier =>
      tier.id === id ? { ...tier, [field]: value } : tier
    ));
  };

  const handleTaxChange = (id: string, field: keyof TaxRate, value: string | number | boolean) => {
    setTaxes(prev => prev.map(tax =>
      tax.id === id ? { ...tax, [field]: value } : tax
    ));
  };

  const handleConfigChange = (field: keyof typeof config, value: string | number) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  const tabs = [
    { id: 'tiers', label: 'Tarifas por Peso', icon: ScaleIcon },
    { id: 'taxes', label: 'Impuestos', icon: DollarIcon },
    { id: 'config', label: 'Configuración', icon: SettingsIcon },
  ];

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
                  <SettingsIcon className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-slate-900">Configuración</span>
              </div>
            </div>
            <Button onClick={handleSave} size="sm">
              {saved ? (
                <>
                  <CheckCircleIcon className="w-4 h-4" />
                  Guardado
                </>
              ) : (
                <>
                  <SaveIcon className="w-4 h-4" />
                  Guardar Cambios
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="card p-2 mb-6">
          <div className="flex gap-2">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors flex-1 sm:flex-none ${
                    activeTab === tab.id
                      ? 'bg-gradient-primary text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tiers Tab */}
        {activeTab === 'tiers' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Tarifas por Peso</h2>
                <p className="text-slate-500">Configura los rangos de peso y precios por kilogramo</p>
              </div>
              <Button variant="outline" size="sm">
                <PlusIcon className="w-4 h-4" />
                Agregar Tarifa
              </Button>
            </div>

            <div className="grid gap-4">
              {tiers.map((tier, index) => (
                <div key={tier.id} className="card p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <span className={`tier-badge tier-${index + 1}`}>{tier.label}</span>
                      {editingTier === tier.id && (
                        <span className="text-xs text-primary">Editando...</span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingTier(editingTier === tier.id ? null : tier.id)}
                        className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                      >
                        <EditIcon className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Peso Mínimo (kg)</label>
                      <input
                        type="number"
                        value={tier.minWeight}
                        onChange={(e) => handleTierChange(tier.id, 'minWeight', parseFloat(e.target.value))}
                        disabled={editingTier !== tier.id}
                        className="input-field disabled:bg-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Peso Máximo (kg)</label>
                      <input
                        type="number"
                        value={tier.maxWeight || ''}
                        onChange={(e) => handleTierChange(tier.id, 'maxWeight', e.target.value ? parseFloat(e.target.value) : null)}
                        disabled={editingTier !== tier.id}
                        placeholder="Sin límite"
                        className="input-field disabled:bg-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Precio por kg (USD)</label>
                      <input
                        type="number"
                        value={tier.pricePerKg}
                        onChange={(e) => handleTierChange(tier.id, 'pricePerKg', parseFloat(e.target.value))}
                        disabled={editingTier !== tier.id}
                        step="0.01"
                        className="input-field disabled:bg-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Descuento (%)</label>
                      <input
                        type="number"
                        value={tier.discount}
                        onChange={(e) => handleTierChange(tier.id, 'discount', parseInt(e.target.value))}
                        disabled={editingTier !== tier.id}
                        className="input-field disabled:bg-slate-100"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Taxes Tab */}
        {activeTab === 'taxes' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Impuestos y Tasas</h2>
                <p className="text-slate-500">Configura los impuestos aplicables a las importaciones</p>
              </div>
              <Button variant="outline" size="sm">
                <PlusIcon className="w-4 h-4" />
                Agregar Impuesto
              </Button>
            </div>

            <div className="grid gap-4">
              {taxes.map((tax) => (
                <div key={tax.id} className={`card p-6 ${!tax.isActive ? 'opacity-60' : ''}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-slate-900">{tax.name}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        tax.isActive
                          ? 'bg-secondary/10 text-secondary'
                          : 'bg-slate-100 text-slate-500'
                      }`}>
                        {tax.isActive ? 'Activo' : 'Inactivo'}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingTax(editingTax === tax.id ? null : tax.id)}
                        className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                      >
                        <EditIcon className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Nombre</label>
                      <input
                        type="text"
                        value={tax.name}
                        onChange={(e) => handleTaxChange(tax.id, 'name', e.target.value)}
                        disabled={editingTax !== tax.id}
                        className="input-field disabled:bg-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Tasa (%)</label>
                      <input
                        type="number"
                        value={tax.rate}
                        onChange={(e) => handleTaxChange(tax.id, 'rate', parseFloat(e.target.value))}
                        disabled={editingTax !== tax.id}
                        step="0.1"
                        className="input-field disabled:bg-slate-100"
                      />
                    </div>
                    <div className="flex items-end">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={tax.isActive}
                          onChange={(e) => handleTaxChange(tax.id, 'isActive', e.target.checked)}
                          disabled={editingTax !== tax.id}
                          className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-slate-700">Impuesto activo</span>
                      </label>
                    </div>
                  </div>
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Descripción</label>
                    <input
                      type="text"
                      value={tax.description}
                      onChange={(e) => handleTaxChange(tax.id, 'description', e.target.value)}
                      disabled={editingTax !== tax.id}
                      className="input-field disabled:bg-slate-100"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Config Tab */}
        {activeTab === 'config' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Configuración General</h2>
              <p className="text-slate-500">Ajusta los parámetros generales de la calculadora</p>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-slate-900 mb-4">Moneda</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Código de Moneda</label>
                  <input
                    type="text"
                    value={config.currency}
                    onChange={(e) => handleConfigChange('currency', e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Símbolo</label>
                  <input
                    type="text"
                    value={config.currencySymbol}
                    onChange={(e) => handleConfigChange('currencySymbol', e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-slate-900 mb-4">Gastos Adicionales</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Tasa de Seguro (%)</label>
                  <input
                    type="number"
                    value={config.insuranceRate}
                    onChange={(e) => handleConfigChange('insuranceRate', parseFloat(e.target.value))}
                    step="0.1"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Handling Fee (USD)</label>
                  <input
                    type="number"
                    value={config.handlingFee}
                    onChange={(e) => handleConfigChange('handlingFee', parseFloat(e.target.value))}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Despacho Aduanero (USD)</label>
                  <input
                    type="number"
                    value={config.customsClearanceFee}
                    onChange={(e) => handleConfigChange('customsClearanceFee', parseFloat(e.target.value))}
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-slate-900 mb-4">Valores por Defecto</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Tasa de IVA por Defecto (%)</label>
                  <input
                    type="number"
                    value={config.defaultTaxRate}
                    onChange={(e) => handleConfigChange('defaultTaxRate', parseFloat(e.target.value))}
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
