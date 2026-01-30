import { Volume2, Music, Palette, ArrowRight } from 'lucide-react';

export default function Servicos() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      icon: Volume2,
      title: 'Veiculação de Spots de Áudio',
      description: 'Spots de áudio profissionais veiculados nos melhores horários para máximo impacto e alcance do seu público-alvo.',
      color: 'from-[#0052CC] to-[#0040a3]',
      textColor: 'text-[#0052CC]',
      features: ['Qualidade profissional', 'Veiculação estratégica', 'Suporte técnico 24/7']
    },
    {
      icon: Music,
      title: 'Produção Musical Personalizada',
      description: 'Criação completa de música personalizada com composição, arranjos e produção de estúdio para sua marca.',
      color: 'from-[#8B00FF] to-[#6b00cc]',
      textColor: 'text-[#8B00FF]',
      features: ['Composição original', 'Mixagem profissional', 'Qualidade de estúdio']
    },
    {
      icon: Palette,
      title: 'Design Gráfico',
      description: 'Criação de arte para panfletos, cartões de visita, convites e materiais promocionais de alta qualidade.',
      color: 'from-[#CCFF00] to-[#b3e600]',
      textColor: 'text-[#CCFF00]',
      features: ['Design criativo', 'Múltiplos formatos', 'Revisões ilimitadas']
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-gradient-to-b from-white via-[#f8f9ff] to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-gradient-to-br from-[#0052CC]/5 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-gradient-to-bl from-[#8B00FF]/5 to-transparent rounded-full blur-3xl"></div>

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-[#CCFF00]/20 rounded-full">
            <span className="text-[#0052CC] font-semibold text-sm">Nossos Serviços</span>
          </div>
          <h2 className="heading-lg text-gray-900 mb-4">
            Soluções Completas em
            <span className="text-[#0052CC]"> Publicidade</span>
          </h2>
          <p className="body-lg text-gray-600 max-w-2xl mx-auto">
            Oferecemos uma gama completa de serviços de publicidade para transformar sua marca e alcançar seus objetivos de negócio.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className={`heading-md ${service.textColor} mb-3 group-hover:translate-x-1 transition-transform duration-300`}>
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700 text-sm">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    onClick={() => scrollToSection('orcamento')}
                    className={`inline-flex items-center gap-2 font-semibold ${service.textColor} group-hover:gap-3 transition-all duration-300`}
                  >
                    Solicitar Orçamento
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-[#0052CC] via-[#8B00FF] to-[#CCFF00] rounded-2xl p-12 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative z-10">
            <h3 className="heading-md text-white mb-4">Pronto para transformar sua marca?</h3>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">
              Converse com nossos especialistas e descubra como podemos ajudar seu negócio a crescer.
            </p>
            <button
              onClick={() => scrollToSection('orcamento')}
              className="bg-white text-[#0052CC] font-bold px-8 py-3 rounded-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2 group"
            >
              Solicitar Orçamento Agora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
