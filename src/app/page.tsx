'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { LogoIcon, MenuIcon, XIcon, CalculatorIcon, ScaleIcon, TrendingDownIcon, CheckCircleIcon, ArrowRightIcon, BoxIcon, DollarIcon, TruckIcon, LayersIcon } from '@/components/ui/Icons';
import { weightTiers } from '@/data/mockData';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: ScaleIcon,
      title: 'Precios por Peso',
      description: 'Sistema de tarifas escalonadas que reduce el costo por kg a medida que aumenta el peso total.',
    },
    {
      icon: CalculatorIcon,
      title: 'Cálculo Preciso',
      description: 'Incluye todos los costos: producto, envío, impuestos, aranceles y gastos de aduana.',
    },
    {
      icon: TrendingDownIcon,
      title: 'Optimiza Costos',
      description: 'Visualiza cómo ahorrar combinando envíos para alcanzar mejores tarifas por volumen.',
    },
    {
      icon: LayersIcon,
      title: 'Configurable',
      description: 'Actualiza fácilmente tarifas, impuestos y variables de cálculo según tus necesidades.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <CalculatorIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="gradient-text">Calc</span>
                <span className="text-secondary">Import</span>
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-primary transition-colors">Características</a>
              <a href="#pricing" className="text-slate-600 hover:text-primary transition-colors">Tarifas</a>
              <Link href="/login"><Button variant="outline" size="sm">Iniciar Sesión</Button></Link>
              <Link href="/calculator"><Button size="sm">Calcular Ahora</Button></Link>
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
            <a href="#features" className="block text-slate-600 py-2">Características</a>
            <a href="#pricing" className="block text-slate-600 py-2">Tarifas</a>
            <Link href="/login"><Button variant="outline" className="w-full">Iniciar Sesión</Button></Link>
            <Link href="/calculator"><Button className="w-full">Calcular Ahora</Button></Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full text-secondary text-sm font-medium mb-6">
                <TrendingDownIcon className="w-4 h-4" />
                Ahorra hasta 48% en envíos por volumen
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Calculadora de{' '}
                <span className="gradient-text">Importaciones</span>{' '}
                Inteligente
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Calcula el costo total de tus importaciones con precisión. Sistema de precios escalonados por peso que te permite ahorrar más en cargas mayores.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/calculator">
                  <Button size="lg" className="w-full sm:w-auto">
                    Comenzar a Calcular
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#pricing">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Ver Tarifas
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop"
                  alt="Importaciones y logística"
                  width={800}
                  height={600}
                  className="w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>
              {/* Floating Card */}
              <div className="absolute -left-8 bottom-1/4 bg-white rounded-xl shadow-lg p-4 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <TrendingDownIcon className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">-48%</div>
                    <div className="text-sm text-slate-500">Ahorro máximo</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weight Tiers Section */}
      <section id="pricing" className="py-20 bg-gradient-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Tarifas Escalonadas por Peso
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Mientras más peso, mejor precio. Optimiza tus envíos y ahorra en cada importación.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {weightTiers.map((tier, index) => (
              <div
                key={tier.id}
                className={`bg-white rounded-2xl p-6 ${index === 3 ? 'ring-4 ring-secondary ring-offset-4' : ''}`}
              >
                <div className={`tier-badge tier-${index + 1} mb-4`}>{tier.label}</div>
                <div className="text-4xl font-bold text-slate-900 mb-2">
                  ${tier.pricePerKg.toFixed(2)}
                  <span className="text-lg font-normal text-slate-500">/kg</span>
                </div>
                <div className="text-slate-600 mb-4">
                  {tier.minWeight} - {tier.maxWeight ? `${tier.maxWeight} kg` : '+ kg'}
                </div>
                {tier.discount > 0 && (
                  <div className="flex items-center gap-2 text-secondary">
                    <TrendingDownIcon className="w-4 h-4" />
                    <span className="font-semibold">{tier.discount}% de descuento</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Todo lo que Necesitas para{' '}
              <span className="gradient-text">Calcular Importaciones</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Una herramienta completa que considera todos los factores para darte el costo real de tu mercadería.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="card p-6 text-center group">
                  <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                Cálculo Completo de{' '}
                <span className="gradient-text">Costos de Importación</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Nuestra calculadora incluye todos los elementos necesarios para determinar el costo final de tu mercadería importada.
              </p>
              <div className="space-y-4">
                {[
                  'Costo del producto (cantidad x precio unitario)',
                  'Costo de envío por peso con tarifa escalonada',
                  'IVA y aranceles de importación',
                  'Gastos de despacho aduanero',
                  'Seguro de mercadería',
                  'Tasas estadísticas',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircleIcon className="w-6 h-6 text-secondary flex-shrink-0" />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/calculator">
                  <Button size="lg">
                    Probar Calculadora
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop"
                alt="Cálculo de costos"
                width={800}
                height={600}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Comienza a Calcular tus Importaciones
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Herramienta gratuita para calcular el costo total de tus importaciones con precisión y transparencia.
          </p>
          <Link href="/calculator">
            <Button size="lg" variant="secondary">
              Usar Calculadora Gratis
              <ArrowRightIcon className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <CalculatorIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">CalcImport</span>
              </div>
              <p className="text-slate-400 text-sm">
                Calculadora de importaciones con lógica de precios escalonada por peso.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Herramientas</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/calculator" className="hover:text-white transition-colors">Calculadora</Link></li>
                <li><Link href="/history" className="hover:text-white transition-colors">Historial</Link></li>
                <li><Link href="/settings" className="hover:text-white transition-colors">Configuración</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Información</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#pricing" className="hover:text-white transition-colors">Tarifas</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Características</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Soporte</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Términos</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2026 CalcImport. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
