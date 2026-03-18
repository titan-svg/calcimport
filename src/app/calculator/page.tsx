'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import {
  CalculatorIcon,
  BoxIcon,
  ScaleIcon,
  DollarIcon,
  TruckIcon,
  ArrowLeftIcon,
  TrendingDownIcon,
  CheckCircleIcon,
  InfoIcon
} from '@/components/ui/Icons';
import { weightTiers, taxRates, calculationConfig, getTierByWeight, calculateTotalCost } from '@/data/mockData';

export default function CalculatorPage() {
  const [formData, setFormData] = useState({
    productName: '',
    quantity: 1,
    unitPrice: 0,
    weight: 0,
    length: 0,
    width: 0,
    height: 0,
  });

  const [result, setResult] = useState<{
    productCost: number;
    shippingCost: number;
    taxes: number;
    fees: number;
    totalCost: number;
    tier: typeof weightTiers[0];
  } | null>(null);

  const [showBreakdown, setShowBreakdown] = useState(false);

  useEffect(() => {
    if (formData.quantity > 0 && formData.unitPrice > 0 && formData.weight > 0) {
      const calculation = calculateTotalCost(formData.quantity, formData.unitPrice, formData.weight);
      setResult(calculation);
    } else {
      setResult(null);
    }
  }, [formData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'productName' ? value : parseFloat(value) || 0,
    }));
  };

  const currentTier = formData.weight > 0 ? getTierByWeight(formData.weight) : null;
  const nextTier = currentTier ? weightTiers.find(t => t.minWeight > (currentTier.maxWeight || 0)) : null;
  const weightToNextTier = currentTier?.maxWeight ? currentTier.maxWeight - formData.weight + 0.01 : null;

  const activeTaxes = taxRates.filter(t => t.isActive);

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
                  <CalculatorIcon className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-slate-900">Calculadora</span>
              </div>
            </div>
            <Link href="/history">
              <Button variant="outline" size="sm">Ver Historial</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calculator Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Product Info */}
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BoxIcon className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-lg font-semibold text-slate-900">Información del Producto</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Nombre del Producto
                  </label>
                  <input
                    type="text"
                    name="productName"
                    value={formData.productName}
                    onChange={handleInputChange}
                    placeholder="Ej: Componentes Electrónicos"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Cantidad (unidades)
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity || ''}
                    onChange={handleInputChange}
                    min="1"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Precio Unitario (USD)
                  </label>
                  <input
                    type="number"
                    name="unitPrice"
                    value={formData.unitPrice || ''}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            {/* Weight & Dimensions */}
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <ScaleIcon className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-lg font-semibold text-slate-900">Peso y Dimensiones</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Peso Total (kg)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight || ''}
                    onChange={handleInputChange}
                    min="0"
                    step="0.1"
                    className="input-field"
                  />
                  {currentTier && (
                    <div className="mt-2 flex items-center gap-2">
                      <span className={`tier-badge tier-${weightTiers.indexOf(currentTier) + 1}`}>
                        {currentTier.label}
                      </span>
                      <span className="text-sm text-slate-600">
                        ${currentTier.pricePerKg.toFixed(2)}/kg
                      </span>
                      {currentTier.discount > 0 && (
                        <span className="text-sm text-secondary font-medium">
                          ({currentTier.discount}% descuento)
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Largo (cm)
                  </label>
                  <input
                    type="number"
                    name="length"
                    value={formData.length || ''}
                    onChange={handleInputChange}
                    min="0"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Ancho (cm)
                  </label>
                  <input
                    type="number"
                    name="width"
                    value={formData.width || ''}
                    onChange={handleInputChange}
                    min="0"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Alto (cm)
                  </label>
                  <input
                    type="number"
                    name="height"
                    value={formData.height || ''}
                    onChange={handleInputChange}
                    min="0"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Volumen (m³)
                  </label>
                  <div className="input-field bg-slate-100 flex items-center">
                    {((formData.length * formData.width * formData.height) / 1000000).toFixed(4)}
                  </div>
                </div>
              </div>
            </div>

            {/* Weight Tier Optimization */}
            {currentTier && nextTier && weightToNextTier && weightToNextTier > 0 && weightToNextTier < 20 && (
              <div className="card p-6 border-2 border-secondary/30 bg-secondary/5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingDownIcon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Oportunidad de Ahorro</h3>
                    <p className="text-sm text-slate-600">
                      Agrega <span className="font-bold text-secondary">{weightToNextTier.toFixed(2)} kg</span> más
                      para alcanzar el nivel <span className="font-bold">{nextTier.label}</span> y
                      pagar <span className="font-bold text-secondary">${nextTier.pricePerKg.toFixed(2)}/kg</span> en
                      lugar de ${currentTier.pricePerKg.toFixed(2)}/kg.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Tax Breakdown */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <DollarIcon className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-lg font-semibold text-slate-900">Impuestos y Tasas</h2>
                </div>
                <button
                  onClick={() => setShowBreakdown(!showBreakdown)}
                  className="text-sm text-primary hover:underline"
                >
                  {showBreakdown ? 'Ocultar' : 'Ver detalles'}
                </button>
              </div>
              {showBreakdown && (
                <div className="space-y-3">
                  {activeTaxes.map(tax => (
                    <div key={tax.id} className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0">
                      <div>
                        <span className="font-medium text-slate-900">{tax.name}</span>
                        <p className="text-xs text-slate-500">{tax.description}</p>
                      </div>
                      <span className="text-slate-600">{tax.rate}%</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-medium text-slate-900">Gastos de Despacho</span>
                    <span className="text-slate-600">${calculationConfig.customsClearanceFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-slate-900">Handling Fee</span>
                    <span className="text-slate-600">${calculationConfig.handlingFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-slate-900">Seguro ({calculationConfig.insuranceRate}%)</span>
                    <span className="text-slate-600">Sobre subtotal</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">Resumen de Costos</h2>

              {result ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-slate-100">
                    <span className="text-slate-600">Costo del Producto</span>
                    <span className="font-medium text-slate-900">${result.productCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-100">
                    <div>
                      <span className="text-slate-600">Costo de Envío</span>
                      <p className="text-xs text-slate-500">{formData.weight} kg × ${result.tier.pricePerKg.toFixed(2)}</p>
                    </div>
                    <span className="font-medium text-slate-900">${result.shippingCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-100">
                    <span className="text-slate-600">Impuestos</span>
                    <span className="font-medium text-slate-900">${result.taxes.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-100">
                    <span className="text-slate-600">Gastos y Seguro</span>
                    <span className="font-medium text-slate-900">${result.fees.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center py-4 bg-gradient-primary rounded-xl px-4 -mx-2">
                    <span className="text-white font-medium">COSTO TOTAL</span>
                    <span className="text-2xl font-bold text-white">${result.totalCost.toFixed(2)}</span>
                  </div>

                  {result.tier.discount > 0 && (
                    <div className="flex items-center gap-2 text-secondary bg-secondary/10 rounded-lg p-3">
                      <CheckCircleIcon className="w-5 h-5" />
                      <span className="text-sm">
                        Ahorrando <strong>{result.tier.discount}%</strong> con tarifa {result.tier.label}
                      </span>
                    </div>
                  )}

                  <div className="pt-4 space-y-3">
                    <Button className="w-full">
                      Guardar Cálculo
                    </Button>
                    <Button variant="outline" className="w-full">
                      Descargar PDF
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CalculatorIcon className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="text-slate-500 text-sm">
                    Ingresa los datos del producto para ver el cálculo de costos
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Weight Tiers Reference */}
        <div className="mt-12">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Tabla de Tarifas por Peso</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {weightTiers.map((tier, index) => (
              <div
                key={tier.id}
                className={`card p-4 ${currentTier?.id === tier.id ? 'ring-2 ring-primary' : ''}`}
              >
                <div className={`tier-badge tier-${index + 1} mb-2`}>{tier.label}</div>
                <div className="text-2xl font-bold text-slate-900">
                  ${tier.pricePerKg.toFixed(2)}
                  <span className="text-sm font-normal text-slate-500">/kg</span>
                </div>
                <div className="text-sm text-slate-600 mt-1">
                  {tier.minWeight} - {tier.maxWeight ? `${tier.maxWeight} kg` : '+ kg'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
