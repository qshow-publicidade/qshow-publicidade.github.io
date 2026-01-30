import { Check, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Precos() {
  const [activeTab, setActiveTab] = useState<'veiculacao' | 'producao'>('veiculacao');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const plansVeiculacao = [
    {
      name: 'Plano 30 Dias',
      subtitle: '3 Chamadas',
      description: 'Ideal para testes e campanhas pontuais',
      price: 'R$ 2.999,70',
      period: '30 dias',
      calls: '3 chamadas/dia',
      total: 'Total: 90 chamadas',
      features: [
        '3 chamadas diárias',
        'Veiculação manhã, tarde e noite',
        'Qualidade profissional',
        'Suporte técnico'
      ],
      highlighted: false
    },
    {
      name: 'Plano 30 Dias',
      subtitle: '5 Chamadas',
      description: 'Maior exposição para campanhas intensivas',
      price: 'R$ 4.999,50',
      period: '30 dias',
      calls: '5 chamadas/dia',
      total: 'Total: 150 chamadas',
      features: [
        '5 chamadas diárias',
        'Veiculação manhã, tarde e noite',
        'Qualidade profissional',
        'Suporte técnico',
        'Relatório de performance'
      ],
      highlighted: true
    },
    {
      name: 'Plano 60 Dias',
      subtitle: '8 Chamadas',
      description: 'Melhor custo-benefício para campanhas longas',
      price: 'R$ 15.998,40',
      period: '60 dias',
      calls: '8 chamadas/dia',
      total: 'Total: 480 chamadas',
      features: [
        '8 chamadas diárias',
        'Veiculação manhã, tarde e noite',
        'Qualidade profissional',
        'Suporte técnico',
        'Relatório mensal',
        'Desconto especial'
      ],
      highlighted: false
    },
    {
      name: 'Plano 90 Dias',
      subtitle: '10 Chamadas',
      description: 'Máxima exposição com melhor preço',
      price: 'R$ 29.997,00',
      period: '90 dias',
      calls: '10 chamadas/dia',
      total: 'Total: 900 chamadas',
      features: [
        '10 chamadas diárias',
        'Veiculação manhã, tarde e noite',
        'Qualidade profissional',
        'Suporte técnico',
        'Relatório mensal',
        'Consultoria gratuita',
        'Desconto especial'
      ],
      highlighted: false
    }
  ];

  const plansProducao = [
    {
      name: 'Produção Musical',
      subtitle: 'Simples',
      description: 'Músicas para aniversário ou chá revelação',
      price: 'R$ 199,90',
      period: 'Único',
      features: [
        'Composição e produção simples',
        'Ideal para eventos pontuais'
      ],
      highlighted: false
    },
    {
      name: 'Produção Musical',
      subtitle: 'Completa',
      description: 'Arranjo, gravação, mixagem e masterização',
      price: 'R$ 799,90',
      period: 'Único',
      features: [
        'Composição, arranjo, gravação',
        'Mixagem e masterização profissional',
        'Qualidade de estúdio'
      ],
      highlighted: true
    }
  ];

  const plans = activeTab === 'veiculacao' ? plansVeiculacao : plansProducao;

  return (
    <section id="precos" className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#CCFF00]/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#0052CC]/10 to-transparent rounded-full blur-3xl"></div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-2 bg-[#8B00FF]/10 rounded-full">
            <span className="text-[#8B00FF] font-semibold text-sm">Tabela de Preços</span>
          </div>
          <h2 className="heading-lg text-gray-900 mb-4">
            Planos que se Adequam ao seu
            <span className="text-[#8B00FF]"> Orçamento</span>
          </h2>
          <p className="body-lg text-gray-600 max-w-2xl mx-auto">
            Escolha o plano perfeito para sua campanha de publicidade.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('veiculacao')}
            className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'veiculacao'
                ? 'bg-[#0052CC] text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Veiculação de Spots
          </button>
          <button
            onClick={() => setActiveTab('producao')}
            className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'producao'
                ? 'bg-[#0052CC] text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Produção Musical
          </button>
        </div>

        {/* Pricing Cards */}
        <div className={`grid gap-8 ${activeTab === 'veiculacao' ? 'md:grid-cols-4' : 'md:grid-cols-2'}`}>
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 group ${
                plan.highlighted
                  ? 'md:scale-105 bg-gradient-to-br from-[#0052CC] to-[#0040a3] text-white shadow-2xl'
                  : 'bg-white border border-gray-200 text-gray-900 hover:shadow-xl'
              }`}
            >
              {/* Highlighted Badge */}
              {plan.highlighted && (
                <div className="absolute top-0 right-0 bg-[#CCFF00] text-black px-4 py-1 text-xs font-bold rounded-bl-lg">
                  POPULAR
                </div>
              )}

              {/* Content */}
              <div className="p-8 h-full flex flex-col">
                {/* Header */}
                <div className="mb-6">
                  <h3 className={`text-lg font-bold mb-1 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-sm font-semibold mb-2 ${plan.highlighted ? 'text-[#CCFF00]' : 'text-[#0052CC]'}`}>
                    {plan.subtitle}
                  </p>
                  <p className={`text-xs ${plan.highlighted ? 'text-white/80' : 'text-gray-600'}`}>
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className={`text-4xl font-bold mb-1 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                    {plan.price}
                  </div>
                  <p className={`text-sm ${plan.highlighted ? 'text-white/80' : 'text-gray-600'}`}>
                    {plan.period}
                  </p>
                  {'calls' in plan && (plan as any).calls && (
                    <p className={`text-sm mt-1 ${plan.highlighted ? 'text-white/70' : 'text-gray-500'}`}>
                      {(plan as any).calls}
                    </p>
                  )}
                  {'total' in plan && (plan as any).total && (
                    <p className={`text-sm font-semibold mt-1 ${plan.highlighted ? 'text-[#CCFF00]' : 'text-[#0052CC]'}`}>
                      {(plan as any).total}
                    </p>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? 'text-[#CCFF00]' : 'text-[#0052CC]'}`} />
                      <span className={`text-sm ${plan.highlighted ? 'text-white/90' : 'text-gray-700'}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => scrollToSection('orcamento')}
                  className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 group ${
                    plan.highlighted
                      ? 'bg-[#CCFF00] text-black hover:shadow-lg'
                      : 'bg-[#0052CC] text-white hover:bg-[#0040a3]'
                  }`}
                >
                  Escolher Plano
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            Não encontrou o plano ideal? Converse com nossos especialistas!
          </p>
          <button
            onClick={() => scrollToSection('orcamento')}
            className="btn-secondary px-8 py-3 rounded-lg font-semibold inline-flex items-center gap-2 group"
          >
            Solicitar Orçamento Personalizado
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
