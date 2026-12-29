"use client";

import { useMemo, useState, type SVGProps } from "react";
import { SITE_URLS } from "@/lib/site-config";
import { CapabilityIcon, type CapabilityIconName } from "./capability-icon";

const WHATSAPP_NUMBER = "258829680120";

function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    message: <><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-4.1-1.2L3 20l1.4-4.6A8.5 8.5 0 1 1 21 11.5Z" /><path d="M8.6 9.2c.7 2.7 2.2 4.2 4.9 5" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

const serviceStories = [
  {
    eyebrow: "Companies & teams",
    title: "Retreats that bring people closer.",
    text: "From leadership sessions to team gatherings, we coordinate accommodation, atmosphere, programming and local support so your group can focus on what matters.",
    image: "/assets/leolindo-corporate-retreat.webp",
    alt: "Team gathered for an open-air corporate retreat beside the Bilene lagoon",
    bullets: ["Event planning", "Sound, lighting and setup", "Activity programming", "Stay coordination"],
    prompt: "Hello, Leolindo! I would like to organise a corporate event or team retreat in Bilene. Can you help me prepare a proposal?",
  },
  {
    eyebrow: "Families, friends & couples",
    title: "Moments that deserve more intention.",
    text: "A special dinner, proposal, birthday or simply a few memorable days together — we shape the occasion and take care of the details.",
    image: "/assets/valentines-dinner-evening.webp",
    alt: "Special sunset dinner prepared in Bilene",
    bullets: ["Personalised décor", "Intimate dinners and settings", "Beach celebrations", "Partner coordination"],
    prompt: "Hello, Leolindo! I want to organise a special moment for family, friends or a couple in Bilene. Can you help me explore the options?",
  },
  {
    eyebrow: "Tours & stays",
    title: "Bilene, experienced your way.",
    text: "Already have accommodation or still deciding? We organise complete days, tours and local experiences for groups, families, friends and couples.",
    image: "/assets/leolindo-boat-experience.webp",
    alt: "Family and friends enjoying a boat trip on the Bilene lagoon",
    bullets: ["Boat trips", "Stay support", "Personalised activities", "Local coordination"],
    prompt: "Hello, Leolindo! I am planning a trip to Bilene and would like help with tours, activities or accommodation.",
  },
];

const capabilities: Array<{ icon: CapabilityIconName; label: string }> = [
  { icon: "decor", label: "Personalised décor" },
  { icon: "sound", label: "Sound and event setup" },
  { icon: "lighting", label: "Professional lighting" },
  { icon: "boat", label: "Boat trips" },
  { icon: "stay", label: "Stay support" },
  { icon: "partners", label: "Partner coordination" },
  { icon: "tableware", label: "Buffet tableware" },
  { icon: "treats", label: "Artisanal Treats & Savoury Bites" },
];

const inspirations = [
  { duration: "1 day", title: "A celebration with meaning", text: "A warm welcome, personalised setting, special meal and a tour or activity chosen for your group." },
  { duration: "2 days", title: "Quality time together", text: "A well-coordinated arrival, lagoon experiences, a prepared dinner and a second day without rushing." },
  { duration: "3 days", title: "A retreat with room to connect", text: "Accommodation, team sessions, activities, social moments and local support from beginning to end." },
];

const faqItems = [
  ["Do I need to have accommodation already?", "No. We can work with accommodation you have already chosen or help coordinate your stay as part of the experience."],
  ["Can I book only one service?", "Yes. We can support one specific moment or coordinate the complete experience, depending on what you need."],
  ["How is pricing calculated?", "Every proposal is tailored to the group, duration, services and partner availability. We first understand your idea, then present suitable options."],
  ["How early should I contact you?", "The earlier the better, especially for groups and popular dates. For short-notice requests, contact us and we will quickly confirm what is still possible."],
  ["Do you work with corporate groups?", "Yes. We plan retreats, meetings and team moments, including accommodation support, event setup, programming and local coordination."],
];

const optionLabels = {
  occasion: { family: "Family or friends", couple: "Couple / special moment", company: "Company / team", other: "Still deciding" },
  days: { "1": "1 day", "2": "2 days", "3+": "3 days or more" },
  group: { "2-5": "2–5 people", "6-12": "6–12 people", "13+": "13 or more" },
  stay: { yes: "Already booked", no: "Not yet", help: "We need support" },
};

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
      name: "Leolindo Production, Events & Services",
      alternateName: "Leolindo Serviços",
      description: "Local concierge for events, corporate retreats, special occasions, tours, activities and stay support in Bilene, Mozambique.",
      image: SITE_URLS.socialImage,
      logo: SITE_URLS.logo,
      url: SITE_URLS.home,
      telephone: "+258829680120",
      address: { "@type": "PostalAddress", addressLocality: "Bilene", addressCountry: "MZ" },
      areaServed: { "@type": "Place", name: "Bilene, Mozambique" },
      parentOrganization: { "@id": SITE_URLS.organizationId },
      sameAs: ["https://www.instagram.com/leolindo_servicos"],
      knowsLanguage: ["en", "pt-MZ"],
      hasOfferCatalog: { "@id": SITE_URLS.serviceCatalogId },
    },
    {
      "@id": SITE_URLS.serviceCatalogId,
      "@type": "OfferCatalog",
      name: "Bilene concierge services",
      itemListElement: ["Event planning", "Corporate retreats", "Special occasions", "Boat trips", "Stay support", "Personalised décor", "Sound and lighting", "Local coordination", "Artisanal treats and savoury bites"].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, areaServed: "Bilene", provider: { "@id": SITE_URLS.localBusinessId } } })),
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URLS.home}#faq`,
      inLanguage: "en",
      mainEntity: faqItems.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    },
  ],
}; }

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [occasion, setOccasion] = useState<keyof typeof optionLabels.occasion>("family");
  const [days, setDays] = useState<keyof typeof optionLabels.days>("2");
  const [group, setGroup] = useState<keyof typeof optionLabels.group>("6-12");
  const [stay, setStay] = useState<keyof typeof optionLabels.stay>("yes");
  const [needs, setNeeds] = useState<string[]>(["Activities and tours"]);

  const message = useMemo(() => [
    "Hello, Leolindo! I am planning an experience in Bilene.", "",
    `Occasion: ${optionLabels.occasion[occasion]}`,
    `Duration: ${optionLabels.days[days]}`,
    `Group: ${optionLabels.group[group]}`,
    `Accommodation: ${optionLabels.stay[stay]}`,
    `I would like help with: ${needs.length ? needs.join(", ") : "still deciding"}`,
    "", "Can you help me prepare a proposal?",
  ].join("\n"), [occasion, days, group, stay, needs]);

  const toggleNeed = (need: string) => setNeeds((current) => current.includes(need) ? current.filter((item) => item !== need) : [...current, need]);

  return (
    <main lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData()) }} />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Leolindo Services — home"><img src="/assets/leolindo-logo-transparent.png" alt="Leolindo Production, Events and Services" /></a>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          <a href="/bilene-travel-guide" onClick={() => setMenuOpen(false)}>Discover Bilene</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#inspiration" onClick={() => setMenuOpen(false)}>Inspiration</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <div className="language-switch" aria-label="Language"><a className="is-active" href="/" hrefLang="en" aria-current="page">EN</a><a href="/pt" hrefLang="pt-MZ">PT</a></div>
          <a className="button button-dark nav-cta" href="#enquiry" onClick={() => setMenuOpen(false)}>Request a proposal</a>
        </nav>
        <button className="menu-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "close" : "menu"} /></button>
      </header>

      <section className="hero" id="home">
        <div className="hero-media"><img src="/assets/leolindo-bilene-concierge-hero.webp" alt="A family arriving at a thoughtfully prepared welcome beside the Bilene lagoon" fetchPriority="high" /></div>
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow eyebrow-light"><Icon name="pin" /> Local concierge · Bilene</p>
          <h1>Coming to Bilene?<br />We’ll take care of the rest.</h1>
          <p className="hero-lead">Whether your accommodation is booked or not, we turn your idea into a well-coordinated experience for families, friends, couples and teams.</p>
          <div className="hero-actions"><a className="button button-gold" href={whatsappLink("Hello, Leolindo! I am planning a trip to Bilene and would like to know how you can help.")} target="_blank" rel="noreferrer"><Icon name="message" /> Plan on WhatsApp</a><a className="text-link light" href="#services">Explore the possibilities</a></div>
        </div>
        <div className="hero-proof" aria-label="Service areas"><span>Events</span><span>Stays</span><span>Experiences</span></div>
      </section>

      <section className="intro section">
        <p className="eyebrow">From idea to execution</p>
        <div className="intro-grid"><h2>Bilene is the destination.<br />The experience is what we make happen.</h2><div><p>Leolindo is the local team connecting people, places and trusted partners to create days that flow naturally.</p><p>Tell us who is coming, how long you have and what you would love to experience. We shape the rest around you.</p></div></div>
      </section>

      <section className="services section" id="services">
        <div className="section-heading"><div><p className="eyebrow">What brings you to Bilene?</p><h2>A different reason.<br />The same care in every detail.</h2></div><p>We do not sell a fixed package. We bring together the right services for your occasion, your group and the pace you want.</p></div>
        <div className="story-list">{serviceStories.map((service, index) => <article className="story" key={service.title}><div className="story-image"><img src={service.image} alt={service.alt} loading="lazy" /></div><div className="story-copy"><p className="eyebrow">{service.eyebrow}</p><h3>{service.title}</h3><p>{service.text}</p><ul>{service.bullets.map((bullet) => <li key={bullet}><Icon name="check" />{bullet}</li>)}</ul><a className="text-link" href={whatsappLink(service.prompt)} target="_blank" rel="noreferrer">Talk to us about this</a></div><span className="story-index">{String(index + 1).padStart(2, "0")}</span></article>)}</div>
      </section>

      <section className="capabilities"><div className="section capabilities-inner"><p className="eyebrow eyebrow-light">One local network, many possibilities</p><ul className="capability-grid">{capabilities.map(({ icon, label }) => <li key={label}><CapabilityIcon className="capability-icon" name={icon} /><span>{label}</span></li>)}</ul></div></section>

      <section className="inspiration section" id="inspiration">
        <div className="section-heading"><div><p className="eyebrow">1, 2 or 3 days?</p><h2>Start with the time you have.<br />We’ll give it intention.</h2></div><p>These are simply ways to imagine the experience. Your final programme begins with a conversation.</p></div>
        <div className="inspiration-grid">{inspirations.map((item) => <article key={item.duration}><span>{item.duration}</span><h3>{item.title}</h3><p>{item.text}</p><a href="#enquiry" className="text-link">Create my version</a></article>)}</div>
      </section>

      <section className="process" id="how-it-works"><div className="section process-inner"><div className="process-heading"><p className="eyebrow eyebrow-light">How it works</p><h2>A simple conversation.<br />An experience made for you.</h2></div><div className="process-steps"><article><span>First</span><h3>Tell us your idea</h3><p>When you are coming, who is joining, how long you have and what you want to celebrate or experience.</p></article><article><span>Then</span><h3>We shape the proposal</h3><p>We combine services, partners and a programme around your priorities and budget.</p></article><article><span>In Bilene</span><h3>We coordinate locally</h3><p>We align the details so your group can be present and enjoy the experience.</p></article></div></div></section>

      <section className="local section" id="about"><div className="local-mark">L</div><div className="local-copy"><p className="eyebrow">Leolindo Services</p><h2>A local team between the idea and the execution.</h2><p>Production, events and services in Bilene, brought together through one point of coordination. We understand the local context, work with local partners and follow every experience with care.</p><a className="text-link" href="#enquiry">Start planning</a></div><blockquote>“From planning to execution, we take care of the details so you can enjoy the best of Bilene.”</blockquote></section>

      <section className="enquiry" id="enquiry"><div className="section enquiry-grid"><div className="enquiry-intro"><p className="eyebrow eyebrow-light">Your starting point</p><h2>Tell us the essentials.<br />We’ll continue on WhatsApp.</h2><p>Choose a few options and we will open a conversation with the context needed to guide you.</p><div className="direct-contact"><span>Prefer to speak directly?</span><a href="tel:+258829680120">+258 82 968 0120</a><a href="tel:+258822511278">+258 82 251 1278</a><a href="tel:+258864741920">+258 86 474 1920</a></div></div><div className="enquiry-builder">
        <ChoiceGroup label="What are you planning?" value={occasion} options={optionLabels.occasion} onChange={(v) => setOccasion(v as keyof typeof optionLabels.occasion)} />
        <ChoiceGroup label="How much time do you have?" value={days} options={optionLabels.days} onChange={(v) => setDays(v as keyof typeof optionLabels.days)} />
        <ChoiceGroup label="How many people?" value={group} options={optionLabels.group} onChange={(v) => setGroup(v as keyof typeof optionLabels.group)} />
        <ChoiceGroup label="Is accommodation booked?" value={stay} options={optionLabels.stay} onChange={(v) => setStay(v as keyof typeof optionLabels.stay)} />
        <fieldset className="choice-group"><legend>What would you like help with?</legend><div className="choice-options needs-options">{["Accommodation", "Event or décor", "Activities and tours", "Meals and atmosphere", "Complete coordination"].map((need) => <button type="button" key={need} className={needs.includes(need) ? "choice is-selected" : "choice"} aria-pressed={needs.includes(need)} onClick={() => toggleNeed(need)}><Icon name="check" />{need}</button>)}</div></fieldset>
        <a className="button button-gold submit-whatsapp" href={whatsappLink(message)} target="_blank" rel="noreferrer"><Icon name="message" /> Send enquiry on WhatsApp</a><p className="privacy-note">No forms and no commitment. The message opens in WhatsApp for you to review before sending.</p>
      </div></div></section>

      <section className="faq section"><div className="faq-heading"><p className="eyebrow">Before we begin</p><h2>Frequently asked questions</h2></div><div className="faq-list">{faqItems.map(([question, answer], index) => <article className={openFaq === index ? "faq-item is-open" : "faq-item"} key={question}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><Icon name="chevron" /></button><div className="faq-answer"><p>{answer}</p></div></article>)}</div></section>

      <footer>
        <div className="footer-main">
          <img src="/assets/leolindo-logo-transparent.png" alt="Leolindo" />
          <div><p>Production, Events & Services</p><span>Bilene, Mozambique</span></div>
          <div className="footer-links">
            <a href="/bilene-travel-guide">Discover Bilene</a>
            <a href="#services">Services</a>
            <a href="#how-it-works">How it works</a>
            <a href="#enquiry">Request a proposal</a>
          </div>
          <div className="footer-social"><a href="https://www.instagram.com/leolindo_servicos" target="_blank" rel="noreferrer">Instagram · @leolindo_servicos</a><a href={whatsappLink("Hello, Leolindo! I would like to plan an experience in Bilene.")} target="_blank" rel="noreferrer">WhatsApp · +258 82 968 0120</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Leolindo Services</span><span>Complete experiences in Bilene</span></div>
      </footer>
      <a className="mobile-whatsapp" href={whatsappLink("Hello, Leolindo! I am planning a trip to Bilene and would like to know how you can help.")} target="_blank" rel="noreferrer"><Icon name="message" /> Plan on WhatsApp</a>
    </main>
  );
}

function ChoiceGroup({ label, value, options, onChange }: { label: string; value: string; options: Record<string, string>; onChange: (value: string) => void }) {
  return <fieldset className="choice-group"><legend>{label}</legend><div className="choice-options">{Object.entries(options).map(([key, text]) => <button type="button" key={key} className={value === key ? "choice is-selected" : "choice"} aria-pressed={value === key} onClick={() => onChange(key)}>{text}</button>)}</div></fieldset>;
}
