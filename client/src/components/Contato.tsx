import { Mail, Phone, MapPin, Instagram, Youtube, Globe } from 'lucide-react';

export default function Contato() {
  const handleWhatsAppClick = () => {
    const phoneNumber = '5561994020146';
    const message = 'Ola! Gostaria de solicitar um orcamento para a Q\'SHOW.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contato" className="py-20 bg-gradient-to-r from-[#0052CC] via-[#8B00FF] to-[#0052CC] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
              <span className="text-white font-semibold text-sm">Entre em Contato</span>
            </div>

            <h2 className="heading-lg text-white mb-6">
              Vamos Trabalhar
              <span className="text-[#CCFF00]"> Juntos</span>
            </h2>

            <p className="body-lg text-white/90 mb-8">
              Estamos prontos para ajudar sua empresa a crescer. Entre em contato conosco e descubra como a Q'SHOW pode transformar sua marca.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-8">
              {/* Email */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center group-hover:bg-[#CCFF00] transition-all duration-300">
                  <Mail className="w-6 h-6 text-white group-hover:text-[#0052CC] transition-colors" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email</h4>
                  <a href="mailto:contato@qshow.com.br" className="text-white/80 hover:text-[#CCFF00] transition-colors">
                    contato@qshow.com.br
                  </a>
                </div>
              </div>

              {/* Telefone */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center group-hover:bg-[#CCFF00] transition-all duration-300">
                  <Phone className="w-6 h-6 text-white group-hover:text-[#0052CC] transition-colors" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Telefone</h4>
                  <a href="tel:+5561994020146" className="text-white/80 hover:text-[#CCFF00] transition-colors">
                    (61) 99402-0146
                  </a>
                </div>
              </div>

              {/* Website */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center group-hover:bg-[#CCFF00] transition-all duration-300">
                  <Globe className="w-6 h-6 text-white group-hover:text-[#0052CC] transition-colors" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Website</h4>
                  <a href="https://qshow.com.br" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-[#CCFF00] transition-colors">
                    qshow.com.br
                  </a>
                </div>
              </div>
            </div>

            {/* CNPJ */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <p className="text-white/70 text-sm mb-1">CNPJ</p>
              <p className="text-white font-semibold">58.315.389/0001-44</p>
            </div>
          </div>

          {/* Right Content - Social Media */}
          <div>
            <h3 className="heading-md text-white mb-8">Nos Acompanhe nas Redes Sociais</h3>

            <div className="grid grid-cols-1 gap-4 mb-8">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/qshowweb?igsh=MXZoN3p2bnlxeDVjbg=="
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300 flex items-center gap-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#CCFF00] to-[#8B00FF] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Instagram</h4>
                  <p className="text-white/70 text-sm">@qshowweb</p>
                </div>
              </a>

              {/* YouTube */}
              <a
                href="https://m.youtube.com/@qshowweb"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all duration-300 flex items-center gap-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#FF0000] to-[#CCFF00] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Youtube className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">YouTube</h4>
                  <p className="text-white/70 text-sm">@qshowweb</p>
                </div>
              </a>
            </div>

            {/* CTA Button */}
            <button
              onClick={handleWhatsAppClick}
              className="w-full bg-[#CCFF00] text-black font-bold py-4 rounded-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <Phone className="w-5 h-5" />
              Chamar no WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
