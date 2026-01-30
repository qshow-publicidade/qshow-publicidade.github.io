import { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function OrcamentoForm() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    empresa: '',
    servico: '',
    mensagem: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await fetch('https://formspree.io/f/mnngqzzy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({
          nome: '',
          email: '',
          telefone: '',
          empresa: '',
          servico: '',
          mensagem: ''
        });
        setTimeout(() => setSuccess(false), 5000);
      } else {
        setError('Erro ao enviar formulario. Tente novamente.');
      }
    } catch (err) {
      setError('Erro ao enviar formulario. Verifique sua conexao.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="orcamento" className="py-20 bg-gradient-to-b from-white via-[#f0f4ff] to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#0052CC]/5 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#8B00FF]/5 to-transparent rounded-full blur-3xl"></div>

      <div className="container relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-4 py-2 bg-[#0052CC]/10 rounded-full">
              <span className="text-[#0052CC] font-semibold text-sm">Solicite seu Orcamento</span>
            </div>
            <h2 className="heading-lg text-gray-900 mb-4">
              Vamos Conversar sobre seu
              <span className="text-[#0052CC]"> Projeto</span>
            </h2>
            <p className="body-lg text-gray-600">
              Preencha o formulario abaixo e nossa equipe entrara em contato com voce em breve.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            {/* Success Message */}
            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-green-900">Orcamento enviado com sucesso!</h4>
                  <p className="text-green-800 text-sm mt-1">Obrigado! Nossa equipe entrara em contato em breve.</p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-red-900">Erro ao enviar</h4>
                  <p className="text-red-800 text-sm mt-1">{error}</p>
                </div>
              </div>
            )}

            {/* Form Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Nome */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Nome Completo *</label>
                <input
                  type="text"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0052CC] focus:border-transparent transition-all"
                  placeholder="Seu nome"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0052CC] focus:border-transparent transition-all"
                  placeholder="seu@email.com"
                />
              </div>

              {/* Telefone */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Telefone *</label>
                <input
                  type="tel"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0052CC] focus:border-transparent transition-all"
                  placeholder="(61) 99402-0146"
                />
              </div>

              {/* Empresa */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Empresa *</label>
                <input
                  type="text"
                  name="empresa"
                  value={formData.empresa}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0052CC] focus:border-transparent transition-all"
                  placeholder="Nome da sua empresa"
                />
              </div>
            </div>

            {/* Servico */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Servico de Interesse *</label>
              <select
                name="servico"
                value={formData.servico}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0052CC] focus:border-transparent transition-all"
              >
                <option value="">Selecione um servico</option>
                <option value="Veiculacao de Spots de Audio">Veiculacao de Spots de Audio</option>
                <option value="Producao Musical Personalizada">Producao Musical Personalizada</option>
                <option value="Design Grafico">Design Grafico</option>
                <option value="Pacote Completo">Pacote Completo</option>
                <option value="Outro">Outro</option>
              </select>
            </div>

            {/* Mensagem */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-900 mb-2">Mensagem *</label>
              <textarea
                name="mensagem"
                value={formData.mensagem}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0052CC] focus:border-transparent transition-all resize-none"
                placeholder="Conte-nos sobre seu projeto e o que voce espera alcancar..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-4 rounded-lg text-lg font-semibold flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Enviando...
                </>
              ) : (
                <>
                  Enviar Orcamento
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            {/* Footer Text */}
            <p className="text-center text-gray-600 text-sm mt-6">
              Seus dados estao seguros conosco. Respeitamos sua privacidade.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
