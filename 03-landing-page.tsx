import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ShieldCheck, 
  Layers, 
  Scaling, 
  ChevronDown, 
  ChevronUp,
  MapPin,
  Phone,
  Mail 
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

const FCarbonLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [openFaq, setOpenFaq] = React.useState<number | null>(null);

  React.useEffect(() => {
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

  const faqData = [
    {
      q: "Vocês atendem todo o estado de São Paulo?",
      a: "Sim, nossa equipe está preparada para atuar em projetos de loteamentos e incorporações em diversas regiões de São Paulo, sempre mantendo os mesmos padrões de qualidade."
    },
    {
      q: "Vocês atuam apenas em loteamentos completos?",
      a: "Não, atendemos desde pequenos empreendimentos até grandes loteamentos, oferecendo consultoria e soluções sob medida para cada necessidade."
    },
    {
      q: "Vocês executam somente obras de alto padrão?",
      a: "Embora sejamos especialistas em alto padrão, nosso foco principal é a excelência técnica em qualquer tipo de obra, garantindo o melhor resultado para o investimento."
    },
    {
      q: "Vocês podem analisar um projeto já existente?",
      a: "Sim, nossa equipe de engenharia oferece serviços de auditoria e otimização de projetos já iniciados, buscando maior eficiência e redução de custos."
    }
  ];

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-[#666666] antialiased selection:bg-[#2D6A65] selection:text-white">
      
      {/* HEADER PRINCIPAL */}
      <header className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center text-xs">
          
          {/* LOGO FCARBON */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('top')}>
            <img 
              src="assets/images/logo-fcon-engenharia-construcoes-01-custom-276x276.png" 
              alt="F/Carbon Logo" 
              className={`h-10 w-auto transition-all duration-300 ${scrolled ? '' : 'brightness-0 invert'}`} 
            />
          </div>

          {/* MENU DESKTOP */}
          <nav className={`hidden md:flex items-center gap-10 font-bold uppercase tracking-widest ${scrolled ? 'text-[#113532]' : 'text-white'}`}>
            <button onClick={() => scrollTo('solucoes')} className="hover:text-[#2D6A65] transition-colors focus:outline-none">Serviços</button>
            <button onClick={() => scrollTo('obras')} className="hover:text-[#2D6A65] transition-colors focus:outline-none">Projetos</button>
            <button onClick={() => scrollTo('contato')} className="hover:text-[#2D6A65] transition-colors focus:outline-none">Fale Conosco</button>
            <button onClick={() => scrollTo('faq')} className="hover:text-[#2D6A65] transition-colors focus:outline-none">FAQ</button>
          </nav>

          <button className={`hidden md:block py-2 px-6 rounded-full font-bold uppercase tracking-widest transition-all ${scrolled ? 'bg-[#113532] text-white' : 'bg-white text-[#113532]'}`}>
            Agendar Reunião
          </button>

          <button className={`md:hidden ${scrolled ? 'text-[#113532]' : 'text-white'}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* 1. HERO COM FORMULÁRIO */}
      <section id="top" className="relative min-h-screen w-full flex items-center bg-[#113532] py-24 md:py-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070" 
          alt="Video Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#113532]/90 via-[#113532]/60 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7">
               <h1 className="text-white text-3xl md:text-5xl font-black uppercase tracking-tight leading-[1.1] mb-6">
                 Soluções completas em infraestrutura e edificações de alto padrão para Loteamentos e Incorporações em São Paulo
               </h1>
               <p className="text-white/80 text-base md:text-lg max-w-xl mb-8 leading-relaxed">
                 Trabalhamos para garantir que o seu empreendimento seja entregue com o máximo de qualidade, dentro do prazo e com o melhor custo-benefício.
               </p>
               <div className="flex flex-wrap gap-4">
                  <button onClick={() => scrollTo('solucoes')} className="bg-[#2D6A65] text-white px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-[#113532] transition-all">
                    Quer saber mais?
                  </button>
                  <button onClick={() => scrollTo('contato')} className="border border-white text-white px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-[#113532] transition-all">
                    Contato
                  </button>
               </div>
            </div>

            <div className="md:col-span-5 bg-white p-8 shadow-2xl rounded-sm">
                <h3 className="text-[#113532] font-black uppercase text-xl mb-6 text-center italic tracking-tighter">Peça seu orçamento abaixo</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <input type="text" placeholder="Nome Completo" className="w-full bg-gray-50 border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#2D6A65]" />
                  <input type="email" placeholder="E-mail" className="w-full bg-gray-50 border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#2D6A65]" />
                  <input type="tel" placeholder="Telefone / WhatsApp" className="w-full bg-gray-50 border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#2D6A65]" />
                  <input type="text" placeholder="Sua Empresa" className="w-full bg-gray-50 border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#2D6A65]" />
                  <select className="w-full bg-gray-50 border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#2D6A65]">
                    <option value="">Como podemos ajudar?</option>
                    <option value="infra">Infraestrutura</option>
                    <option value="obra">Obra Civil</option>
                    <option value="gestao">Gerenciamento</option>
                  </select>
                  <button className="w-full bg-[#113532] text-white py-4 font-bold uppercase tracking-widest text-sm hover:bg-[#2D6A65] transition-all">
                    Enviar Solicitação
                  </button>
                </form>
            </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="bg-[#2D6A65] py-10">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
              <div>
                <span className="block text-4xl font-black italic tracking-tighter">+14 anos</span>
                <span className="block text-xs uppercase tracking-widest opacity-80 mt-1">de experiência de mercado</span>
              </div>
              <div className="border-y md:border-y-0 md:border-x border-white/20 py-6 md:py-0">
                <span className="block text-4xl font-black italic tracking-tighter">+1 milhão de m²</span>
                <span className="block text-xs uppercase tracking-widest opacity-80 mt-1">de infraestrutura executada</span>
              </div>
              <div>
                <span className="block text-4xl font-black italic tracking-tighter">+80 loteamentos</span>
                <span className="block text-xs uppercase tracking-widest opacity-80 mt-1">atendidos com excelência</span>
              </div>
          </div>
      </section>

      {/* 3. CLIENT LOGOS (Mantendo o grid profissional) */}
      <section className="py-12 bg-white border-b border-gray-100 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 opacity-30 grayscale flex flex-wrap justify-center gap-12 items-center">
            <span className="font-bold opacity-30 italic">CIPASA</span>
            <span className="font-bold opacity-30 italic">ALPHAVILLE</span>
            <span className="font-bold opacity-30 italic">DIRECIONAL</span>
            <span className="font-bold opacity-30 italic">ZOPONE</span>
            <span className="font-bold opacity-30 italic">TAMBORÉ</span>
            <span className="font-bold opacity-30 italic">LOTE5</span>
            <span className="font-bold opacity-30 italic">FIVE5</span>
          </div>
      </section>

      {/* 4. DIFERENCIAIS (3 Colunas) */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-6 text-center">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-[#2D6A65] mb-4">Alguns dos diferenciais da nossa companhia</h4>
            <div className="grid md:grid-cols-3 gap-12 mt-16">
               <div className="p-8 group hover:-translate-y-2 transition-transform duration-500">
                  <div className="bg-[#F9F9F9] w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 text-[#2D6A65]">
                    <ShieldCheck className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-black uppercase text-[#113532] mb-4 italic tracking-tight leading-none">Experiência que reduz risco</h3>
                  <p className="text-sm leading-relaxed text-[#666666]">Com mais de 14 anos de atuação, entregamos projetos eficientes que minimizam riscos em cada etapa.</p>
               </div>
               <div className="p-8 group hover:-translate-y-2 transition-transform duration-500">
                  <div className="bg-[#F9F9F9] w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 text-[#2D6A65]">
                    <Layers className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-black uppercase text-[#113532] mb-4 italic tracking-tight leading-none">Solução completa</h3>
                  <p className="text-sm leading-relaxed text-[#666666]">Cuidamos de tudo, desde a infraestrutura inicial até as edificações finais, para sua total tranquilidade.</p>
               </div>
               <div className="p-8 group hover:-translate-y-2 transition-transform duration-500">
                  <div className="bg-[#F9F9F9] w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 text-[#2D6A65]">
                    <Scaling className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-black uppercase text-[#113532] mb-4 italic tracking-tight leading-none">Reengenharia e otimização</h3>
                  <p className="text-sm leading-relaxed text-[#666666]">Ajudamos a tornar o seu projeto mais inteligente, focando em redução de custos e prazos de execução.</p>
               </div>
            </div>
         </div>
      </section>

      {/* 5. NOSSAS SOLUÇÕES (Grid 1-6) */}
      <section id="solucoes" className="py-24 bg-[#F9F9F9]">
         <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-black text-[#113532] uppercase italic tracking-tight mb-4 text-center md:text-left underline decoration-[#2D6A65] decoration-4 underline-offset-8">Nossas Soluções</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
               {[
                 {num: "01", title: "Infraestrutura urbana"},
                 {num: "02", title: "Edificação de alto padrão"},
                 {num: "03", title: "Gestão e contenção"},
                 {num: "04", title: "Estruturas metálicas"},
                 {num: "05", title: "Obras de contrapartida"},
                 {num: "06", title: "Projetos complementares e gerenciamento"}
               ].map((item, idx) => (
                 <div key={idx} className="relative h-64 overflow-hidden group cursor-pointer border border-gray-100 shadow-sm">
                    <img src={`https://images.unsplash.com/photo-${1541888946425 + idx}-d81bb19480c5?q=80&w=600`} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-[#113532]/70 group-hover:bg-[#113532]/85 transition-all"></div>
                    <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
                       <span className="text-6xl font-black italic opacity-20">{item.num}</span>
                       <h4 className="text-xl font-black uppercase italic tracking-tighter leading-none">{item.title}</h4>
                    </div>
                 </div>
               ))}
            </div>
            
            <div className="mt-12 text-center md:text-left">
               <button onClick={() => scrollTo('contato')} className="bg-[#113532] text-white px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-[#2D6A65] transition-all">
                 Ajudar agora
               </button>
            </div>
         </div>
      </section>

      {/* 6. SEU PARCEIRO PERFEITO (Sobre 1) */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div>
               <h2 className="text-3xl font-black text-[#113532] uppercase italic tracking-tight mb-6 leading-none">Seu parceiro perfeito!</h2>
               <div className="w-12 h-1 bg-[#2D6A65] mb-8"></div>
               <p className="text-[#666666] leading-relaxed mb-10 text-justify">
                 Com sede em Campinas, a F/CARBON é dedicada a transformar projetos desafiadores em realidades sustentáveis e eficientes. Nossa história é marcada pela busca constante da excelência técnica e pelo compromisso com o sucesso de nossos parceiros em cada m² construído. Através de uma gestão rigorosa e visão inovadora, mitigamos riscos e maximizamos o VGV para incorporadores de todo o estado.
               </p>
               <div className="flex flex-wrap gap-4">
                  <button className="bg-[#113532] text-white px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-[#2D6A65] transition-all">Nossa apresentação</button>
                  <button onClick={() => scrollTo('contato')} className="border border-[#113532] text-[#113532] px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-[#113532] hover:text-white transition-all">Agendar Reunião</button>
               </div>
            </div>
            <div className="rounded-sm overflow-hidden shadow-2xl skew-y-1">
               <img src="https://images.unsplash.com/photo-1503387762-592dea58ef23?q=80&w=1200" alt="Sobre FCarbon" />
            </div>
         </div>
      </section>

      {/* 7. PROJETOS EM DESTAQUE */}
      <section id="obras" className="py-24 bg-[#2D6A65]">
         <div className="max-w-5xl mx-auto px-6 text-center text-white">
            <h2 className="text-3xl font-black uppercase italic tracking-tight mb-12">Alguns Projetos em destaque</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[1,2,3,4,5,6,7,8].map(i => (
                 <div key={i} className="aspect-[4/3] bg-white/10 overflow-hidden cursor-pointer group">
                    <img src={`https://images.unsplash.com/photo-${1504307651254 + i}-35680f3366d4?q=80&w=400`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* 8. SMART HIGHLIGHT (Mais do que executar) */}
      <section className="py-24 bg-white">
         <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-[#113532] uppercase italic tracking-tighter mb-8 leading-none">
              Mais do que executar. Ajudamos a tornar o seu projeto mais inteligente.
            </h2>
            <p className="text-[#666666] leading-relaxed mb-10 font-light">
              Atuamos com Engenharia de Valor, focando na redução de custos sem comprometer a qualidade ou os prazos de entrega. Na F/CARBON, cada detalhe é pensado para otimizar o retorno sobre o seu investimento e garantir segurança jurídica total para o empreendimento.
            </p>
            <button onClick={() => scrollTo('contato')} className="bg-[#113532] text-white px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-[#2D6A65] transition-all skew-x-[-10deg]">
               <span className="block skew-x-[10deg]">FALAR COM UM ESPECIALISTA</span>
            </button>
         </div>
      </section>

      {/* 9. CAPACIDADE TÉCNICA (Sobre 2) */}
      <section className="py-24 bg-[#F9F9F9]">
         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 rounded-sm overflow-hidden shadow-xl -rotate-1">
               <img src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=1200" alt="Capacidade Técnica" />
            </div>
            <div className="order-1 md:order-2">
               <h2 className="text-3xl font-black text-[#113532] uppercase italic tracking-tight mb-6 leading-none">Uma empresa formada por experiência de campo, capacidade técnica e compromisso de entrega</h2>
               <div className="w-12 h-1 bg-[#2D6A65] mb-8"></div>
               <p className="text-[#666666] leading-relaxed mb-6 italic">
                "Na F/CARBON, cada projeto é tratado de forma única, buscando integrar as melhores práticas de engenharia com as necessidades específicas de cada cliente."
               </p>
               <p className="text-[#666666] leading-relaxed">
                Unimos a visão de campo com o domínio técnico para superar os desafios mais complexos, garantindo resultados reais e segurança jurídica em todas as etapas de execução da infraestrutura e edificações de alto padrão.
               </p>
            </div>
         </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section id="faq" className="py-24 bg-white">
         <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-3xl font-black text-[#113532] uppercase italic tracking-tight mb-12 text-center">Perguntas Frequentes</h2>
            <div className="space-y-4">
              {faqData.map((item, i) => (
                <div key={i} className="border border-gray-100 shadow-sm overflow-hidden transition-all duration-300">
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex justify-between items-center p-6 text-left bg-[#113532] text-white hover:bg-[#2D6A65] transition-colors"
                  >
                    <span className="font-bold uppercase tracking-tight italic">{i+1}- {item.q}</span>
                    <span>{openFaq === i ? <ChevronUp className="w-5 h-5"/> : <ChevronDown className="w-5 h-5"/>}</span>
                  </button>
                  {openFaq === i && (
                    <div className="p-6 bg-gray-50 text-[#666666] leading-relaxed text-sm animate-fade-in">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
         </div>
      </section>

      {/* 11. FOOTER CTA */}
      <section className="py-24 bg-[#113532] relative overflow-hidden">
         <div className="absolute inset-x-0 bottom-0 h-1 bg-[#2D6A65]"></div>
         <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tighter mb-8 leading-none">
              Se o seu projeto exige capacidade técnica, escala e previsibilidade, a conversa começa aqui.
            </h2>
            <button onClick={() => scrollTo('top')} className="bg-[#2D6A65] text-white px-12 py-5 font-black uppercase tracking-widest text-sm hover:bg-white hover:text-[#113532] transition-all shadow-2xl">
               SOLICITAR ORÇAMENTO
            </button>
         </div>
      </section>

      {/* 12. FOOTER INSTITUCIONAL */}
      <footer id="contato" className="bg-[#F9F9F9] py-16 text-gray-500">
         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                 <img src="assets/images/logo-fcon-engenharia-construcoes-01-custom-276x276.png" alt="Logo" className="h-8 w-auto grayscale opacity-50" />
                 <span className="text-[#113532] font-black italic tracking-tighter">F/CARBON</span>
              </div>
              <p className="max-w-sm text-sm">Mais de quatorze anos de mercado operando com taxa de 0% de distrato ou abandono de obras no currículo do nosso núcleo técnico-diretivo.</p>
            </div>
            <div>
               <h4 className="font-black text-[#113532] uppercase italic mb-6">Contato</h4>
               <ul className="text-sm space-y-2">
                  <li>(14) 3206-0607</li>
                  <li>Início: Rua Eng. Saint Martin, 24-75</li>
                  <li>Bauru - SP | 17012-056</li>
               </ul>
            </div>
            <div>
               <h4 className="font-black text-[#113532] uppercase italic mb-6">Explore</h4>
               <ul className="text-sm space-y-2 uppercase font-bold tracking-widest">
                  <li className="cursor-pointer hover:text-[#2D6A65]" onClick={() => scrollTo('solucoes')}>Serviços</li>
                  <li className="cursor-pointer hover:text-[#2D6A65]" onClick={() => scrollTo('obras')}>Projetos</li>
                  <li className="cursor-pointer hover:text-[#2D6A65]" onClick={() => scrollTo('top')}>Orçamento</li>
               </ul>
            </div>
         </div>
         <div className="max-w-7xl mx-auto px-6 border-t border-gray-200 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-bold tracking-[0.2em]">
            <p>© 2026 Grupo Fcon Carbon. Todos os direitos reservados.</p>
            <p className="mt-4 md:mt-0 opacity-40">Produzido por Alpha Factory Squads</p>
         </div>
      </footer>

    </div>
  );
};

export default FCarbonLanding;
