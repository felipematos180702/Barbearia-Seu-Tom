/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const REVEAL_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const waLink = "https://wa.me/5575992952529";

  return (
    <div className="relative font-body">
      {/* WhatsApp Floating Button */}
      <a href={waLink} target="_blank" className="whatsapp-float hover:scale-110 transition-transform" aria-label="WhatsApp">
        <i className="fa-brands fa-whatsapp text-white text-2xl"></i>
      </a>

      {/* NAVBAR */}
      <header className={`nav-glass fixed top-0 left-0 right-0 z-50 transition-shadow ${scrolled ? 'shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : ''}`}>
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-14 h-14 rounded overflow-hidden flex-shrink-0 border border-gold-500/30">
              <img
                src="https://drive.google.com/thumbnail?id=1B2Lm7SyFuaiGnZ_mr8M6xsyiB8b07T-r&sz=w200"
                alt="Logo Barbearia Seu Tom"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class=\'w-full h-full flex items-center justify-center bg-graphite-800\'><i class=\'fa-solid fa-scissors text-gold-500 text-sm\'></i></div>';
                }}
              />
            </div>
            <div>
              <span className="font-display font-bold text-white text-lg max-sm:text-[16px] leading-none tracking-wide block">Barbearia</span>
              <span className="font-condensed font-semibold gold-text text-base max-sm:text-[14px] leading-none tracking-widest uppercase block">Seu Tom</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            <a href="#horarios" className="text-sm font-condensed font-semibold uppercase tracking-widest text-gray-300 hover:text-gold-400 transition-colors">Horários</a>
            <a href="#servicos" className="text-sm font-condensed font-semibold uppercase tracking-widest text-gray-300 hover:text-gold-400 transition-colors">Serviços</a>
            <a href="#produtos" className="text-sm font-condensed font-semibold uppercase tracking-widest text-gray-300 hover:text-gold-400 transition-colors">Produtos</a>
            <a href="#localizacao" className="text-sm font-condensed font-semibold uppercase tracking-widest text-gray-300 hover:text-gold-400 transition-colors">Localização</a>
            <a href={waLink} target="_blank" className="btn-gold px-5 py-2.5 rounded text-sm font-condensed uppercase tracking-widest">
              <i className="fa-brands fa-whatsapp mr-1.5"></i> Fale Conosco
            </a>
          </nav>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gold-400 text-xl focus:outline-none" aria-label="Menu">
            <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-gold-500/10 overflow-hidden"
            >
              <div className="flex flex-col px-5 py-4 gap-4">
                <a href="#horarios" onClick={() => setIsMenuOpen(false)} className="text-sm font-condensed uppercase tracking-widest text-gray-300 hover:text-gold-400">Horários</a>
                <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="text-sm font-condensed uppercase tracking-widest text-gray-300 hover:text-gold-400">Serviços</a>
                <a href="#produtos" onClick={() => setIsMenuOpen(false)} className="text-sm font-condensed uppercase tracking-widest text-gray-300 hover:text-gold-400">Produtos</a>
                <a href="#localizacao" onClick={() => setIsMenuOpen(false)} className="text-sm font-condensed uppercase tracking-widest text-gray-300 hover:text-gold-400">Localização</a>
                <a href={waLink} target="_blank" className="btn-gold px-5 py-3 rounded text-sm font-condensed uppercase tracking-widest text-center">
                  <i className="fa-brands fa-whatsapp mr-1.5"></i> Fale Conosco
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section className="hero-bg flex items-center justify-center text-center relative overflow-hidden">
        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-500/20 to-transparent hidden lg:block"></div>
        <div className="absolute right-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-500/20 to-transparent hidden lg:block"></div>

        <div className="max-w-4xl mx-auto px-6 py-40 relative z-10">
          <p className="ornament mb-6">✦ ✦ ✦</p>
          <motion.p 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={REVEAL_VARIANTS} 
            className="font-condensed uppercase tracking-[0.35em] text-gold-400 text-sm mb-5 max-sm:mt-[-99px] max-sm:mb-[20px] max-sm:text-[12px] max-sm:pt-[-4px]"
          >
            Tradição & Estilo em cada detalhe
          </motion.p>
          <motion.h1 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={{...REVEAL_VARIANTS, visible: {...REVEAL_VARIANTS.visible, transition: { delay: 0.1 }}}} 
            className="font-display font-black text-4xl sm:text-5xl md:text-7xl text-white leading-tight mb-6 max-sm:mt-[10px] max-sm:mb-[22px] max-sm:text-[33px]"
          >
            O visual que você<br/>
            <span className="gold-text">merece,</span> no estilo<br/>
            que você procura.
          </motion.h1>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{...REVEAL_VARIANTS, visible: {...REVEAL_VARIANTS.visible, transition: { delay: 0.2 }}}} className="text-gray-300 text-lg md:text-xl max-w-xl mx-auto mb-6 font-light leading-relaxed max-sm:text-[16px]">
            Uma experiência premium de barbearia — onde tradição, cuidado e estilo se encontram. Venha sentir a diferença.
          </motion.p>
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={{...REVEAL_VARIANTS, visible: {...REVEAL_VARIANTS.visible, transition: { delay: 0.25 }}}} 
            className="mb-10"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/5 text-gold-400 font-condensed uppercase tracking-[0.2em] text-[10px] sm:text-xs max-sm:text-[12px]">
              ✦ Atendimento por ordem de chegada ✦
            </span>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{...REVEAL_VARIANTS, visible: {...REVEAL_VARIANTS.visible, transition: { delay: 0.3 }}}} className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center">
            <a href={waLink} target="_blank" className="btn-gold px-6 sm:px-8 py-3.5 sm:py-4 rounded text-sm sm:text-base font-condensed uppercase tracking-widest inline-flex items-center justify-center gap-2">
              <i className="fa-brands fa-whatsapp text-base sm:text-lg"></i> Fale conosco pelo WhatsApp
            </a>
            <a href="https://www.instagram.com/barbeariaseutom" target="_blank" rel="noopener noreferrer" className="btn-outline-gold px-6 sm:px-8 py-3.5 sm:py-4 rounded text-sm sm:text-base font-condensed uppercase tracking-widest inline-flex items-center justify-center gap-2">
              Instagram <i className="fa-brands fa-instagram text-xs sm:text-sm text-gold-500"></i>
            </a>
            <a href="#servicos" className="btn-outline-gold px-6 sm:px-8 py-3.5 sm:py-4 rounded text-sm sm:text-base font-condensed uppercase tracking-widest inline-flex items-center justify-center gap-2">
              Ver Serviços <i className="fa-solid fa-arrow-down text-xs sm:text-sm"></i>
            </a>
            <a href="#localizacao" className="btn-outline-gold px-6 sm:px-8 py-3.5 sm:py-4 rounded text-sm sm:text-base font-condensed uppercase tracking-widest inline-flex items-center justify-center gap-2">
              Ver Localização <i className="fa-solid fa-location-dot text-xs sm:text-sm"></i>
            </a>
            <a href="#avaliacoes" className="btn-outline-gold px-6 sm:px-8 py-3.5 sm:py-4 rounded text-sm sm:text-base font-condensed uppercase tracking-widest inline-flex items-center justify-center gap-2">
              Avalie-nos no Google <i className="fa-brands fa-google text-xs sm:text-sm text-gold-500"></i>
            </a>
          </motion.div>

          <div className="absolute bottom-10 left-1/2 -track-x-1/2 max-sm:-translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-gold-500/40 text-xs font-condensed uppercase tracking-widest">Role</span>
            <i className="fa-solid fa-chevron-down text-gold-500/40 text-xs"></i>
          </div>
        </div>
      </section>

      {/* STRIP */}
      <div className="bg-gold-500 py-3 overflow-hidden">
        <div className="flex gap-12 animate-scroll whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="font-condensed uppercase tracking-widest text-graphite-900 font-bold text-sm flex gap-12">
              <span>✦ Corte Perfeito</span>
              <span>✦ Barba Impecável</span>
              <span>✦ Estilo Exclusivo</span>
              <span>✦ Atendimento Premium</span>
            </span>
          ))}
        </div>
      </div>

      {/* HORÁRIOS */}
      <section id="horarios" className="py-24 px-5 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS} className="text-center mb-14">
            <p className="font-condensed uppercase tracking-[0.35em] text-gold-500 text-xs mb-3">Quando nos encontrar</p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-bold mb-4">Horários de <span className="gold-text">Atendimento</span></h2>
            <p className="text-gold-400 font-condensed uppercase tracking-widest text-sm mb-4">✦ Atendimento exclusivamente por ordem de chegada ✦</p>
            <div className="gold-line mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-2 gap-2 sm:gap-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS} className="card-dark rounded-xl p-3 sm:p-8 flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-6">
              <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full price-badge flex items-center justify-center flex-shrink-0">
                <i className="fa-solid fa-briefcase text-gold-400 text-base sm:text-2xl"></i>
              </div>
              <div>
                <p className="font-condensed uppercase tracking-widest text-gold-500 text-[10px] sm:text-xs mb-0.5 sm:mb-1">Dias Úteis</p>
                <h3 className="font-display text-sm sm:text-2xl text-white font-semibold mb-0.5 sm:mb-1">
                  <span className="sm:hidden">Seg a Sex</span>
                  <span className="hidden sm:inline">Segunda a Sexta</span>
                </h3>
                <p className="text-gray-300 text-[13px] sm:text-lg font-light">
                  <span className="text-white font-medium">9h</span> 
                  <span className="sm:hidden"> — </span>
                  <span className="hidden sm:inline"> às </span>
                  <span className="text-white font-medium">19h</span>
                </p>
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{...REVEAL_VARIANTS, visible: {...REVEAL_VARIANTS.visible, transition: { delay: 0.1 }}}} className="card-dark rounded-xl p-3 sm:p-8 flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-6">
              <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full price-badge flex items-center justify-center flex-shrink-0">
                <i className="fa-solid fa-sun text-gold-400 text-base sm:text-2xl"></i>
              </div>
              <div>
                <p className="font-condensed uppercase tracking-widest text-gold-500 text-[10px] sm:text-xs mb-0.5 sm:mb-1">Fim de Semana</p>
                <h3 className="font-display text-sm sm:text-2xl text-white font-semibold mb-0.5 sm:mb-1">Sábado</h3>
                <p className="text-gray-300 text-[13px] sm:text-lg font-light">
                  <span className="text-white font-medium">9h</span> 
                  <span className="sm:hidden"> — </span>
                  <span className="hidden sm:inline"> às </span>
                  <span className="text-white font-medium">17h</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* SERVIÇOS */}
      <section id="servicos" className="py-24 px-5 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS} className="text-center mb-14">
            <p className="font-condensed uppercase tracking-[0.35em] text-gold-500 text-xs mb-3">Nosso trabalho</p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-bold mb-4">Serviços & <span className="gold-text">Preços</span></h2>
            <p className="text-gold-400 font-condensed uppercase tracking-widest text-sm mb-4">Atendimento exclusivo por ordem de chegada</p>
            <div className="gold-line mx-auto mb-4"></div>
            <p className="text-gray-400 max-w-md mx-auto font-light">Qualidade sem surpresas. Preços justos para um serviço que supera expectativas.</p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
            {[
              { icon: 'fa-chair', desktopIcon: 'fa-scissors', name: 'Corte na Máquina', desc: 'Corte na máquina com acabamento perfeito', price: '29,99' },
              { icon: 'fa-user-tie', name: 'Barba', desc: 'Modelagem e acabamento com navalha', price: '19,99' },
              { icon: 'fa-cut', name: 'Corte na Tesoura', desc: 'Corte artesanal com tesoura profissional', price: '29,99' },
              { icon: 'fa-child', name: 'Corte Infantil', desc: 'Cuidado e paciência para os pequenos', price: '34,99' },
              { icon: 'fa-eye', name: 'Sobrancelha', desc: 'Desenho e limpeza', price: '9,99' },
              { icon: 'fa-id-badge', name: 'Acabamento/perfil', desc: 'Ajuste fino nos contornos e pezinho', price: '9,99' },
              { icon: 'fa-star', name: 'Combo', desc: 'Cabelo + Barba + Sobrancelha: Visual completo', price: '49,99', popular: true },
            ].map((s, i) => (
              <motion.div 
                key={s.name} 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={{...REVEAL_VARIANTS, visible: {...REVEAL_VARIANTS.visible, transition: { delay: i * 0.08 }}}}
                className={`${s.popular ? 'border-gold-500/35 bg-gradient-to-br from-gold-500/10 to-graphite-900/90 max-sm:col-span-2' : 'card-dark'} rounded-xl overflow-hidden relative border`}
              >
                {s.popular && (
                  <>
                    <div className="h-1 bg-gradient-to-r from-gold-400 to-gold-300"></div>
                    <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
                      <span className="bg-gold-500 text-graphite-900 text-[8px] sm:text-[10px] font-bold font-condensed uppercase tracking-widest px-1.5 py-0.5 rounded">Popular</span>
                    </div>
                  </>
                )}
                {!s.popular && <div className="h-1 bg-gradient-to-r from-gold-600 to-gold-400"></div>}
                
                <div className="p-4 sm:p-8 text-center flex flex-col h-full">
                  <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full ${s.popular ? 'bg-gold-500/20 border border-gold-500/40' : 'price-badge'} flex items-center justify-center mx-auto mb-3 sm:mb-5 flex-shrink-0`}>
                    <i className={`fa-solid ${s.name === 'Corte na Máquina' ? 'fa-chair sm:hidden' : s.icon} text-gold-400 text-base sm:text-xl`}></i>
                    {s.name === 'Corte na Máquina' && <i className="fa-solid fa-scissors text-gold-400 text-base sm:text-xl hidden sm:inline-block"></i>}
                  </div>
                  <h3 className={`font-display text-white font-semibold mb-1 sm:mb-2 text-center mx-auto ${s.name === 'Acabamento/perfil' ? 'text-[13px] sm:text-xl px-1' : 'text-base sm:text-xl'}`}>
                    {s.name === 'Acabamento/perfil' ? (
                      <>
                        <span className="sm:hidden">Acabamento / Perfil</span>
                        <span className="hidden sm:inline">Acabamento/perfil</span>
                      </>
                    ) : s.name}
                  </h3>
                  <p className="text-gray-400 text-[11px] sm:text-sm font-light mb-4 sm:mb-6 line-clamp-2 sm:line-clamp-none flex-grow">{s.desc}</p>
                  <div className="pt-3 sm:pt-5 border-t border-white/5 mt-auto">
                    <span className="text-[9px] sm:text-xs text-gray-500 font-condensed uppercase tracking-widest">a partir de</span>
                    <p className="font-display text-xl sm:text-4xl gold-text font-bold mt-0.5 sm:mt-1">R$ {s.price}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS} className="text-center mt-10">
            <a href={waLink} target="_blank" className="btn-gold px-8 py-4 rounded inline-flex items-center gap-2 font-condensed uppercase tracking-widest text-sm">
              <i className="fa-brands fa-whatsapp"></i> Fale conosco
            </a>
          </motion.div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* PRODUTOS */}
      <section id="produtos" className="py-24 px-5 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS} className="text-center mb-14">
            <p className="font-condensed uppercase tracking-[0.35em] text-gold-500 text-xs mb-3">Loja Premium</p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-bold mb-4">Nossos <span className="gold-text">Produtos</span></h2>
            <div className="gold-line mx-auto mb-4"></div>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[
              { img: 'https://drive.google.com/thumbnail?id=1q_lNkkch4jg3yJEBcGNB6zC9d3ULpnYZ&sz=w600', cat: 'Fixação', name: 'Creme modelador Pistache', mobileName: 'Creme Pistache', desc: 'Fixação forte com efeito matte para o dia a dia', price: '25' },
              { img: 'https://drive.google.com/thumbnail?id=1t99U31wndn-Cz--Mq9UabbAUsf-hp8BI&sz=w600', cat: 'Fixação', name: 'Pasta acetinado', desc: 'Elasticidade e textura para penteados modernos', price: '25' },
              { img: 'https://drive.google.com/thumbnail?id=1kn0Tw2OMRv6lGqwBSIvLgLl9fJliher4&sz=w600', cat: 'Fixação', name: 'Pasta Coffe', desc: 'Brilho clássico e fixação duradoura', price: '25' },
              { img: 'https://drive.google.com/thumbnail?id=1zdbo7d9_Med26YSNIHp0xmETeQC5Sr9A&sz=w600', cat: 'Fixação', name: 'Pasta premium', desc: 'Disfarce de fios brancos com fixação premium', price: '25' },
              { img: 'https://drive.google.com/thumbnail?id=1rYIFMKg1CZKXPi11sQAywOlU2Ee5Tq8V&sz=w600', cat: 'Fixação', name: 'Creme modelador efeito teia', mobileName: 'Creme efeito teia', desc: 'Flexibilidade e controle com toque natural', price: '25' },
              { img: 'https://drive.google.com/thumbnail?id=1VGyKxqNawmU1FZ_hhzA4itPwgxB17s_6&sz=w600', cat: 'Barba', name: 'Óleo para Barba', desc: 'Hidrata, amacia e dá brilho natural à barba', price: '30' },
              { img: 'https://drive.google.com/thumbnail?id=1NC80gh6SkNTuyOwYhkJ7QzJGTOsDlOgt&sz=w600', cat: 'Tratamento', name: 'Balm para Barba', desc: 'Condicionamento profundo e modelagem leve', price: '30' },
            ].map((p, i) => (
              <motion.div 
                key={p.name} 
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true }} 
                variants={{...REVEAL_VARIANTS, visible: {...REVEAL_VARIANTS.visible, transition: { delay: i * 0.08 }}}}
                className="card-dark rounded-xl overflow-hidden flex flex-col h-full"
              >
                <div className="product-img h-32 sm:h-48 relative flex-shrink-0">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite-900 via-transparent to-transparent"></div>
                </div>
                <div className="p-3 sm:p-5 flex flex-col flex-grow">
                  <p className={`font-condensed uppercase tracking-widest text-gold-500 text-[8px] sm:text-[10px] mb-0.5 sm:mb-1 ${p.mobileName ? 'max-sm:ml-[-2px] max-sm:pl-[5px]' : ''}`}>{p.cat}</p>
                  <h3 className={`font-display text-white font-semibold mb-1 line-clamp-1 sm:line-clamp-none ${p.mobileName ? 'text-[12px] sm:text-lg max-sm:mb-1 max-sm:leading-[13px] max-sm:pb-[10px]' : 'text-sm sm:text-lg'}`}>
                    <span className="hidden sm:inline">{(p as any).name}</span>
                    <span className="sm:hidden">{(p as any).mobileName || (p as any).name}</span>
                  </h3>
                  <p className="text-gray-500 text-[10px] sm:text-xs font-light mb-3 sm:mb-4 flex-grow line-clamp-2 sm:line-clamp-none">{p.desc}</p>
                  <div className="mt-auto">
                    <p className="font-display text-lg sm:text-2xl gold-text font-bold">R$ {p.price}</p>
                    <a href={`${waLink}?text=Olá! Tenho interesse no ${p.name}.`} target="_blank" className="btn-outline-gold mt-3 sm:mt-4 px-2 sm:px-4 py-1.5 sm:py-2 rounded text-[9px] sm:text-xs font-condensed uppercase tracking-widest w-full text-center block transition-all hover:bg-gold-500/10">
                      <i className="fa-brands fa-whatsapp mr-1 text-xs sm:text-sm"></i> Pedir
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }} 
              variants={{...REVEAL_VARIANTS, visible: {...REVEAL_VARIANTS.visible, transition: { delay: 0.5 }}}}
              className="rounded-xl overflow-hidden flex flex-col items-center justify-center p-4 sm:p-8 text-center bg-gradient-to-br from-gold-500/10 to-graphite-950/50 border border-dashed border-gold-500/30 h-full"
            >
              <i className="fa-solid fa-store text-gold-500/40 text-3xl sm:text-5xl mb-3 sm:mb-5"></i>
              <p className="text-gray-300 font-light text-[10px] sm:text-sm leading-relaxed mb-4 sm:mb-6">Visite-nos e encontre todos os produtos disponíveis.</p>
              <a href={waLink} target="_blank" className="btn-gold px-3 sm:px-5 py-2 sm:py-3 rounded text-[9px] sm:text-xs font-condensed uppercase tracking-widest inline-flex items-center gap-2">
                <i className="fa-brands fa-whatsapp"></i> WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* GALERIA */}
      <section id="galeria" className="py-24 px-5 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS} className="text-center mb-14">
            <p className="font-condensed uppercase tracking-[0.35em] text-gold-500 text-xs mb-3">Nosso trabalho fala</p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-bold mb-4">Nossa <span className="gold-text">Galeria</span></h2>
            <div className="gold-line mx-auto"></div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS} className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
            {[
              { img: 'https://drive.google.com/thumbnail?id=1W_lcA-jpU2M9i7AQjqQ4k73cIaB-LZvM&sz=w1000', label: 'Corte Moderno' },
              { img: 'https://drive.google.com/thumbnail?id=1WA7L9GPKz0I7YIihMQBRvF2UuFSoEMcn&sz=w1000', label: 'Barba & Estilo' },
              { img: 'https://drive.google.com/thumbnail?id=1up3mq0cWHGsjGxKtO_TcqvpDRB2q-s86&sz=w1000', label: 'Corte Especial' },
              { img: 'https://drive.google.com/thumbnail?id=1wO1zsrzqnhjKUYq_GX2SMUQf_kLOglp2&sz=w1000', label: 'Tradição' },
              { img: 'https://drive.google.com/thumbnail?id=1xIAGDfBkfd9MqEEDDhOMRwO3ZjHj6Vd8&sz=w1000', label: 'Tesoura & Arte' },
              { img: 'https://drive.google.com/thumbnail?id=1jaJRmK2kB_UQjKHEdOR4oLIZJV2u3cRv&sz=w1000', label: 'Ambiente' },
              { img: 'https://drive.google.com/thumbnail?id=102JBd18wvj3MzbrahnqbnEXXZUHdYunc&sz=w1000', label: 'Cuidado Facial' },
              { img: 'https://drive.google.com/thumbnail?id=1VD5jjT6wX-v02Ga7rrCQE4tp_fI9d6g0&sz=w1000', label: 'Estilo Seu Tom' },
            ].map((img, i) => (
              <div 
                key={i} 
                className="rounded-xl overflow-hidden relative group aspect-square cursor-pointer"
                onClick={() => setSelectedImg(img.img)}
              >
                <img src={img.img} alt={img.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white font-condensed text-xs sm:text-sm uppercase tracking-widest">{img.label}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* LOCALIZAÇÃO */}
      <section id="localizacao" className="py-24 px-5 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS} className="text-center mb-14">
            <p className="font-condensed uppercase tracking-[0.35em] text-gold-500 text-xs mb-3">Como nos encontrar</p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-bold mb-4">Localização & <span className="gold-text">Contato</span></h2>
            <div className="gold-line mx-auto"></div>
          </motion.div>

          <div className="max-w-xl mx-auto space-y-5">
            {[
              { 
                icon: 'fa-location-dot', 
                cat: 'Endereço', 
                line1: 'Rua Visconde de Cairú, 252', 
                line2: 'Ponto Central — Feira de Santana, BA (Rua atrás do Banco do Brasil da Av. Getúlio Vargas)', 
                links: [
                  { label: 'Waze', url: 'https://www.waze.com/en/live-map/directions/br/ba/barbearia-seu-tom?place=ChIJJz2HxYQ3FAcRaWTkhpO6C3E', icon: 'fa-waze' },
                  { label: 'Google Maps', url: 'https://maps.app.goo.gl/yYdZQACj8G1JnNGi6', icon: 'fa-location-arrow' }
                ] 
              },
              { icon: 'fa-whatsapp', cat: 'WhatsApp', line1: '+55 75 9 9295-2529', link: waLink },
            ].map(info => (
              <motion.div key={info.cat} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS} className="card-dark rounded-xl p-5 sm:p-6 flex items-start gap-4 sm:gap-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full price-badge flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i className={`fa-solid ${info.icon} text-gold-400 text-base sm:text-lg`}></i>
                </div>
                <div>
                  <p className="font-condensed uppercase tracking-widest text-gold-500 text-[10px] sm:text-xs mb-1">{info.cat}</p>
                  <p className="text-white font-medium text-base sm:text-lg">{info.line1}</p>
                  {info.line2 && <p className="text-gray-400 font-light text-xs sm:text-sm mb-3 leading-relaxed">{info.line2}</p>}
                  
                  {info.links ? (
                    <div className="flex flex-wrap gap-3">
                      {info.links.map(l => (
                        <a key={l.label} href={l.url} target="_blank" className="text-gold-500 text-xs font-condensed uppercase tracking-widest hover:text-gold-300 inline-flex items-center gap-1.5 border border-gold-500/20 px-3 py-1.5 rounded bg-gold-500/5 transition-all">
                          {l.label} <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <a href={info.link} target="_blank" className="text-gold-500 text-xs font-condensed uppercase tracking-widest hover:text-gold-300 mt-2 inline-flex items-center gap-1">
                      Abrir link <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                    </a>
                  )}
                </div>
              </motion.div>
            ))}

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS} className="card-dark rounded-xl p-5 sm:p-6 flex items-start gap-4 sm:gap-5">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full price-badge flex items-center justify-center flex-shrink-0"><i className="fa-regular fa-clock text-gold-400 text-base sm:text-lg"></i></div>
              <div className="w-full">
                <p className="font-condensed uppercase tracking-widest text-gold-500 text-[10px] sm:text-xs mb-2">Horários</p>
                <div className="space-y-1 text-xs sm:text-sm">
                  <div className="flex justify-between"><span className="text-gray-300 font-light">Seg — Sex</span><span className="text-white font-medium">9h — 19h</span></div>
                  <div className="flex justify-between"><span className="text-gray-300 font-light">Sábado</span><span className="text-white font-medium">9h — 17h</span></div>
                  <div className="flex justify-between"><span className="text-gray-300 font-light">Domingo</span><span className="text-gray-500 italic">Fechado</span></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AVALIAÇÕES GOOGLE */}
      <section id="avaliacoes" className="py-24 px-5 relative z-10 bg-graphite-950/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS}>
            <p className="font-condensed uppercase tracking-[0.35em] text-gold-500 text-xs mb-3">Sua opinião importa</p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-bold mb-6">Avalie nossa <span className="gold-text">Barbearia</span></h2>
            
            <div className="flex justify-center gap-1.5 mb-8">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="fa-solid fa-star text-gold-500 text-2xl sm:text-3xl drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]"></i>
              ))}
            </div>
            
            <p className="text-gray-300 text-lg sm:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed">
              Trabalhamos com dedicação para oferecer a melhor experiência. Se você gostou do nosso serviço, deixe sua nota e comentário no Google!
            </p>

            <a 
              href="https://g.page/r/CWlk5IaTugtxEBM/review" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-white text-graphite-900 px-8 sm:px-12 py-4 sm:py-5 rounded-full font-display font-bold text-base sm:text-lg hover:bg-gold-500 hover:text-white transition-all transform hover:-translate-y-1 shadow-[0_10px_20px_-10px_rgba(255,255,255,0.2)]"
            >
              <i className="fa-brands fa-google text-2xl text-[#4285F4] group-hover:text-white"></i>
              <span>Avaliar no Google</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-20 px-5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent border-y border-gold-500/15"></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={REVEAL_VARIANTS}>
            <p className="ornament mb-3 sm:mb-4 text-sm sm:text-base">✦ ✦ ✦</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white font-bold mb-4 sm:mb-5">Pronto para o visual <span className="gold-text">perfeito?</span></h2>
            <p className="text-gray-400 font-light text-base sm:text-lg mb-6 sm:mb-8">Fale conosco pelo WhatsApp e venha nos visitar.</p>
            <a href={waLink} target="_blank" className="btn-gold px-8 sm:px-10 py-4 sm:py-5 rounded text-sm sm:text-base font-condensed uppercase tracking-widest inline-flex items-center gap-3">
              <i className="fa-brands fa-whatsapp text-lg sm:text-xl"></i> Fale conosco
            </a>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-gold-500/10 bg-graphite-950/60 py-14 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 mb-10 text-sm">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-display font-bold text-white text-base block">Barbearia</span>
                <span className="font-condensed gold-text font-semibold text-sm tracking-widest uppercase mb-[-4px]">Seu Tom</span>
              </div>
              <p className="text-gray-500 font-light leading-relaxed max-w-xs">Tradição, estilo e qualidade em cada visita. Onde o homem moderno cuida da sua imagem.</p>
            </div>
            <div>
              <p className="font-condensed uppercase tracking-widest text-gold-500 text-xs mb-4">Navegação</p>
              <div className="space-y-2 text-gray-400 font-light">
                <a href="#horarios" className="block hover:text-gold-400 transition-colors">Horários</a>
                <a href="#servicos" className="block hover:text-gold-400 transition-colors">Serviços</a>
              </div>
            </div>
            <div>
              <p className="font-condensed uppercase tracking-widest text-gold-500 text-xs mb-4">Redes</p>
              <div className="flex gap-3">
                {[
                  { icon: 'fa-instagram', link: 'https://www.instagram.com/barbeariaseutom' },
                  { icon: 'fa-whatsapp', link: waLink },
                ].map((s, i) => (
                  <a key={i} href={s.link} target="_blank" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:text-gold-400 hover:border-gold-500/40 transition-all">
                    <i className={`fa-brands ${s.icon}`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <hr className="hr-deco mb-6"/>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] text-gray-600 font-light uppercase tracking-widest">
            <p>© 2025 Barbearia Seu Tom.</p>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-5 sm:p-10"
            onClick={() => setSelectedImg(null)}
          >
            <button 
              className="absolute top-5 right-5 text-white text-3xl z-[110] hover:text-gold-400 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImg(null);
              }}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImg} 
                alt="Galeria ampliada" 
                className="max-w-full max-h-full object-contain rounded shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
