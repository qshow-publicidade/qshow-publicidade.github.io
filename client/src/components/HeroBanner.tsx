import { ArrowRight } from 'lucide-react';

export default function HeroBanner() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/hero-banner.png)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container relative z-10 flex flex-col items-start justify-center h-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
            <span className="w-2 h-2 bg-[#CCFF00] rounded-full animate-pulse"></span>
            <span className="text-white text-sm font-medium">Publicidade que gera resultados</span>
          </div>

          {/* Main Heading */}
          <h1 className="display-bold text-white mb-6 leading-tight">
            Publicidade de
            <span className="block bg-gradient-to-r from-[#CCFF00] via-[#8B00FF] to-[#0052CC] bg-clip-text text-transparent">
              Impacto Total
            </span>
          </h1>

          {/* Description */}
          <p className="body-lg text-white/90 mb-8 max-w-xl">
            Transforme sua marca em uma força irresistível no mercado. Com 240 campanhas realizadas e 100 clientes satisfeitos, a Q'SHOW traz criatividade, inovação e resultados comprovados para sua empresa.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollToSection('orcamento')}
              className="btn-primary px-8 py-4 rounded-lg text-lg font-semibold flex items-center gap-2 group"
            >
              Solicitar Orçamento
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('servicos')}
              className="px-8 py-4 rounded-lg text-lg font-semibold border-2 border-white text-white hover:bg-white/10 transition-all"
            >
              Conhecer Serviços
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-white/20">
            <div>
              <div className="text-4xl font-bold text-[#CCFF00]">240+</div>
              <div className="text-white/80 text-sm mt-1">Campanhas Realizadas</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#8B00FF]">100+</div>
              <div className="text-white/80 text-sm mt-1">Clientes Satisfeitos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#0052CC]">5</div>
              <div className="text-white/80 text-sm mt-1">Anos de Experiência</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/60 text-sm">Role para explorar</span>
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
