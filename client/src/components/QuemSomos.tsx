import { CheckCircle } from 'lucide-react';

export default function QuemSomos() {
  return (
    <section id="quem-somos" className="py-20 bg-white relative overflow-hidden">
      {/* Diagonal Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#CCFF00]/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#8B00FF]/10 to-transparent rounded-full blur-3xl"></div>

      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-[#0052CC]/10 rounded-full">
              <span className="text-[#0052CC] font-semibold text-sm">Sobre a Q'SHOW</span>
            </div>

            <h2 className="heading-lg text-gray-900 mb-6">
              Criatividade e Inovação em
              <span className="text-[#0052CC]"> Publicidade</span>
            </h2>

            <p className="body-lg text-gray-600 mb-6">
              A Q'SHOW é uma agência de publicidade especializada em criar campanhas de impacto que transformam marcas em referências no mercado. Com mais de 5 anos de experiência, temos ajudado centenas de empresas a alcançar seus objetivos através de estratégias criativas e inovadoras.
            </p>

            <p className="body-lg text-gray-600 mb-8">
              Nossa missão é simples: entregar resultados extraordinários através de publicidade que não apenas chama atenção, mas que realmente funciona e gera conversões para seu negócio.
            </p>

            {/* Benefits List */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-[#CCFF00] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Equipe Experiente</h4>
                  <p className="text-gray-600 text-sm">Profissionais com anos de experiência em publicidade e marketing</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-[#8B00FF] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Soluções Personalizadas</h4>
                  <p className="text-gray-600 text-sm">Cada campanha é desenvolvida especificamente para sua marca</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-[#0052CC] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Resultados Comprovados</h4>
                  <p className="text-gray-600 text-sm">240+ campanhas realizadas com taxa de satisfação de 100%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Stats */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              {/* Stat Card 1 */}
              <div className="bg-gradient-to-br from-[#0052CC] to-[#0040a3] rounded-2xl p-8 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="text-5xl font-bold mb-2">240+</div>
                  <p className="text-white/90 font-medium">Campanhas Realizadas</p>
                </div>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-gradient-to-br from-[#CCFF00] to-[#b3e600] rounded-2xl p-8 text-black relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="text-5xl font-bold mb-2">100+</div>
                  <p className="text-black/80 font-medium">Clientes Satisfeitos</p>
                </div>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-gradient-to-br from-[#8B00FF] to-[#6b00cc] rounded-2xl p-8 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="text-5xl font-bold mb-2">5</div>
                  <p className="text-white/90 font-medium">Anos de Experiência</p>
                </div>
              </div>

              {/* Stat Card 4 */}
              <div className="bg-gradient-to-br from-[#00d4ff] to-[#0099cc] rounded-2xl p-8 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="text-5xl font-bold mb-2">100%</div>
                  <p className="text-white/90 font-medium">Taxa de Satisfação</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
