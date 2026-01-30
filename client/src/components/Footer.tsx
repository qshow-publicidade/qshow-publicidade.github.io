import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0052CC] via-[#CCFF00] to-[#8B00FF] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">Q</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white">Q'SHOW</span>
                <span className="text-xs text-[#CCFF00] font-semibold">Publicidade de Impacto</span>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Transformando marcas em referencias no mercado atraves de publicidade criativa e inovadora.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Links Rapidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#quem-somos" className="hover:text-[#0052CC] transition-colors">
                  Quem Somos
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#0052CC] transition-colors">
                  Servicos
                </a>
              </li>
              <li>
                <a href="#precos" className="hover:text-[#0052CC] transition-colors">
                  Precos
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-[#0052CC] transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Servicos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#servicos" className="hover:text-[#0052CC] transition-colors">
                  Veiculacao de Spots
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#0052CC] transition-colors">
                  Producao Musical
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#0052CC] transition-colors">
                  Design Grafico
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:contato@qshow.com.br" className="hover:text-[#0052CC] transition-colors">
                  contato@qshow.com.br
                </a>
              </li>
              <li>
                <a href="tel:+5561994020146" className="hover:text-[#0052CC] transition-colors">
                  (61) 99402-0146
                </a>
              </li>
              <li>
                <a href="https://qshow.com.br" target="_blank" rel="noopener noreferrer" className="hover:text-[#0052CC] transition-colors">
                  qshow.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          {/* Bottom */}
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-gray-400 flex items-center gap-1">
              Feito com <Heart className="w-4 h-4 text-[#CCFF00] fill-current" /> pela Q'SHOW
            </p>
            <p className="text-sm text-gray-400 mt-4 md:mt-0">
              CNPJ: 58.315.389/0001-44
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
