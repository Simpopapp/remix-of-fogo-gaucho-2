import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect, type ReactNode } from "react";
import { ArrowUpRight, ArrowRight, Menu, X, MapPin, Phone, Instagram, MessageCircle, Utensils, Wine, CakeSlice, Sun, Moon, Check } from "lucide-react";
import { images, restaurant, whatsappUrl, mealDetails, type Meal } from "@/lib/restaurant";

const navigation = [
  { to: "/experiencia", label: "A experiência" },
  { to: "/cardapio", label: "Cardápio & valores" },
  { to: "/celebracoes", label: "Celebre aqui" },
  { to: "/visite", label: "Como chegar" },
] as const;

export function ContactLink({ children = "Reserve sua mesa", className = "button button-primary", message }: { children?: ReactNode; className?: string; message?: string }) {
  return <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className={className}>{children}<ArrowUpRight size={17} aria-hidden="true" /></a>;
}
export function RestaurantShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => { setReady(true); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-header wrap">
      <Link to="/" className="wordmark" aria-label="Fogão Gaúcho — início"><span>fogão <i>gaúcho</i><span className="wordmark-dot">.</span></span><small>RESTAURANTE & PIZZARIA · TAQUARAL</small></Link>
      <nav className="desktop-nav" aria-label="Navegação principal">{navigation.map((item) => <Link key={item.to} to={item.to} className={pathname === item.to ? "nav-active" : ""}>{item.label}</Link>)}</nav>
      <ContactLink className="button button-outline header-reserve">Reserve sua mesa</ContactLink>
      <button className="mobile-toggle" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>
    {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegação móvel">{navigation.map((item) => <Link key={item.to} to={item.to}>{item.label}<ArrowUpRight size={18} /></Link>)}<ContactLink /></nav>}
    <main id="conteudo" data-hydrated={ready ? "true" : "false"}>{children}</main>
    <footer className="site-footer">
      <div className="wrap footer-grid"><div><Link to="/" className="wordmark"><span>fogão <i>gaúcho</i>.</span><small>BOA COMIDA. BONS ENCONTROS.</small></Link><p>Tem sempre lugar para mais um<br />bom momento à mesa.</p></div><div><span className="eyebrow">ENCONTRE A GENTE</span><p>{restaurant.address}<br />{restaurant.neighborhood}</p><a href={restaurant.maps} target="_blank" rel="noopener noreferrer" className="text-link">Traçar minha rota <ArrowUpRight size={16} /></a></div><div><span className="eyebrow">VAMOS CONVERSAR</span><a href="tel:+551932911462" className="footer-phone">{restaurant.phone}</a><a href={restaurant.instagram} target="_blank" rel="noopener noreferrer" className="text-link"><Instagram size={16} /> @fogaogauchotaquaral</a></div></div>
      <div className="wrap footer-bottom"><span>© 2026 Fogão Gaúcho · Unidade Taquaral</span><span>Feito para reunir.</span></div>
      <p className="wrap source-note">Proposta de site para demonstração. Fotografias geradas por IA, meramente ilustrativas; não representam pratos ou instalações reais. Informações do levantamento público de dezembro de 2026, sujeitas à confirmação pela unidade.</p>
    </footer>
    <a className="whatsapp-float" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp"><MessageCircle size={23} /><span>Vamos conversar?</span></a>
  </>;
}
export function FoodCards() {
  const cards = [
    { image: images.buffet, title: "Um buffet de possibilidades.", tag: "ALMOÇO & JANTAR", text: "Da salada fresquinha aos pratos quentes. O prazer de escolher, repetir e descobrir.", number: "01" },
    { image: images.pizza, title: "A noite pede mais uma fatia.", tag: "RODÍZIO NO JANTAR", text: "Pizza à mesa, conversa sem pressa. Um bom motivo para estender o encontro.", number: "02" },
    { image: images.sobremesa, title: "O melhor fica para o final.", tag: "SOBREMESAS INCLUSAS", text: "Um toque doce para fechar a refeição e guardar mais uma boa lembrança.", number: "03" },
  ];
  return <div className="food-grid">{cards.map((card) => <Link to="/cardapio" className="food-card" key={card.number}><div className="food-image"><img src={card.image} alt={`Fotografia ilustrativa: ${card.number === "01" ? "buffet brasileiro com carnes, saladas, arroz e feijão" : card.number === "02" ? "pizza de queijo, tomate e manjericão" : "pudim com calda de caramelo"}`} width={1472} height={1104} loading="lazy" /><span className="card-arrow"><ArrowUpRight size={22} /></span></div><div className="card-label"><span>{card.tag}</span><span>{card.number}</span></div><h3>{card.title}</h3><p>{card.text}</p></Link>)}</div>;
}
export function MealSection() {
  const [meal, setMeal] = useState<Meal>("almoco");
  const details = mealDetails(meal);
  return <section className="meal-section" aria-labelledby="meal-heading"><div className="wrap meal-grid"><div><span className="eyebrow">SEM PRESSA. SEM COMPLICAÇÃO.</span><h2 id="meal-heading">Seu momento.<br /><i>Seu sabor.</i></h2><p>Escolha a hora de vir. A gente cuida<br className="desktop-break" /> de deixar a mesa cheia de possibilidades.</p><div className="meal-toggle" aria-label="Período da refeição"><button onClick={() => setMeal("almoco")} aria-pressed={meal === "almoco"}><Sun size={18} /> Almoço</button><button onClick={() => setMeal("jantar")} aria-pressed={meal === "jantar"}><Moon size={18} /> Jantar</button></div></div><div className="meal-detail" aria-live="polite"><div className="meal-title-row"><h3>{details.title}</h3><span className="small-pill">À VONTADE</span></div><p>{details.description}</p><div className="price-row"><span>Referência publicada<br />para dias úteis</span><div><small>R$</small><strong>{details.price}</strong><small>/ pessoa</small></div></div><div className="meal-benefits"><span><Check size={15} /> Bebidas inclusas*</span><span><Check size={15} /> Sobremesas inclusas*</span></div><div className="hours-line"><span>{details.hours}</span><ContactLink className="text-link">Consultar valor atual</ContactLink></div><p className="fine-print">*Oferta divulgada pela marca. Valores, inclusões e horários sujeitos à confirmação no Taquaral. Finais de semana e feriados: consulte a unidade. As publicações de dezembro de 2026 têm preços diferentes entre campanhas.</p></div></div></section>;
}
export function GatheringBanner() {
  return <section className="gathering wrap"><div className="gathering-art" aria-hidden="true"><span className="art-circle" /><Utensils size={74} strokeWidth={1} /><span className="art-spark">✳</span><span className="art-small">BONS ENCONTROS<br />COMEÇAM À MESA</span></div><div><span className="eyebrow">O MOTIVO É SEU. A MESA É NOSSA.</span><h2>Tem coisa boa<br />para <i>celebrar.</i></h2><p>Aniversário, confraternização ou só a vontade de reunir quem você gosta. A gente quer fazer parte.</p><Link to="/celebracoes" className="button button-primary">Planeje seu encontro <ArrowUpRight size={17} /></Link></div></section>;
}
export function VisitSection() {
  return <section className="visit-section wrap"><div><span className="eyebrow">NO TAQUARAL, PERTINHO DE VOCÊ.</span><h2>A gente se encontra<br /><i>por aqui.</i></h2></div><div><p className="visit-address"><MapPin size={23} /> <span>{restaurant.address}<small>{restaurant.neighborhood}</small></span></p><div className="visit-actions"><a href={restaurant.maps} target="_blank" rel="noopener noreferrer" className="button button-outline">Como chegar <ArrowUpRight size={17} /></a><a href="tel:+551932911462" className="text-link"><Phone size={16} /> {restaurant.phone}</a></div></div></section>;
}
export function PageIntro({ eyebrow, title, italic, description }: { eyebrow: string; title: string; italic: string; description: string }) {
  return <section className="page-intro wrap"><span className="eyebrow">{eyebrow}</span><h1>{title}<br /><i>{italic}</i></h1><p>{description}</p></section>;
}
export function IncludedStrip() {
  return <div className="included-strip wrap"><span><Utensils size={20} /> Buffet à vontade</span><span><Wine size={20} /> Bebidas inclusas*</span><span><CakeSlice size={20} /> Sobremesas inclusas*</span><Link to="/cardapio">Descubra os sabores <ArrowRight size={18} /></Link></div>;
}
