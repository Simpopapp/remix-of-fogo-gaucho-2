import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Star, ArrowDown, MapPin } from "lucide-react";
import { ContactLink, FoodCards, MealSection, GatheringBanner, VisitSection, IncludedStrip } from "@/components/restaurant";
import { images, pageHead, restaurant } from "@/lib/restaurant";
export const Route = createFileRoute("/")({ head: () => pageHead("Boa comida. Bons encontros.", "Buffet à vontade, jantar com pizzas e bons encontros no Fogão Gaúcho Taquaral, Campinas. Conheça a experiência e consulte sua reserva."), component: Index });
function Index() {
  return <>
    <section className="hero wrap">
      <div className="hero-copy"><div className="hero-location"><span className="status-dot" /><span>UM BOM ENCONTRO NO TAQUARAL, CAMPINAS</span></div><h1>Boa comida.<br />Bons encontros.<br /><i>À vontade.</i></h1><p>O sabor que acolhe. A mesa que reúne.<br />Do almoço em família ao jantar com os amigos,<br className="desktop-break" /> tem sempre um bom motivo para vir.</p><div className="hero-actions"><ContactLink /><Link to="/cardapio" className="text-link">Conheça nosso buffet <ArrowUpRight size={17} /></Link></div><div className="hero-review"><div className="review-stars" aria-label="5 estrelas ilustrando a avaliação">{[1,2,3,4,5].map((n) => <Star key={n} size={13} fill="currentColor" />)}</div><strong>4,8 no Google</strong><span>1.515 avaliações no levantamento*</span></div><a href="#sabores" className="scroll-hint"><span className="scroll-icon"><ArrowDown size={15} /></span> Fique à vontade. Descubra mais.</a></div>
      <div className="hero-visual"><img className="hero-photo" src={images.churrasco} alt="Fotografia ilustrativa de picanha grelhada com farofa e tomates assados" width={1152} height={1440} fetchPriority="high" /><div className="hero-stamp"><span>FEITO PARA</span><i>reunir</i><span>SABOREAR & REPETIR</span></div><div className="photo-caption"><span><MapPin size={14} /> TAQUARAL · CAMPINAS</span><span>O sabor de estar junto.</span></div></div>
    </section>
    <IncludedStrip />
    <section className="flavors wrap" id="sabores"><div className="section-heading"><div><span className="eyebrow">UMA MESA. MUITAS POSSIBILIDADES.</span><h2>Para todos os gostos.<br /><i>Para todos os encontros.</i></h2></div><p>Da primeira escolha à última colherada,<br />o prazer de comer bem e se sentir em casa.</p></div><FoodCards /><p className="fine-print">*Inclusões divulgadas pela marca, sujeitas à confirmação da unidade. Pratos e sabores variam a cada dia. Fotografias ilustrativas.</p></section>
    <MealSection />
    <section className="reputation wrap"><div className="reputation-number">4,8<span className="review-stars">★★★★★</span><small>NO GOOGLE MAPS</small></div><div><span className="eyebrow">QUEM VEM, TEM HISTÓRIA PARA CONTAR.</span><h2>O melhor ingrediente?<br /><i>Gente feliz à mesa.</i></h2><p>Variedade, atendimento e bons momentos aparecem no levantamento das avaliações públicas da unidade.</p><a href={restaurant.maps} target="_blank" rel="noopener noreferrer" className="text-link">Conheça a unidade no Google <ArrowUpRight size={17} /></a><p className="fine-print">*4,8/5 e 1.515 avaliações na consulta de dezembro de 2026. Não é uma nota atualizada em tempo real.</p></div></section>
    <GatheringBanner /><VisitSection />
  </>;
}
