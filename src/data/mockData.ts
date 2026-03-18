// Types
export interface WeightTier {
  id: string;
  minWeight: number;
  maxWeight: number | null;
  pricePerKg: number;
  label: string;
  discount: number;
}

export interface TaxRate {
  id: string;
  name: string;
  rate: number;
  description: string;
  isActive: boolean;
}

export interface CalculationHistory {
  id: string;
  date: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  shippingCost: number;
  taxes: number;
  totalCost: number;
  tier: string;
  pricePerKg: number;
}

export interface CalculationConfig {
  currency: string;
  currencySymbol: string;
  defaultTaxRate: number;
  insuranceRate: number;
  handlingFee: number;
  customsClearanceFee: number;
}

// Weight Tiers (Tiered Pricing)
export const weightTiers: WeightTier[] = [
  {
    id: '1',
    minWeight: 0,
    maxWeight: 50,
    pricePerKg: 12.50,
    label: 'Básico',
    discount: 0,
  },
  {
    id: '2',
    minWeight: 50.01,
    maxWeight: 100,
    pricePerKg: 10.00,
    label: 'Intermedio',
    discount: 20,
  },
  {
    id: '3',
    minWeight: 100.01,
    maxWeight: 150,
    pricePerKg: 8.00,
    label: 'Mayorista',
    discount: 36,
  },
  {
    id: '4',
    minWeight: 150.01,
    maxWeight: null,
    pricePerKg: 6.50,
    label: 'Premium',
    discount: 48,
  },
];

// Tax Rates
export const taxRates: TaxRate[] = [
  {
    id: '1',
    name: 'IVA',
    rate: 21,
    description: 'Impuesto al Valor Agregado',
    isActive: true,
  },
  {
    id: '2',
    name: 'Arancel de Importación',
    rate: 15,
    description: 'Arancel aduanero estándar',
    isActive: true,
  },
  {
    id: '3',
    name: 'Tasa Estadística',
    rate: 0.5,
    description: 'Tasa estadística de importación',
    isActive: true,
  },
  {
    id: '4',
    name: 'Impuesto PAIS',
    rate: 7.5,
    description: 'Impuesto para una Argentina Inclusiva y Solidaria',
    isActive: false,
  },
];

// Calculation History
export const calculationHistory: CalculationHistory[] = [
  {
    id: '1',
    date: '2026-03-17',
    productName: 'Componentes Electrónicos',
    quantity: 500,
    unitPrice: 8.50,
    weight: 75,
    dimensions: { length: 60, width: 40, height: 30 },
    shippingCost: 750.00,
    taxes: 1168.50,
    totalCost: 6168.50,
    tier: 'Intermedio',
    pricePerKg: 10.00,
  },
  {
    id: '2',
    date: '2026-03-15',
    productName: 'Textiles Importados',
    quantity: 1000,
    unitPrice: 3.20,
    weight: 180,
    dimensions: { length: 100, width: 80, height: 60 },
    shippingCost: 1170.00,
    taxes: 892.40,
    totalCost: 5262.40,
    tier: 'Premium',
    pricePerKg: 6.50,
  },
  {
    id: '3',
    date: '2026-03-12',
    productName: 'Repuestos Automotrices',
    quantity: 200,
    unitPrice: 25.00,
    weight: 120,
    dimensions: { length: 80, width: 60, height: 40 },
    shippingCost: 960.00,
    taxes: 1365.00,
    totalCost: 7325.00,
    tier: 'Mayorista',
    pricePerKg: 8.00,
  },
  {
    id: '4',
    date: '2026-03-10',
    productName: 'Accesorios de Moda',
    quantity: 300,
    unitPrice: 5.00,
    weight: 35,
    dimensions: { length: 40, width: 30, height: 25 },
    shippingCost: 437.50,
    taxes: 409.50,
    totalCost: 2347.00,
    tier: 'Básico',
    pricePerKg: 12.50,
  },
  {
    id: '5',
    date: '2026-03-08',
    productName: 'Equipos de Gimnasio',
    quantity: 50,
    unitPrice: 45.00,
    weight: 250,
    dimensions: { length: 150, width: 100, height: 80 },
    shippingCost: 1625.00,
    taxes: 614.25,
    totalCost: 4489.25,
    tier: 'Premium',
    pricePerKg: 6.50,
  },
];

// Configuration
export const calculationConfig: CalculationConfig = {
  currency: 'USD',
  currencySymbol: '$',
  defaultTaxRate: 21,
  insuranceRate: 1.5,
  handlingFee: 50,
  customsClearanceFee: 150,
};

// Stats
export const stats = {
  totalCalculations: 156,
  totalImportValue: 285000,
  averageSavings: 18.5,
  mostUsedTier: 'Intermedio',
};

// Helper function to get tier by weight
export function getTierByWeight(weight: number): WeightTier {
  return weightTiers.find(tier =>
    weight >= tier.minWeight && (tier.maxWeight === null || weight <= tier.maxWeight)
  ) || weightTiers[0];
}

// Helper function to calculate shipping cost
export function calculateShippingCost(weight: number): number {
  const tier = getTierByWeight(weight);
  return weight * tier.pricePerKg;
}

// Helper function to calculate total taxes
export function calculateTaxes(baseAmount: number): number {
  const activeTaxes = taxRates.filter(tax => tax.isActive);
  const totalTaxRate = activeTaxes.reduce((sum, tax) => sum + tax.rate, 0);
  return baseAmount * (totalTaxRate / 100);
}

// Helper function to calculate total import cost
export function calculateTotalCost(
  quantity: number,
  unitPrice: number,
  weight: number
): {
  productCost: number;
  shippingCost: number;
  taxes: number;
  fees: number;
  totalCost: number;
  tier: WeightTier;
} {
  const productCost = quantity * unitPrice;
  const tier = getTierByWeight(weight);
  const shippingCost = weight * tier.pricePerKg;
  const subtotal = productCost + shippingCost;
  const taxes = calculateTaxes(subtotal);
  const fees = calculationConfig.handlingFee + calculationConfig.customsClearanceFee;
  const insurance = subtotal * (calculationConfig.insuranceRate / 100);
  const totalCost = subtotal + taxes + fees + insurance;

  return {
    productCost,
    shippingCost,
    taxes,
    fees: fees + insurance,
    totalCost,
    tier,
  };
}
