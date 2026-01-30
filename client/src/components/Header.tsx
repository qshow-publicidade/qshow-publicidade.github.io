import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="container">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0052CC] via-[#CCFF00] to-[#8B00FF] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">Q</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-[#0052CC]">Q'SHOW</span>
              <span className="text-xs text-[#8B00FF] font-semibold">Publicidade de Impacto</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('quem-somos')}
              className="text-gray-700 hover:text-[#0052CC] font-medium transition-colors"
            >
              Quem Somos
            </button>
            <button
              onClick={() => scrollToSection('servicos')}
              className="text-gray-700 hover:text-[#0052CC] font-medium transition-colors"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('precos')}
              className="text-gray-700 hover:text-[#0052CC] font-medium transition-colors"
            >
              Preços
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="text-gray-700 hover:text-[#0052CC] font-medium transition-colors"
            >
              Contato
            </button>
            <button
              onClick={() => scrollToSection('orcamento')}
              className="btn-primary px-6 py-2 rounded-lg text-sm"
            >
              Solicitar Orçamento
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-[#0052CC]" />
            ) : (
              <Menu className="w-6 h-6 text-[#0052CC]" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-gray-200 pt-4 space-y-3">
            <button
              onClick={() => scrollToSection('quem-somos')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Quem Somos
            </button>
            <button
              onClick={() => scrollToSection('servicos')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('precos')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Preços
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Contato
            </button>
            <button
              onClick={() => scrollToSection('orcamento')}
              className="btn-primary w-full px-6 py-2 rounded-lg text-sm"
            >
              Solicitar Orçamento
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
