import Header from '@/components/Header';
import HeroBanner from '@/components/HeroBanner';
import QuemSomos from '@/components/QuemSomos';
import Servicos from '@/components/Servicos';
import Precos from '@/components/Precos';
import OrcamentoForm from '@/components/OrcamentoForm';
import Contato from '@/components/Contato';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroBanner />
        <QuemSomos />
        <Servicos />
        <Precos />
        <OrcamentoForm />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
