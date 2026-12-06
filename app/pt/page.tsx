"use client";

import { useMemo, useState, type SVGProps } from "react";
import { SITE_URLS } from "@/lib/site-config";
import { CapabilityIcon, type CapabilityIconName } from "../capability-icon";

const WHATSAPP_NUMBER = "258869680120";

function getStructuredData() { return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": SITE_URLS.organizationId,
      "@type": "Organization",
      name: "Leolindo Production, Events & Services",
      alternateName: "Leolindo Serviços",
      url: SITE_URLS.home,
      logo: SITE_URLS.logo,
      sameAs: ["https://www.instagram.com/leolindo_servicos"],
    },
    {
      "@id": SITE_URLS.websiteId,
      "@type": "WebSite",
      name: "Leolindo Services",
      url: SITE_URLS.home,
      inLanguage: ["en", "pt-MZ"],
      publisher: { "@id": SITE_URLS.organizationId },
    },
    {
      "@id": SITE_URLS.localBusinessId,
      "@type": "LocalBusiness",
      name: "Leolindo Produção, Eventos & Serviços",
      alternateName: "Leolindo Services",
      description: "Concierge local para eventos, retiros corporativos, momentos especiais, passeios, actividades e apoio à estadia em Bilene, Moçambique.",
      image: SITE_URLS.socialImage,
      logo: SITE_URLS.logo,
      url: SITE_URLS.home,
      telephone: "+258869680120",
      address: { "@type": "PostalAddress", addressLocality: "Bilene", addressCountry: "MZ" },
      areaServed: { "@type": "Place", name: "Bilene, Moçambique" },
      parentOrganization: { "@id": SITE_URLS.organizationId },
      sameAs: ["https://www.instagram.com/leolindo_servicos"],
      knowsLanguage: ["pt-MZ", "en"],
      hasOfferCatalog: { "@id": SITE_URLS.serviceCatalogId },
    },
    {
      "@id": SITE_URLS.serviceCatalogId,
      "@type": "OfferCatalog",
      name: "Serviços de concierge em Bilene",
      itemListElement: ["Planeamento de eventos", "Retiros corporativos", "Momentos especiais", "Passeios de barco", "Apoio à estadia", "Decoração personalizada", "Som e iluminação", "Coordenação local", "Seleção de doces e salgados"].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, areaServed: "Bilene", provider: { "@id": SITE_URLS.localBusinessId } } })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URLS.portuguese}#faq`,
      inLanguage: "pt-MZ",
      mainEntity: faqItems.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
  ],
}; }

function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    message: <><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-4.1-1.2L3 20l1.4-4.6A8.5 8.5 0 1 1 21 11.5Z" /><path d="M8.6 9.2c.7 2.7 2.2 4.2 4.9 5" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

const serviceStories = [
  {
    eyebrow: "Empresas & equipas",
    title: "Retiros que aproximam pessoas.",
    text: "Do encontro de liderança ao convívio de equipa, coordenamos a estadia, o ambiente, a programação e o apoio local para que o grupo se concentre no que importa.",
    image: "/assets/leolindo-corporate-retreat.webp",
    alt: "Equipa reunida num retiro corporativo à beira da lagoa em Bilene",
    bullets: ["Planeamento do evento", "Som, luz e estrutura", "Programação de actividades", "Coordenação da estadia"],
    prompt: "Olá, Leolindo! Gostaria de organizar um evento corporativo ou retiro de equipa em Bilene. Podem ajudar-me a preparar uma proposta?",
  },
  {
    eyebrow: "Família, amigos & casais",
    title: "Momentos que merecem mais intenção.",
    text: "Um jantar especial, um pedido de casamento, um aniversário ou simplesmente dias bem passados juntos — damos forma ao momento e tratamos dos detalhes.",
    image: "/assets/valentines-dinner-evening.webp",
    alt: "Jantar especial preparado ao pôr do sol em Bilene",
    bullets: ["Decoração personalizada", "Jantares e ambientes intimistas", "Celebrações na praia", "Coordenação de parceiros"],
    prompt: "Olá, Leolindo! Quero organizar um momento especial para família, amigos ou casal em Bilene. Podem ajudar-me a explorar as opções?",
  },
  {
    eyebrow: "Passeios & estadias",
    title: "Bilene, vivido à vossa maneira.",
    text: "Já têm alojamento ou ainda estão a decidir? Organizamos dias completos, passeios e experiências locais para grupos, famílias, amigos e casais.",
    image: "/assets/leolindo-boat-experience.webp",
    alt: "Família e amigos num passeio de barco na lagoa de Bilene",
    bullets: ["Passeios de barco", "Apoio na estadia", "Actividades personalizadas", "Acompanhamento local"],
    prompt: "Olá, Leolindo! Estou a planear uma ida a Bilene e gostaria de ajuda com passeios, actividades ou estadia.",
  },
];

const capabilities: Array<{ icon: CapabilityIconName; label: string }> = [
  { icon: "decor", label: "Decoração personalizada" },
  { icon: "sound", label: "Som e estrutura" },
  { icon: "lighting", label: "Iluminação profissional" },
  { icon: "boat", label: "Passeios de barco" },
  { icon: "stay", label: "Apoio na estadia" },
  { icon: "partners", label: "Coordenação de parceiros" },
  { icon: "tableware", label: "Louça para buffet" },
  { icon: "treats", label: "Seleção de Doces & Salgados" },
];

const inspirations = [
  { duration: "1 dia", title: "Uma celebração com significado", text: "Recepção, ambiente personalizado, refeição especial e um passeio ou actividade escolhida para o grupo." },
  { duration: "2 dias", title: "Tempo de qualidade em grupo", text: "Chegada bem coordenada, experiências na lagoa, jantar preparado e um segundo dia sem pressa." },
  { duration: "3 dias", title: "Retiro com espaço para conectar", text: "Estadia, sessões de equipa, actividades, momentos sociais e apoio local do princípio ao fim." },
];

const faqItems = [
  ["Preciso de já ter alojamento?", "Não. Podemos trabalhar com o alojamento que já escolheu ou ajudar a coordenar a estadia como parte da experiência."],
  ["Posso contratar apenas um serviço?", "Sim. Podemos apoiar num momento específico ou coordenar a experiência completa, dependendo do que precisa."],
  ["Como funciona o preço?", "Cada proposta é preparada à medida do grupo, duração, serviços e disponibilidade dos parceiros. Primeiro percebemos a ideia; depois apresentamos as opções."],
  ["Com quanto tempo devo contactar?", "Quanto mais cedo, melhor — sobretudo para grupos e datas concorridas. Para pedidos próximos, contacte-nos e confirmamos rapidamente o que ainda é possível."],
  ["Trabalham com grupos corporativos?", "Sim. Planeamos retiros, encontros e momentos de equipa, com apoio de estadia, estrutura, programação e coordenação local."],
];

const optionLabels = {
  occasion: { familia: "Família ou amigos", casal: "Casal / momento especial", empresa: "Empresa / equipa", outro: "Ainda a definir" },
  days: { "1": "1 dia", "2": "2 dias", "3+": "3 dias ou mais" },
  group: { "2-5": "2–5 pessoas", "6-12": "6–12 pessoas", "13+": "13 ou mais" },
  stay: { sim: "Já temos", nao: "Ainda não", ajuda: "Precisamos de apoio" },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [occasion, setOccasion] = useState<keyof typeof optionLabels.occasion>("familia");
  const [days, setDays] = useState<keyof typeof optionLabels.days>("2");
  const [group, setGroup] = useState<keyof typeof optionLabels.group>("6-12");
  const [stay, setStay] = useState<keyof typeof optionLabels.stay>("sim");
  const [needs, setNeeds] = useState<string[]>(["Actividades e passeios"]);

  const message = useMemo(() => [
    "Olá, Leolindo! Estou a planear uma experiência em Bilene.",
    "",
    `Ocasião: ${optionLabels.occasion[occasion]}`,
    `Duração: ${optionLabels.days[days]}`,
    `Grupo: ${optionLabels.group[group]}`,
    `Alojamento: ${optionLabels.stay[stay]}`,
    `Gostaria de ajuda com: ${needs.length ? needs.join(", ") : "a definir"}`,
    "",
    "Podem ajudar-me a preparar uma proposta?",
  ].join("\n"), [occasion, days, group, stay, needs]);

  const toggleNeed = (need: string) => setNeeds((current) => current.includes(need) ? current.filter((item) => item !== need) : [...current, need]);

  return (
    <main lang="pt-MZ">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData()) }} />
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Leolindo Serviços — início">
          <img src="/assets/leolindo-logo-transparent.png" alt="Leolindo Produção, Eventos e Serviços" />
        </a>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Navegação principal">
          <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
          <a href="#inspiracao" onClick={() => setMenuOpen(false)}>Inspiração</a>
          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a>
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
          <div className="language-switch" aria-label="Idioma"><a href="/" hrefLang="en">EN</a><a className="is-active" href="/pt" hrefLang="pt-MZ" aria-current="page">PT</a></div>
          <a className="button button-dark nav-cta" href="#pedido" onClick={() => setMenuOpen(false)}>Pedir proposta</a>
        </nav>
        <button className="menu-button" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-media"><img src="/assets/leolindo-bilene-concierge-hero.webp" alt="Família a chegar a uma recepção preparada junto à lagoa de Bilene" fetchPriority="high" /></div>
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow eyebrow-light"><Icon name="pin" /> Concierge local · Bilene</p>
          <h1>Vem a Bilene?<br />Nós tratamos do resto.</h1>
          <p className="hero-lead">Com ou sem alojamento definido, transformamos a vossa ideia numa experiência bem coordenada — para família, amigos, casais ou equipas.</p>
          <div className="hero-actions">
            <a className="button button-gold" href={whatsappLink("Olá, Leolindo! Estou a planear uma ida a Bilene e gostaria de saber como podem ajudar.")} target="_blank" rel="noreferrer"><Icon name="message" /> Planear no WhatsApp</a>
            <a className="text-link light" href="#servicos">Descobrir possibilidades</a>
          </div>
        </div>
        <div className="hero-proof" aria-label="Áreas de serviço"><span>Eventos</span><span>Estadias</span><span>Passeios</span></div>
      </section>

      <section className="intro section">
        <p className="eyebrow">Da ideia à execução</p>
        <div className="intro-grid">
          <h2>Bilene é o destino.<br />A experiência é o que fazemos acontecer.</h2>
          <div><p>Leolindo é a equipa local que liga pessoas, lugares e parceiros para criar dias que fluem com naturalidade.</p><p>Vocês dizem-nos quem vem, por quanto tempo e o que gostariam de viver. Nós construímos o resto à medida.</p></div>
        </div>
      </section>

      <section className="services section" id="servicos">
        <div className="section-heading"><div><p className="eyebrow">O que vos traz a Bilene?</p><h2>Uma razão diferente.<br />O mesmo cuidado em cada detalhe.</h2></div><p>Não vendemos um pacote fechado. Combinamos os serviços certos para o momento, o grupo e o ritmo que procuram.</p></div>
        <div className="story-list">
          {serviceStories.map((service, index) => (
            <article className="story" key={service.title}>
              <div className="story-image"><img src={service.image} alt={service.alt} loading="lazy" /></div>
              <div className="story-copy">
                <p className="eyebrow">{service.eyebrow}</p>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul>{service.bullets.map((bullet) => <li key={bullet}><Icon name="check" />{bullet}</li>)}</ul>
                <a className="text-link" href={whatsappLink(service.prompt)} target="_blank" rel="noreferrer">Falar sobre esta ideia</a>
              </div>
              <span className="story-index">{String(index + 1).padStart(2, "0")}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="capabilities">
        <div className="section capabilities-inner">
          <p className="eyebrow eyebrow-light">Uma rede, muitas possibilidades</p>
          <ul className="capability-grid">{capabilities.map(({ icon, label }) => <li key={label}><CapabilityIcon className="capability-icon" name={icon} /><span>{label}</span></li>)}</ul>
        </div>
      </section>

      <section className="inspiration section" id="inspiracao">
        <div className="section-heading"><div><p className="eyebrow">1, 2 ou 3 dias?</p><h2>Comecem pelo tempo que têm.<br />Nós damos-lhe intenção.</h2></div><p>Estas são apenas formas de imaginar a experiência. A programação final nasce da vossa conversa connosco.</p></div>
        <div className="inspiration-grid">
          {inspirations.map((item) => <article key={item.duration}><span>{item.duration}</span><h3>{item.title}</h3><p>{item.text}</p><a href="#pedido" className="text-link">Criar a minha versão</a></article>)}
        </div>
      </section>

      <section className="process" id="como-funciona">
        <div className="section process-inner">
          <div className="process-heading"><p className="eyebrow eyebrow-light">Como funciona</p><h2>Uma conversa simples.<br />Uma experiência só vossa.</h2></div>
          <div className="process-steps">
            <article><span>Primeiro</span><h3>Contem-nos a ideia</h3><p>Quando vêm, com quem, por quanto tempo e o que querem celebrar ou viver.</p></article>
            <article><span>Depois</span><h3>Desenhamos a proposta</h3><p>Combinamos serviços, parceiros e programação de acordo com prioridades e orçamento.</p></article>
            <article><span>Em Bilene</span><h3>Coordenamos no local</h3><p>Alinhamos os detalhes para que o grupo possa estar presente e aproveitar.</p></article>
          </div>
        </div>
      </section>

      <section className="local section" id="sobre">
        <div className="local-mark">L</div>
        <div className="local-copy"><p className="eyebrow">Leolindo Serviços</p><h2>Uma equipa local entre a ideia e a execução.</h2><p>Produção, eventos e serviços em Bilene, reunidos numa só coordenação. Conhecemos o contexto, trabalhamos com parceiros locais e acompanhamos cada experiência com atenção.</p><a className="text-link" href="#pedido">Começar a planear</a></div>
        <blockquote>“Do planeamento à execução, tratamos de tudo para que apenas aproveitem o melhor de Bilene.”</blockquote>
      </section>

      <section className="enquiry" id="pedido">
        <div className="section enquiry-grid">
          <div className="enquiry-intro"><p className="eyebrow eyebrow-light">O vosso ponto de partida</p><h2>Digam-nos o essencial.<br />Continuamos no WhatsApp.</h2><p>Escolham algumas opções e abriremos uma conversa já com o contexto necessário para vos orientar.</p><div className="direct-contact"><span>Preferem falar directamente?</span><a href="tel:+258869680120">+258 86 968 0120</a><a href="tel:+258822511278">+258 82 251 1278</a><a href="tel:+258864741920">+258 86 474 1920</a></div></div>
          <div className="enquiry-builder">
            <ChoiceGroup label="O que estão a planear?" value={occasion} options={optionLabels.occasion} onChange={(v) => setOccasion(v as keyof typeof optionLabels.occasion)} />
            <ChoiceGroup label="Quanto tempo têm?" value={days} options={optionLabels.days} onChange={(v) => setDays(v as keyof typeof optionLabels.days)} />
            <ChoiceGroup label="Quantas pessoas?" value={group} options={optionLabels.group} onChange={(v) => setGroup(v as keyof typeof optionLabels.group)} />
            <ChoiceGroup label="Já têm alojamento?" value={stay} options={optionLabels.stay} onChange={(v) => setStay(v as keyof typeof optionLabels.stay)} />
            <fieldset className="choice-group"><legend>Em que precisam de ajuda?</legend><div className="choice-options needs-options">{["Alojamento", "Evento ou decoração", "Actividades e passeios", "Refeições e ambiente", "Coordenação completa"].map((need) => <button type="button" key={need} className={needs.includes(need) ? "choice is-selected" : "choice"} aria-pressed={needs.includes(need)} onClick={() => toggleNeed(need)}><Icon name="check" />{need}</button>)}</div></fieldset>
            <a className="button button-gold submit-whatsapp" href={whatsappLink(message)} target="_blank" rel="noreferrer"><Icon name="message" /> Enviar pedido no WhatsApp</a>
            <p className="privacy-note">Sem formulários nem compromisso. A mensagem abre no vosso WhatsApp para reverem antes de enviar.</p>
          </div>
        </div>
      </section>

      <section className="faq section">
        <div className="faq-heading"><p className="eyebrow">Antes de começarmos</p><h2>Perguntas frequentes</h2></div>
        <div className="faq-list">{faqItems.map(([question, answer], index) => <article className={openFaq === index ? "faq-item is-open" : "faq-item"} key={question}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><Icon name="chevron" /></button><div className="faq-answer"><p>{answer}</p></div></article>)}</div>
      </section>

      <footer>
        <div className="footer-main"><img src="/assets/leolindo-logo-transparent.png" alt="Leolindo" /><div><p>Produção, Eventos & Serviços</p><span>Bilene, Moçambique</span></div><div className="footer-links"><a href="#servicos">Serviços</a><a href="#como-funciona">Como funciona</a><a href="#pedido">Pedir proposta</a></div><div className="footer-social"><a href="https://www.instagram.com/leolindo_servicos" target="_blank" rel="noreferrer">Instagram · @leolindo_servicos</a><a href={whatsappLink("Olá, Leolindo! Gostaria de planear uma experiência em Bilene.")} target="_blank" rel="noreferrer">WhatsApp · +258 86 968 0120</a></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Leolindo Serviços</span><span>Experiências completas em Bilene</span></div>
      </footer>

      <a className="mobile-whatsapp" href={whatsappLink("Olá, Leolindo! Estou a planear uma ida a Bilene e gostaria de saber como podem ajudar.")} target="_blank" rel="noreferrer"><Icon name="message" /> Planear no WhatsApp</a>
    </main>
  );
}

function ChoiceGroup({ label, value, options, onChange }: { label: string; value: string; options: Record<string, string>; onChange: (value: string) => void }) {
  return <fieldset className="choice-group"><legend>{label}</legend><div className="choice-options">{Object.entries(options).map(([key, text]) => <button type="button" key={key} className={value === key ? "choice is-selected" : "choice"} aria-pressed={value === key} onClick={() => onChange(key)}>{text}</button>)}</div></fieldset>;
}
