import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Play, ArrowRight, CheckCircle, Award, 
  MapPin, Phone, Mail, ChevronRight, UserCircle
} from 'lucide-react';

const THEME = {
  colors: {
    primary: '#113532',     // Base Dark Verde
    accent: '#2D6A65',      // Verde/Teal FCarbon (Destaques, Sublinhados)
    surface: '#FFFFFF',     // Fundo Branco Real
    surfaceAlt: '#F9F9F9',  // Fundo cinza ultraleve (seções alternadas)
    textMain: '#113532',    // Títulos escuros 
    textBody: '#666666',    // Texto corrido suave
  }
};

export default function FCarbonLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-[#666666] antialiased selection:bg-[#2D6A65] selection:text-white">
      
      {/* HEADER PRINCIPAL TRANSPARENTE / BRANCO (Steiner Style) */}
      <header className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          
          {/* LOGO FCARBON */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('top')}>
            <img 
              src="assets/images/logo-fcon-engenharia-construcoes-01-custom-276x276.png" 
              alt="F/Carbon Logo" 
              className={`h-12 w-auto transition-all duration-300 ${scrolled ? '' : 'brightness-0 invert'}`} 
            />
          </div>

          {/* MENU DESKTOP SÓBRIO */}
          <nav className={`hidden md:flex items-center gap-8 font-semibold text-sm uppercase tracking-widest ${scrolled ? 'text-[#113532]' : 'text-white drop-shadow-sm'}`}>
            <button onClick={() => scrollTo('top')} className="hover:text-[#2D6A65] transition-colors focus:outline-none">Home</button>
            <button onClick={() => scrollTo('empresa')} className="hover:text-[#2D6A65] transition-colors focus:outline-none">A Empresa</button>
            <button onClick={() => scrollTo('obras')} className="hover:text-[#2D6A65] transition-colors focus:outline-none">Obras Recentes</button>
            <button onClick={() => scrollTo('lideranca')} className="hover:text-[#2D6A65] transition-colors focus:outline-none">Liderança</button>
            <button onClick={() => scrollTo('contato')} className="hover:text-[#2D6A65] transition-colors focus:outline-none">Contato</button>
          </nav>

          <button className={`md:hidden ${scrolled ? 'text-[#113532]' : 'text-white'}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU INTERACTIVE */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-40 pt-24 px-6 flex flex-col gap-6 text-[#113532] font-bold text-xl uppercase tracking-widest shadow-2xl">
          <button onClick={() => scrollTo('top')} className="text-left py-4 border-b border-gray-100 focus:outline-none hover:text-[#2D6A65]">Home</button>
          <button onClick={() => scrollTo('empresa')} className="text-left py-4 border-b border-gray-100 focus:outline-none hover:text-[#2D6A65]">A Empresa</button>
          <button onClick={() => scrollTo('obras')} className="text-left py-4 border-b border-gray-100 focus:outline-none hover:text-[#2D6A65]">Obras Recentes</button>
          <button onClick={() => scrollTo('lideranca')} className="text-left py-4 border-b border-gray-100 focus:outline-none hover:text-[#2D6A65]">Liderança</button>
          <button onClick={() => scrollTo('contato')} className="text-left py-4 focus:outline-none hover:text-[#2D6A65]">Contato</button>
        </div>
      )}

      {/* 1. HERO VIDEO BACKGROUND */}
      <section id="top" className="relative h-[80vh] md:h-screen w-full flex items-center justify-center overflow-hidden bg-[#113532]">
        {/* Mocking the Video with a High-Quality Corporate Infrastructure Image to simulate the video background */}
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop" 
          alt="Video Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
        
        {/* Optionally: Video Play Icon or pure silence like Steiner */}
      </section>

      {/* 2. A EMPRESA */}
      <section id="empresa" className="py-24 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#113532] uppercase tracking-tight mb-4">A Empresa</h2>
          <div className="w-16 h-1 bg-[#2D6A65] mx-auto mb-10"></div>
          <p className="text-lg md:text-xl text-[#666666] leading-relaxed font-light">
            F/Carbon é uma empresa idealizada para atender as exigências de mercado atreladas a grandes loteamentos, sempre em constante mudança, buscando entregar produtos e serviços de infraestrutura com excelência, utilizando as melhores práticas de gerenciamento e reengenharia de projetos. Direcionamos nossos esforços no planejamento, execução e controle rígido para mitigar o abandono de obras e resguardar o VGV do incorporador.
          </p>
        </div>
      </section>

      {/* 3. LINHA DO TEMPO (Timeline Progressiva) */}
      <section className="py-24 bg-[#F9F9F9]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-[#113532] uppercase tracking-tight mb-4 text-center md:text-left">Linha do Tempo Estratégica</h2>
          <div className="w-16 h-1 bg-[#2D6A65] mb-16 mx-auto md:mx-0"></div>

          <div className="relative border-l-2 border-gray-200 ml-4 md:ml-6 mt-8 space-y-16">
            
            {/* Timeline Item 1 */}
            <div className="relative pl-10 md:pl-16 flex flex-col md:flex-row gap-8 items-start group">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-white border-4 border-gray-300 group-hover:border-[#2D6A65] transition-colors"></div>
              <div className="w-full md:w-1/3 shrink-0 rounded overflow-hidden shadow-sm aspect-video">
                 <img src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=600" alt="Milestone 1" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#113532] mb-2 uppercase hover:text-[#2D6A65] transition-colors cursor-pointer">
                  Fase 1: Diagnóstico Integrado
                </h3>
                <p className="text-[#666666] leading-relaxed">
                  Análise técnica e profunda dos projetos complementares básicos de loteamento. 
                  Levantamento das demandas reais de Terraplenagem, Contenções e Fundações de Grande Porte.
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative pl-10 md:pl-16 flex flex-col md:flex-row gap-8 items-start group">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-white border-4 border-gray-300 group-hover:border-[#2D6A65] transition-colors"></div>
              <div className="w-full md:w-1/3 shrink-0 rounded overflow-hidden shadow-sm aspect-video">
                 <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=600" alt="Milestone 2" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#113532] mb-2 uppercase hover:text-[#2D6A65] transition-colors cursor-pointer">
                  Fase 2: Reengenharia Hídrica e Solo
                </h3>
                <p className="text-[#666666] leading-relaxed">
                  Otimização inteligente dos dados técnicos (drenagem pluvial, espessuras de pavimentação, água e esgoto)
                  visando a maximização do retorno financeiro sem perda de escopo legal.
                </p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative pl-10 md:pl-16 flex flex-col md:flex-row gap-8 items-start group">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-white border-4 border-gray-300 group-hover:border-[#2D6A65] transition-colors"></div>
              <div className="w-full md:w-1/3 shrink-0 rounded overflow-hidden shadow-sm aspect-video">
                 <img src="https://images.unsplash.com/photo-1590674825000-dc9778736780?q=80&w=600" alt="Milestone 3" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#113532] mb-2 uppercase hover:text-[#2D6A65] transition-colors cursor-pointer">
                  Fase 3: Execução Centralizada
                </h3>
                <p className="text-[#666666] leading-relaxed">
                  Afastando a dor de cabeça da multiplicidade de fornecedores. Atuamos como a espinha dorsal de todo o canteiro: do asfalto à entrega luxuosa do Club House.
                </p>
              </div>
            </div>

            {/* Timeline Item 4 */}
            <div className="relative pl-10 md:pl-16 flex flex-col md:flex-row gap-8 items-start group">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-[#2D6A65] border-4 border-[#2D6A65] shadow-[0_0_10px_rgba(45,106,101,0.5)]"></div>
              <div className="w-full md:w-1/3 shrink-0 rounded overflow-hidden shadow-sm aspect-video">
                 <img src="https://images.unsplash.com/photo-1426927308491-6380b6a9936f?q=80&w=600" alt="Milestone 4" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2D6A65] mb-2 uppercase cursor-pointer">
                  Marco Histórico: +1 Milhão de M²
                </h3>
                <p className="text-[#666666] leading-relaxed">
                  Mais de quatorze anos de mercado operando com taxa de 0% de distrato ou abandono de obras no currículo do nosso núcleo técnico-diretivo.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. OBRAS RECENTES (Grid 3 Colunas Minimalista com Hover Escuro) */}
      <section id="obras" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-[#113532] uppercase tracking-tight mb-4">Obras Recentes</h2>
              <div className="w-16 h-1 bg-[#2D6A65] mx-auto md:mx-0"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gray-100 shadow-sm">
            {/* Obra 1 */}
            <div className="group relative w-full aspect-[4/3] md:aspect-square overflow-hidden bg-[#113532] cursor-pointer cursor-crosshair">
              <img src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=600" alt="Obra 1" className="w-full h-full object-cover opacity-90 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/80 to-transparent">
                <span className="w-8 h-1 bg-[#2D6A65] mb-4"></span>
                <h3 className="text-2xl font-bold text-white tracking-widest uppercase">Strata Slope</h3>
                <p className="text-white/80 mt-2 text-sm uppercase">Pavimentação e Terraplenagem</p>
              </div>
            </div>
            
            {/* Obra 2 */}
            <div className="group relative w-full aspect-[4/3] md:aspect-square overflow-hidden bg-[#113532] cursor-pointer cursor-crosshair">
              <img src="https://images.unsplash.com/photo-1503387762-592dea58ef23?q=80&w=600" alt="Obra 2" className="w-full h-full object-cover opacity-90 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/80 to-transparent">
                <span className="w-8 h-1 bg-[#2D6A65] mb-4"></span>
                <h3 className="text-2xl font-bold text-white tracking-widest uppercase">Solo Grampeado</h3>
                <p className="text-white/80 mt-2 text-sm uppercase">Obras de Contrapartida Cajamar</p>
              </div>
            </div>

            {/* Obra 3 */}
            <div className="group relative w-full aspect-[4/3] md:aspect-square overflow-hidden bg-[#113532] cursor-pointer cursor-crosshair">
              <img src="https://images.unsplash.com/photo-1504307651254-35680f3366d4?q=80&w=600" alt="Obra 3" className="w-full h-full object-cover opacity-90 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/80 to-transparent">
                <span className="w-8 h-1 bg-[#2D6A65] mb-4"></span>
                <h3 className="text-2xl font-bold text-white tracking-widest uppercase">Alphaville</h3>
                <p className="text-white/80 mt-2 text-sm uppercase">Drenagem Profunda</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LIDERANÇA (Diretor - Layout Dividido) */}
      <section id="lideranca" className="py-24 bg-[#F9F9F9]">
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid md:grid-cols-2 gap-16 items-center">
              
              {/* Foto do Diretor */}
              <div className="flex flex-col gap-6 w-full">
                <div className="w-full aspect-[4/3] bg-gray-200 overflow-hidden shadow-lg border border-gray-100">
                  {/* Foto genérica/Mockup de rosto de diretor */}
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800" alt="Liderança" className="w-full h-full object-cover object-top grayscale" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-[#113532] uppercase tracking-tight">Conselho Administrativo</h3>
                  <p className="text-[#2D6A65] font-bold tracking-widest uppercase text-sm mt-1">Diretoria Executiva</p>
                </div>
              </div>

              {/* Texto Liderança */}
              <div>
                <h2 className="text-3xl font-bold text-[#113532] uppercase tracking-tight mb-4">Liderança Técnica</h2>
                <div className="w-16 h-1 bg-[#2D6A65] mb-10"></div>
                <ul className="space-y-6 text-[#666666] leading-relaxed">
                  <li className="flex gap-4">
                    <div className="mt-1 text-[#2D6A65]"><CheckCircle size={20} /></div>
                    <p>Corpo técnico composto por lideranças com formação em <strong>Engenharia Civil</strong> pelos melhores polos de ensino do Estado de São Paulo.</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="mt-1 text-[#2D6A65]"><CheckCircle size={20} /></div>
                    <p>Pós-graduação contínua em <strong>Engenharia de Segurança e Gestão Logística</strong> aplicadas à infraestrutura.</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="mt-1 text-[#2D6A65]"><CheckCircle size={20} /></div>
                    <p>Experiência prática com mais de <strong>20 anos de chão de estradão e asfalto</strong>, resolvendo imprevistos geológicos de altíssima complexidade técnica.</p>
                  </li>
                  <li className="flex gap-4">
                    <div className="mt-1 text-[#2D6A65]"><CheckCircle size={20} /></div>
                    <p>Acompanhamento diário visando blindagem das normas da ABNT e garantia CQP (Controle de Qualidade em Pavimentação).</p>
                  </li>
                </ul>
              </div>

           </div>
        </div>
      </section>

      {/* 6. CLIENTES (Barra Inferior de Parcerias Institucionais) */}
      <section className="py-20 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
             <h2 className="text-2xl font-bold text-[#113532] uppercase tracking-tight mb-4">Clientes e Certificações</h2>
             <div className="w-12 h-1 bg-[#2D6A65] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 items-center justify-items-center opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <img src="assets/images/cliente1-240x120.jpg" alt="Cliente 1" className="h-12 md:h-16 w-auto object-contain" />
            <img src="assets/images/cliente2-240x120.jpg" alt="Cliente 2" className="h-12 md:h-16 w-auto object-contain" />
            <img src="assets/images/cliente3-240x120.jpg" alt="Cliente 3" className="h-12 md:h-16 w-auto object-contain" />
            <img src="assets/images/cliente4-240x120.jpg" alt="Cliente 4" className="h-12 md:h-16 w-auto object-contain" />
            <img src="assets/images/cliente5-240x120.jpg" alt="Cliente 5" className="h-12 md:h-16 w-auto object-contain" />
            <img src="assets/images/cliente6-240x120.jpg" alt="Cliente 6" className="h-12 md:h-16 w-auto object-contain" />
            <img src="assets/images/cliente7-240x120.jpg" alt="Cliente 7" className="h-12 md:h-16 w-auto object-contain" />
            <img src="assets/images/cliente8-240x120.jpg" alt="Cliente 8" className="h-12 md:h-16 w-auto object-contain" />
            <img src="assets/images/logo-jm2-3-700x700.png" alt="Parceiro JM2" className="h-12 md:h-16 w-auto object-contain" />
          </div>
        </div>
      </section>

      {/* 7. CONTATO E FOOTER INSTITUCIONAL */}
      <footer id="contato" className="bg-[#113532] text-[#888888] py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 text-sm">
          
          <div className="md:col-span-2">
            <div className="text-2xl font-black tracking-tighter text-white mb-6 uppercase">
              F/CARBON<span className="text-[#2D6A65]">.</span>
            </div>
            <p className="max-w-sm leading-relaxed mb-6 text-white/70">
              Empresa consolidada na prestação de serviços de excelência para infraestrutura pesada, loteamentos de alto padrão e reengenharia técnica em todo território naciona.
            </p>
            <button className="bg-[#2D6A65] text-white px-8 py-3 font-semibold hover:bg-white hover:text-[#113532] transition-colors shadow-lg uppercase tracking-widest text-xs">
              Solicitar Contato Especializado
            </button>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm border-b border-white/20 pb-2">Links Úteis</h4>
            <ul className="space-y-4 flex flex-col text-white/70">
              <button onClick={() => scrollTo('top')} className="text-left hover:text-[#2D6A65] transition-colors">Home</button>
              <button onClick={() => scrollTo('empresa')} className="text-left hover:text-[#2D6A65] transition-colors">Quem Somos</button>
              <button onClick={() => scrollTo('obras')} className="text-left hover:text-[#2D6A65] transition-colors">Obras e Portfólio</button>
              <button onClick={() => scrollTo('lideranca')} className="text-left hover:text-[#2D6A65] transition-colors">Conselho e Governança</button>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm border-b border-white/20 pb-2">Central de Atendimento</h4>
            <ul className="space-y-4 text-white/70">
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-[#2D6A65]" /> São Paulo - SP
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#2D6A65]" /> (14) 99999-9999
              </li>
              <li className="flex items-center gap-3 mt-4 text-white hover:text-[#2D6A65] transition-colors">
                <Mail size={16} className="text-[#2D6A65]" /> atendimento@fcarbon.com.br
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/50">
          <p>© 2026 Grupo Fcon Carbon. Todos os direitos reservados à marca corporativa.</p>
          <p className="mt-2 md:mt-0 opacity-50">Produzido por Alpha Factory Squads</p>
        </div>
      </footer>

    </div>
  );
}
