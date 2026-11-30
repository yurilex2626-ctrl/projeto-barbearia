import { useState } from 'react';
import { ArrowUpRight, Menu, X, Scissors, Clock3, MapPin, Star, Instagram, ShieldCheck, Sparkles } from 'lucide-react';

const services = [
  { icon: Scissors, name: 'Corte clássico', detail: 'Tesoura ou máquina, acabamento na régua.', price: 'R$ 55' },
  { icon: Sparkles, name: 'Barba completa', detail: 'Toalha quente, navalha e cuidado pós-barba.', price: 'R$ 45' },
  { icon: Clock3, name: 'Combo corte + barba', detail: 'O ritual completo, sem pressa.', price: 'R$ 90' },
];
const faqs = [
  ['Preciso marcar horário?', 'Recomendamos agendar para garantir seu lugar. Se preferir, pode aparecer — atendemos por ordem de chegada quando há disponibilidade.'],
  ['Quanto tempo dura um atendimento?', 'Em média, 30 minutos para um corte e 45 minutos para barba. O combo leva cerca de uma hora.'],
  ['Quais formas de pagamento vocês aceitam?', 'Aceitamos Pix, cartões de débito e crédito, além de dinheiro.'],
];

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const booking = 'https://wa.me/5511999999999?text=Oi%2C%20quero%20agendar%20um%20hor%C3%A1rio';
  return <>
    <header className="header">
      <a className="brand" href="#inicio" aria-label="Navalha, início"><span className="brand-mark"><Scissors size={19} /></span> navalha<span className="brand-dot">.</span></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a><a href="#sobre" onClick={() => setMenuOpen(false)}>A barbearia</a><a href="#duvidas" onClick={() => setMenuOpen(false)}>Dúvidas</a>
        <a className="nav-cta" href={booking} target="_blank" rel="noreferrer">Agendar horário <ArrowUpRight size={16} /></a>
      </nav>
    </header>
    <main>
      <section className="hero" id="inicio">
        <div className="hero-copy"><p className="eyebrow"><span /> Um ritual de presença, desde 2018</p><h1>O mundo<br />lá fora.<br />Seu momento<br /><em>aqui.</em></h1><p className="hero-desc">A navalha afia o corte. O tempo desacelera. Você sai com a cabeça no lugar e um visual que fala por você.</p><a className="button button-lime" href={booking} target="_blank" rel="noreferrer">Reserve seu horário <ArrowUpRight size={17} /></a><div className="hero-note"><div className="avatar-stack"><i>R</i><i>M</i><i>J</i></div><span><b>4,9/5</b> entre quem já sentou na cadeira</span></div></div>
        <div className="hero-art" aria-label="Ilustração de uma navalha tradicional"><div className="sun-disc"></div><div className="art-caption">TRADIÇÃO, SEM PRESSA <span>—</span> DESDE 2018</div><svg className="razor" viewBox="0 0 460 460" role="img" aria-label="Navalha aberta desenhada em traços"><g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M93 315 311 97c13-13 33-13 46 0l6 6c13 13 13 33 0 46L145 367c-12 12-32 12-44 0l-8-8c-12-12-12-32 0-44Z" strokeWidth="8"/><path d="m126 340 205-205M105 323l21 21M311 97l46 46" strokeWidth="3"/><path d="M145 367 367 145l36 36c11 11 11 29 0 40L221 403c-11 11-29 11-40 0l-36-36Z" strokeWidth="8"/><path d="m177 335 190-190m-146 214 190-190" strokeWidth="3"/><circle cx="198" cy="335" r="8" strokeWidth="5"/></g></svg><div className="art-index">01 <span>/</span> 03</div></div>
        <div className="hero-bottom"><span>UM CLÁSSICO BEM FEITO NUNCA SAI DE MODA</span><a href="#servicos">Conheça a casa <span>↓</span></a></div>
      </section>
      <section className="services section-pad" id="servicos"><div className="section-heading"><div><p className="eyebrow">O que fazemos</p><h2>Na medida<br />de cada um.</h2></div><p className="section-intro">Técnica apurada, bons produtos e atenção aos detalhes. Escolha o seu ritual.</p></div><div className="service-list">{services.map(({ icon: Icon, name, detail, price }) => <article className="service-row" key={name}><span className="service-icon"><Icon size={22} /></span><div className="service-text"><h3>{name}</h3><p>{detail}</p></div><span className="service-price">{price}</span><a href={booking} target="_blank" rel="noreferrer" aria-label={`Agendar ${name}`}><ArrowUpRight size={20} /></a></article>)}</div><p className="service-footnote">Todos os serviços incluem consulta rápida de estilo e finalização.</p></section>
      <section className="story" id="sobre"><div className="story-art"><div className="story-stamp">DESDE<br /><b>2018</b></div><div className="stripe stripe-one"></div><div className="stripe stripe-two"></div><div className="story-quote">“O detalhe faz<br />o homem.”</div></div><div className="story-copy"><p className="eyebrow">A barbearia</p><h2>Tradição no gesto.<br /><em>Leveza no caminho.</em></h2><p>A Navalha nasceu da vontade de fazer bem feito, sem complicar. Um espaço de bairro para cuidar do visual, desacelerar um pouco e sair se sentindo você.</p><div className="proof-grid"><div><Star size={18} /><b>4,9 de 5</b><span>avaliação dos clientes</span></div><div><ShieldCheck size={18} /><b>Produtos escolhidos</b><span>cuidado em cada detalhe</span></div></div><a className="text-link" href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={17} /> Acompanhe no Instagram <ArrowUpRight size={15} /></a></div></section>
      <section className="visit section-pad"><div><p className="eyebrow">A cadeira está à sua espera</p><h2>O próximo bom corte<br />começa por aqui.</h2></div><a className="button button-lime" href={booking} target="_blank" rel="noreferrer">Agendar pelo WhatsApp <ArrowUpRight size={17} /></a></section>
      <section className="faq section-pad" id="duvidas"><div className="faq-title"><p className="eyebrow">Sem mistério</p><h2>Ficou com<br />alguma dúvida?</h2><p>Se não encontrar a resposta, chama a gente.</p><a className="text-link" href={booking} target="_blank" rel="noreferrer">Fale com a barbearia <ArrowUpRight size={15} /></a></div><div className="faq-list">{faqs.map(([question, answer], i) => <div className="faq-item" key={question}><button aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{question}</span><span className="faq-plus">{openFaq === i ? '−' : '+'}</span></button>{openFaq === i && <p>{answer}</p>}</div>)}</div></section>
    </main>
    <footer className="footer"><a className="brand" href="#inicio"><span className="brand-mark"><Scissors size={19} /></span> navalha<span className="brand-dot">.</span></a><p><MapPin size={15} /> Rua dos Pinheiros, 340 · São Paulo, SP</p><div className="footer-hours">Ter–Sex, 9h–20h <span>·</span> Sáb, 9h–18h</div><a className="footer-insta" href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={18} /></a><small>© 2024 Navalha Barbearia</small></footer>
  </>;
}
