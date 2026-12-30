"use client";

import { bileneGuidePath, bileneGuides, bileneGuideSlugs } from "@/lib/bilene-guides";

import { useEffect, useMemo, useState, type ReactNode, type SVGProps } from "react";

const WHATSAPP_NUMBER = "258829680120";

type Campaign = "bilene_guide" | "valentines_2027" | "easter_2027";

type Story = {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  bullets: string[];
};

type SeasonalContent = {
  path: string;
  campaign: Campaign;
  heroImage: string;
  heroAlt: string;
  eyebrow: string;
  title: string;
  lead: string;
  introEyebrow: string;
  introTitle: ReactNode;
  introCopy: ReactNode;
  stories: Story[];
  possibilities: Array<{ label: string; title: string; text: string }>;
  faq: string[][];
  enquiryTransition: string;
  structuredData: Record<string, unknown>;
};

function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: string }) {
  const paths: Record<string, ReactNode> = {
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    message: <><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-4.1-1.2L3 20l1.4-4.6A8.5 8.5 0 1 1 21 11.5Z" /><path d="M8.6 9.2c.7 2.7 2.2 4.2 4.9 5" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

function emitEvent(event: string, path: string, campaign: Campaign, channel: string) {
  const detail = { event, landing_page: path, campaign, enquiry_channel: channel };
  const win = window as typeof window & { dataLayer?: Array<Record<string, unknown>>; fbq?: (...args: unknown[]) => void };
  win.dataLayer = win.dataLayer ?? [];
  win.dataLayer.push(detail);
  window.dispatchEvent(new CustomEvent("leolindo:analytics", { detail }));
}

function useAttribution(path: string, campaign: Campaign) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const attribution = {
      landing_page: path,
      campaign,
      utm_source: params.get("utm_source") ?? "",
      utm_medium: params.get("utm_medium") ?? "",
      utm_campaign: params.get("utm_campaign") ?? campaign,
    };
    if (!sessionStorage.getItem("leolindo_attribution")) sessionStorage.setItem("leolindo_attribution", JSON.stringify(attribution));
    emitEvent("landing_page_view", path, campaign, "website");
  }, [campaign, path]);
}

function whatsappLink(message: string, path: string, campaign: Campaign) {
  const source = `Source: ${path}\nCampaign: ${campaign}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${message}\n\n${source}`)}`;
}

function Header({ guide = false }: { guide?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header">
    <a className="brand" href="/" aria-label="Leolindo Services — home"><img src="/assets/leolindo-logo-transparent.png" alt="Leolindo Production, Events and Services" /></a>
    <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
      <a href={guide ? "#south-africa-guides" : "#services"} onClick={() => setMenuOpen(false)}>{guide ? "Trip guides" : "Services"}</a>
      <a href={guide ? "#things-to-do" : "#inspiration"} onClick={() => setMenuOpen(false)}>{guide ? "Things to do" : "Inspiration"}</a>
      <a href="#faq" onClick={() => setMenuOpen(false)}>Questions</a>
      <a href="/" onClick={() => setMenuOpen(false)}>Leolindo</a>
      <div className="language-switch" aria-label="Language"><a className="is-active" hrefLang="en" aria-current="page">EN</a><a href="/pt" hrefLang="pt-MZ">PT</a></div>
      <a className="button button-dark nav-cta" href="#enquiry" onClick={() => setMenuOpen(false)}>Request a proposal</a>
    </nav>
    <button className="menu-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "close" : "menu"} /></button>
  </header>;
}

function Footer({ path, campaign }: { path: string; campaign: Campaign }) {
  return <footer><div className="footer-main"><img src="/assets/leolindo-logo-transparent.png" alt="Leolindo" /><div><p>Production, Events & Services</p><span>Bilene, Mozambique</span></div><div className="footer-links"><a href="/bilene-travel-guide">Bilene travel guide</a><a href="/valentines-in-bilene">Valentine&apos;s in Bilene</a><a href="/easter-in-bilene">Easter in Bilene</a></div><div className="footer-social"><a href="https://www.instagram.com/leolindo_servicos" target="_blank" rel="noreferrer">Instagram · @leolindo_servicos</a><a href={whatsappLink("Hello, Leolindo! I would like to plan an experience in Bilene.", path, campaign)} onClick={() => emitEvent("whatsapp_click", path, campaign, "whatsapp")} target="_blank" rel="noreferrer">WhatsApp · +258 82 968 0120</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Leolindo Services</span><span>Complete experiences in Bilene</span></div></footer>;
}

const optionLabels = {
  occasion: { family: "Family or friends", couple: "Couple / special moment", company: "Company / team", other: "Still deciding" },
  days: { "1": "1 day", "2": "2 days", "3+": "3 days or more" },
  group: { "2-5": "2–5 people", "6-12": "6–12 people", "13+": "13 or more" },
  stay: { yes: "Already booked", no: "Not yet", help: "We need support" },
};

function ChoiceGroup({ label, value, options, onChange }: { label: string; value: string; options: Record<string, string>; onChange: (value: string) => void }) {
  return <fieldset className="choice-group"><legend>{label}</legend><div className="choice-options">{Object.entries(options).map(([key, text]) => <button type="button" key={key} className={value === key ? "choice is-selected" : "choice"} aria-pressed={value === key} onClick={() => onChange(key)}>{text}</button>)}</div></fieldset>;
}

function Enquiry({ path, campaign, transition }: { path: string; campaign: Campaign; transition: string }) {
  const [occasion, setOccasion] = useState<keyof typeof optionLabels.occasion>(campaign === "valentines_2027" ? "couple" : "family");
  const [days, setDays] = useState<keyof typeof optionLabels.days>("2");
  const [group, setGroup] = useState<keyof typeof optionLabels.group>(campaign === "valentines_2027" ? "2-5" : "6-12");
  const [stay, setStay] = useState<keyof typeof optionLabels.stay>("help");
  const [needs, setNeeds] = useState<string[]>(["Accommodation", "Activities and tours"]);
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
  return <section className="enquiry" id="enquiry"><div className="section enquiry-transition"><p>{transition}</p></div><div className="section enquiry-grid"><div className="enquiry-intro"><p className="eyebrow eyebrow-light">Your starting point</p><h2>Tell us the essentials.<br />We&apos;ll continue on WhatsApp.</h2><p>Choose a few options and we will open a conversation with the context needed to guide you.</p><div className="direct-contact"><span>Prefer to speak directly?</span><a href="tel:+258829680120">+258 82 968 0120</a><a href="tel:+258822511278">+258 82 251 1278</a><a href="tel:+258864741920">+258 86 474 1920</a></div></div><div className="enquiry-builder">
    <ChoiceGroup label="What are you planning?" value={occasion} options={optionLabels.occasion} onChange={(v) => setOccasion(v as keyof typeof optionLabels.occasion)} />
    <ChoiceGroup label="How much time do you have?" value={days} options={optionLabels.days} onChange={(v) => setDays(v as keyof typeof optionLabels.days)} />
    <ChoiceGroup label="How many people?" value={group} options={optionLabels.group} onChange={(v) => setGroup(v as keyof typeof optionLabels.group)} />
    <ChoiceGroup label="Is accommodation booked?" value={stay} options={optionLabels.stay} onChange={(v) => setStay(v as keyof typeof optionLabels.stay)} />
    <fieldset className="choice-group"><legend>What would you like help with?</legend><div className="choice-options needs-options">{["Accommodation", "Event or décor", "Activities and tours", "Meals and atmosphere", "Complete coordination"].map((need) => <button type="button" key={need} className={needs.includes(need) ? "choice is-selected" : "choice"} aria-pressed={needs.includes(need)} onClick={() => toggleNeed(need)}><Icon name="check" />{need}</button>)}</div></fieldset>
    <a className="button button-gold submit-whatsapp" href={whatsappLink(message, path, campaign)} onClick={() => emitEvent("whatsapp_click", path, campaign, "whatsapp")} target="_blank" rel="noreferrer"><Icon name="message" /> Send enquiry on WhatsApp</a><p className="privacy-note">No forms and no commitment. The message opens in WhatsApp for you to review before sending. A click is not counted as a confirmed enquiry or booking.</p>
  </div></div></section>;
}

function Faq({ items }: { items: string[][] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return <section className="faq section" id="faq"><div className="faq-heading"><p className="eyebrow">Good to know</p><h2>Frequently asked questions</h2></div><div className="faq-list">{items.map(([question, answer], index) => <article className={openFaq === index ? "faq-item is-open" : "faq-item"} key={question}><button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{question}</span><Icon name="chevron" /></button><div className="faq-answer"><p>{answer}</p></div></article>)}</div></section>;
}

export function SeasonalPage({ content }: { content: SeasonalContent }) {
  useAttribution(content.path, content.campaign);
  const initialMessage = content.campaign === "valentines_2027" ? "Hello, Leolindo! I would like help planning a personalised Valentine's stay in Bilene." : "Hello, Leolindo! I would like help planning a personalised Easter holiday in Bilene.";
  return <main lang="en" className="discovery-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(content.structuredData) }} />
    <Header />
    <section className="hero seasonal-hero" id="home"><div className="hero-media"><img src={content.heroImage} alt={content.heroAlt} fetchPriority="high" /></div><div className="hero-shade" /><div className="hero-content"><p className="eyebrow eyebrow-light"><Icon name="pin" /> {content.eyebrow}</p><h1>{content.title}</h1><p className="hero-lead">{content.lead}</p><div className="hero-actions"><a className="button button-gold" href={whatsappLink(initialMessage, content.path, content.campaign)} onClick={() => emitEvent("whatsapp_click", content.path, content.campaign, "whatsapp")} target="_blank" rel="noreferrer"><Icon name="message" /> Plan on WhatsApp</a><a className="text-link light" href="#services" onClick={() => emitEvent("enquiry_cta_click", content.path, content.campaign, "website")}>Explore the possibilities</a></div></div><div className="hero-proof" aria-label="Service areas"><span>Stays</span><span>Experiences</span><span>Details</span></div></section>
    <section className="intro section"><p className="eyebrow">{content.introEyebrow}</p><div className="intro-grid"><h2>{content.introTitle}</h2><div>{content.introCopy}</div></div></section>
    <section className="services section" id="services"><div className="section-heading"><div><p className="eyebrow">Your trip, your way</p><h2>One thoughtful plan.<br />No fixed package.</h2></div><p>Everything is shaped around your dates, preferences, group and budget, subject to local partner availability.</p></div><div className="story-list">{content.stories.map((story, index) => <article className="story" key={story.title}><div className="story-image"><img src={story.image} alt={story.alt} loading="lazy" /></div><div className="story-copy"><p className="eyebrow">{story.eyebrow}</p><h3>{story.title}</h3><p>{story.text}</p><ul>{story.bullets.map((bullet) => <li key={bullet}><Icon name="check" />{bullet}</li>)}</ul><a className="text-link" href="#enquiry">Tell us what you have in mind</a></div><span className="story-index">{String(index + 1).padStart(2, "0")}</span></article>)}</div></section>
    <section className="inspiration section" id="inspiration"><div className="section-heading"><div><p className="eyebrow">Ideas, not inclusions</p><h2>Possibilities to make<br />the time feel special.</h2></div><p>Choose what suits you. We will confirm what is available for your dates before anything is arranged.</p></div><div className="inspiration-grid">{content.possibilities.map((item) => <article key={item.label}><span>{item.label}</span><h3>{item.title}</h3><p>{item.text}</p><a href="#enquiry" className="text-link">Create my version</a></article>)}</div></section>
    <Faq items={content.faq} />
    <nav className="section editorial-hub" aria-labelledby="seasonal-trip-guides">
      <h2 id="seasonal-trip-guides">Plan the rest of your Bilene trip</h2>
      <ul>
        <li><a href="/bilene-travel-guide">Independent Bilene travel guide</a></li>
        <li><a href={bileneGuidePath("from-south-africa")}>Driving routes and border advice from South Africa</a></li>
        {content.campaign === "valentines_2027" ? (
          <li><a href={bileneGuidePath("three-day-itinerary")}>A three-day Bilene itinerary for couples</a></li>
        ) : (
          <li><a href={bileneGuidePath("trip-budget")}>Example Bilene budgets for families and groups</a></li>
        )}
        <li><a href={bileneGuidePath("things-to-do")}>Things to do beyond your accommodation</a></li>
      </ul>
    </nav>
    <Enquiry path={content.path} campaign={content.campaign} transition={content.enquiryTransition} />
    <Footer path={content.path} campaign={content.campaign} />
    <a className="mobile-whatsapp" href={whatsappLink(initialMessage, content.path, content.campaign)} onClick={() => emitEvent("whatsapp_click", content.path, content.campaign, "whatsapp")} target="_blank" rel="noreferrer"><Icon name="message" /> Plan on WhatsApp</a>
  </main>;
}

export function GuidePage({ structuredData }: { structuredData: Record<string, unknown> }) {
  const path = "/bilene-travel-guide";
  const campaign: Campaign = "bilene_guide";
  useAttribution(path, campaign);
  const sections = [
    {
      id: "getting-there",
      eyebrow: "Getting there",
      title: "Getting to Bilene from South Africa",
      body: <>
        <p>From Johannesburg, Pretoria or Mpumalanga, follow the N4 east to Komatipoort and cross at Lebombo / Ressano Garcia. From Durban, one option is to drive north to Kosi Bay / Ponta do Ouro and continue towards Maputo. After joining the EN1 north of Maputo, turn off at Macia for Praia do Bilene.</p>
        <p>Use the <a className="text-link" href={bileneGuidePath("from-south-africa")}>South Africa to Bilene driving guide</a> for route maps from Johannesburg, Pretoria, Mbombela and Durban, plus border documents, tolls, fuel stops and daylight planning.</p>
        <p><strong>Already in Maputo?</strong> Allow about three hours to Bilene via the EN1 and Macia, depending on traffic, road conditions and stops. The final stretch into town is paved. If you need a transfer, confirm the pickup point and return arrangements in advance.</p>
      </>,
    },
    { id: "understanding", eyebrow: "Understanding Bilene", title: "Lagoon calm, ocean energy", body: <><p>Praia do Bilene sits on the Uembje Lagoon, whose clear, lightly saline water and white sand make it the centre of most visits. Dunes and a sandbar separate much of the lagoon from the open Indian Ocean.</p><p>This geography creates different kinds of days: relaxed time beside the lagoon, boat journeys across it, or outings towards the mouth and ocean side. Access and conditions differ, so ask locally before setting out.</p></> },
    {
      id: "when-to-visit",
      eyebrow: "When to visit",
      title: "Choose the season for your pace",
      body: <>
        <p>Bilene has warm summers and milder winters. The hotter, wetter period generally falls from roughly November to March; the cooler, drier months are usually more comfortable for travellers who prefer lower humidity.</p>
        <p>Christmas, New Year, Easter and long weekends can be busier. Weather is variable in every season, so check a current forecast close to departure and enquire early for popular dates.</p>
        <ul>
          <li><a className="text-link" href="/valentines-in-bilene">Plan Valentine’s Day in Bilene</a></li>
          <li><a className="text-link" href="/easter-in-bilene">Plan an Easter break in Bilene</a></li>
        </ul>
      </>,
    },
    { id: "where-to-stay", eyebrow: "Where to stay", title: "Start with how you want to spend the day", body: <><p>Bilene has self-catering houses and apartments, guesthouses and lodges. The right choice depends on group size, privacy, kitchen needs, transport and whether you want to be close to the centre, the lagoon or a quieter setting.</p><p>Before confirming, check the exact location, room configuration, vehicle access, power and water arrangements, and what is actually included. Leolindo can help identify options according to your requirements; it does not operate a public property catalogue or guarantee availability.</p></> },
    { id: "things-to-do", eyebrow: "What to do", title: "Let the lagoon set the rhythm", body: <><p>Boat trips are one of Bilene&apos;s defining experiences. Depending on conditions and local operators, visitors may also find canoeing, kayaking, fishing, jet skiing, quad biking, 4×4 outings and other water or dune-based activities.</p><p>Some experiences need advance arrangements, equipment or suitable weather. Confirm the operator, meeting point, duration, safety requirements and final price before committing.</p></> },
    { id: "food", eyebrow: "Food and dining", title: "Plan for both easy meals and special ones", body: <><p>You can combine local restaurants with self-catering, especially for longer stays or larger groups. Opening times and service levels can change during busy periods, so it helps to confirm ahead rather than relying on a last-minute plan.</p><p>For a celebration or private dining idea, describe the atmosphere, dietary needs and budget you have in mind. Leolindo can explore suitable local arrangements where available.</p></> },
    { id: "packing", eyebrow: "What to bring", title: "Pack for sun, water and changing plans", body: <><p>Bring sun protection, a hat, light clothing, swimwear, insect repellent, any essential medication and a warmer layer for breezy evenings. Water shoes and a waterproof pouch can be useful around boats and the lagoon.</p><p>Keep digital and printed copies of important travel details. If your stay is self-catering, confirm linen, towels, kitchen equipment and nearby shopping before you leave home.</p></> },
    { id: "budget", eyebrow: "Planning your budget", title: "The details shape the total", body: <><p>Accommodation type, dates, group size, transport, meals and chosen activities all affect the cost. Peak dates and special arrangements can change both price and availability.</p><p>Build a little flexibility into the budget and ask for current quotations. Fixed online prices may not reflect your dates, group or the latest operator conditions.</p></> },
    { id: "knowing", eyebrow: "Things worth knowing", title: "Confirm the practical details", body: <><p>Mobile coverage, electricity, water supply, card acceptance and road access can vary by property and location. Ask specific questions before booking and carry more than one payment option.</p><p>For boat trips and outdoor activities, plans may change with weather or operating conditions. Treat flexibility as part of coastal travel, not as a promise that every activity will run.</p></> },
  ];
  const faq = [
    ["What is there to do in Bilene?", "Popular possibilities include time beside the Uembje Lagoon, boat trips and, depending on operators and conditions, canoeing, kayaking, fishing, jet skiing, quad biking and 4×4 outings."],
    ["How long does it take to drive from Maputo to Bilene?", "Allow roughly three hours in normal conditions, but traffic, roadworks, weather and stops can make the journey longer."],
    ["What is the best time to visit Bilene?", "That depends on your preferences. The cooler, drier months are often comfortable for outdoor plans, while summer is hotter, more humid and can be wetter. Holiday weekends are usually busier."],
    ["Where should I stay in Bilene?", "Choose according to group size, budget, privacy, self-catering needs, vehicle access and whether you prefer a central, lagoon-side or quieter location."],
    ["Can someone help me organise a holiday in Bilene?", "Yes. Leolindo can help identify accommodation and coordinate activities and additional services according to your dates, group, preferences and budget."],
    ["Does Leolindo sell holiday packages?", "No. Leolindo provides personalised coordination. Accommodation and experiences are explored for each request and remain subject to current partner availability."],
  ];
  const message = "Hello, Leolindo! I read your Bilene travel guide and would like help planning my trip.";
  return <main lang="en" className="discovery-page guide-page"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><Header guide />
    <section className="hero guide-hero" id="home"><div className="hero-media"><img src="/assets/leolindo-bilene-concierge-hero.webp" alt="Visitors enjoying a welcoming setting beside the Bilene lagoon" fetchPriority="high" /></div><div className="hero-shade" /><div className="hero-content"><p className="eyebrow eyebrow-light"><Icon name="pin" /> Local guide · Bilene, Mozambique</p><h1>Everything you need to know before travelling to Bilene</h1><p className="hero-lead">A practical, honest introduction to getting there, choosing where to stay and making the most of the lagoon.</p><div className="hero-actions"><a className="button button-gold" href="#guide">Read the guide</a><a className="text-link light" href="#enquiry" onClick={() => emitEvent("enquiry_cta_click", path, campaign, "website")}>Ask a local team</a></div></div></section>
    <section className="guide-intro section" id="guide"><div><p className="eyebrow">Why Bilene</p><h2>A beach escape shaped by the lagoon.</h2></div><div><p>Bilene is close enough to Maputo for a long weekend and varied enough for a slower stay. People come for the water, relaxed days and the freedom to choose between doing very little and filling the day with local experiences.</p><p>This guide focuses on what is useful before you go. Conditions, opening hours, prices and activity availability change, so verify the details for your own dates.</p></div></section>
    <section className="section editorial-hub" aria-labelledby="south-africa-guides">
      <h2 id="south-africa-guides">Planning Bilene from South Africa?</h2>
      <ul>
        {bileneGuideSlugs.map((slug) => (
          <li key={slug}><a href={bileneGuidePath(slug)}>{bileneGuides[slug].title}</a></li>
        ))}
      </ul>
    </section>
    <nav className="guide-toc section" aria-label="In this guide"><span>In this guide</span>{sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.eyebrow}</a>)}</nav>
    <div className="guide-content section">{sections.map((section) => <section id={section.id} className="guide-section" key={section.id}><div><p className="eyebrow">{section.eyebrow}</p><h2>{section.title}</h2></div><div>{section.body}</div></section>)}</div>
    <aside className="guide-note"><div className="section"><p className="eyebrow eyebrow-light">Plan with current information</p><h2>Local conditions can change.</h2><p>Before paying or travelling, confirm current prices, inclusions, access, activity conditions and cancellation terms with the relevant provider.</p></div></aside>
    <Faq items={faq} />
    <Enquiry path={path} campaign={campaign} transition="There is a lot to look forward to in Bilene, but putting everything together can take time — especially if you are unfamiliar with the area. Whether you are looking for the right place to stay, wondering which activities to try, or simply want someone to coordinate the details, we are here to help." />
    <Footer path={path} campaign={campaign} />
    <a className="mobile-whatsapp" href={whatsappLink(message, path, campaign)} onClick={() => emitEvent("whatsapp_click", path, campaign, "whatsapp")} target="_blank" rel="noreferrer"><Icon name="message" /> Plan on WhatsApp</a>
  </main>;
}
