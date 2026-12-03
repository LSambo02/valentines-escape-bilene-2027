"use client";

import { FormEvent, SVGProps, useEffect, useState } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Icon({ children, size = 24, ...props }: IconProps) {
  return <svg aria-hidden="true" fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width={size} {...props}>{children}</svg>;
}

const CalendarDays = (props: IconProps) => <Icon {...props}><path d="M8 2v3M16 2v3M3 9h18" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01" /></Icon>;
const Check = (props: IconProps) => <Icon {...props}><path d="m20 6-11 11-5-5" /></Icon>;
const ChevronDown = (props: IconProps) => <Icon {...props}><path d="m6 9 6 6 6-6" /></Icon>;
const CircleAlert = (props: IconProps) => <Icon {...props}><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></Icon>;
const FileCheck2 = (props: IconProps) => <Icon {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h7M14 2v6h6M14 20l2 2 4-4" /></Icon>;
const LockKeyhole = (props: IconProps) => <Icon {...props}><rect x="3" y="10" width="18" height="12" rx="2" /><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v2" /></Icon>;
const MapPin = (props: IconProps) => <Icon {...props}><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></Icon>;
const Menu = (props: IconProps) => <Icon {...props}><path d="M4 5h16M4 12h16M4 19h16" /></Icon>;
const MessageCircle = (props: IconProps) => <Icon {...props}><path d="M21 15a4 4 0 0 1-4 4H8l-5 3 1.7-5.1A8 8 0 1 1 21 15Z" /></Icon>;
const ShieldCheck = (props: IconProps) => <Icon {...props}><path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3v8Z" /><path d="m9 12 2 2 4-4" /></Icon>;
const Users = (props: IconProps) => <Icon {...props}><circle cx="9" cy="7" r="4" /><path d="M16 3.2a4 4 0 0 1 0 7.6M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M19 15.2A4 4 0 0 1 22 19v2" /></Icon>;
const X = (props: IconProps) => <Icon {...props}><path d="M18 6 6 18M6 6l12 12" /></Icon>;

type Plan = "1" | "4" | "5" | "unknown";
const WHATSAPP_NUMBER = "";

const inclusions = [
  { title: "3 noites de alojamento privado", text: "Estadia seleccionada de 12 a 15 de Fevereiro numa propriedade reservada para o grupo." },
  { title: "Jantar de São Valentim com chef", text: "Menu especial, serviço à mesa, bartender, decoração cuidada e música ao vivo." },
  { title: "Aventura 4×4 & passeio de barco", text: "Percurso guiado e saída de barco / ocean safari com operadores licenciados." },
  { title: "Passeio a cavalo ao pôr do sol", text: "Experiência guiada na praia no dia 14, ajustada ao ritmo do casal." },
  { title: "Conexão na praia", text: "Sessão matinal orientada de yoga, respiração ou dinâmica a dois à beira-mar." },
  { title: "Gastronomia & welcome kit", text: "Welcome drinks, jantar de abertura, 3 pequenos-almoços, frutas, snacks, água e gelo." },
  { title: "Transfers locais incluídos", text: "Transporte terrestre local necessário para as actividades previstas no programa." },
  { title: "Apoio operacional dedicado", text: "Equipa Leolindo no local para coordenar segurança, horários, fornecedores e privacidade." },
];

const itinerary = [
  { date: "12 Fev", day: "Sexta", title: "Chegada & acolhimento", text: "Check-in a partir das 16h00, welcome kits, drinks de boas-vindas e jantar especial de abertura às 20h30." },
  { date: "13 Fev", day: "Sábado", title: "Conexão & aventura", text: "Sessão de conexão na praia, pequeno-almoço, expedição 4×4, passeio de barco e tarde livre para descansar." },
  { date: "14 Fev", day: "Domingo", title: "A grande celebração", text: "Manhã livre a dois, passeio a cavalo ao pôr do sol e jantar de São Valentim com chef e música ao vivo." },
  { date: "15 Fev", day: "Segunda", title: "Despedida", text: "Pequeno-almoço tranquilo, tempo para as últimas fotografias e check-out sem pressa." },
];

const plans = [
  { id: "1" as Plan, eyebrow: "Escapadinha a dois", title: "1 casal", description: "Para quem procura uma experiência intimista, com cada detalhe coordenado.", price: "114.500 MZN", per: "por casal", badge: "", cta: "Solicitar proposta & reservar", whatsapp: "Olá! Vi o Valentine's Escape 2027 para 1 casal (114.500 MZN) e gostaria de saber mais detalhes." },
  { id: "4" as Plan, eyebrow: "Grupo de amigos", title: "4 casais", description: "Vocês e três casais próximos partilham uma edição íntima com uma condição especial.", price: "410.800 MZN", per: "total · 102.700 MZN por casal", badge: "Poupança conjunta de 47.200 MZN", cta: "Reservar para 4 casais", whatsapp: "Olá! Tenho interesse no pacote de 4 casais com desconto para o Valentine's Escape 2027." },
  { id: "5" as Plan, eyebrow: "Privatização total", title: "5 casais", description: "A casa fica reservada para o vosso círculo, sem outros participantes na experiência.", price: "478.000 MZN", per: "total · 95.600 MZN por casal", badge: "100% privada · poupança de 94.500 MZN", cta: "Privatizar para 5 casais", whatsapp: "Olá! Queremos saber como funciona a privatização total para 5 casais no Valentine's Escape 2027." },
];

const faqs = [
  ["Preciso pagar para receber a proposta?", "Não. Manifestar interesse permite receber o dossier e conversar com a equipa. A reserva só avança depois de validar a proposta, o contrato e a propriedade."],
  ["Como é confirmado o evento?", "A edição é confirmada com o mínimo de três casais inscritos. O contrato define a data de confirmação, os critérios e o procedimento aplicável caso o mínimo não seja atingido."],
  ["E se uma actividade não puder acontecer?", "Condições meteorológicas e segurança podem exigir nova janela ou substituição por uma experiência comparável. O procedimento estará definido no contrato."],
  ["O transporte até Bilene está incluído?", "Os transfers locais necessários para as actividades do programa estão incluídos. A viagem entre a cidade de origem e Bilene não está incluída."],
  ["Como funciona o reembolso?", "Os casos elegíveis, prazos e método de devolução são definidos no contrato antes do primeiro pagamento. Cada pagamento recebe uma referência e confirmação formal."],
];

function whatsappHref(message: string) {
  const destination = WHATSAPP_NUMBER ? `/${WHATSAPP_NUMBER}` : "";
  return `https://wa.me${destination}?text=${encodeURIComponent(message)}`;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedPlan, setSelectedPlan] = useState<Plan>("1");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{ reference: string } | null>(null);
  const [error, setError] = useState("");
  const [showMobileCta, setShowMobileCta] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const next = window.scrollY > 560;
        setShowMobileCta((current) => current === next ? current : next);
        frame = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); };
  }, []);

  function choosePlan(plan: Plan) {
    setSelectedPlan(plan);
    const dataLayer = (window as Window & { dataLayer?: Record<string, string>[] }).dataLayer;
    dataLayer?.push({ event: "InitiateCheckout", package: plan });
    window.dispatchEvent(new CustomEvent("leolindo:InitiateCheckout", { detail: { package: plan } }));
    document.querySelector("#interesse")?.scrollIntoView({ behavior: "smooth" });
  }

  async function submitInterest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSubmitting(true); setError("");
    const form = event.currentTarget;
    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form).entries())) });
      const result = (await response.json()) as { reference?: string; error?: string };
      if (!response.ok || !result.reference) throw new Error(result.error || "Não foi possível enviar o pedido.");
      setSuccess({ reference: result.reference }); form.reset();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Não foi possível enviar o pedido."); }
    finally { setSubmitting(false); }
  }

  return (
    <main>
      <nav className="nav-shell" aria-label="Navegação principal">
        <a className="brand" href="#top" aria-label="Leolindo — início"><img src="/assets/leolindo-logo.png" alt="Leolindo Produção, Eventos & Serviços" width="1000" height="467" decoding="async" /></a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#incluido" onClick={() => setMenuOpen(false)}>Incluído</a><a href="#programa" onClick={() => setMenuOpen(false)}>Programa</a><a href="#investimento" onClick={() => setMenuOpen(false)}>Investimento</a><a href="#confianca" onClick={() => setMenuOpen(false)}>Confiança</a>
        </div>
        <a className="nav-cta" href="#investimento">Ver opções</a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      </nav>

      <section className="hero" id="top">
        <img className="hero-photo" src="/assets/bilene-valentines-hero.webp" alt="Casal junto à lagoa ao pôr do sol, numa representação editorial da experiência" width="1080" height="1350" fetchPriority="high" decoding="async" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="hero-kicker">Valentine’s Escape · Bilene</p>
          <h1>Tempo a dois,<br /><em>à beira da lagoa.</em></h1>
          <p className="hero-lead">Três noites de privacidade, gastronomia e experiências cuidadosamente coordenadas para apenas cinco casais.</p>
          <div className="hero-actions"><a className="button primary" href="#programa">Conhecer a experiência</a><a className="text-link" href="#investimento">Ver investimento</a></div>
          <div className="hero-meta"><span>12–15 Fevereiro 2027</span><span>Bilene, Moçambique</span><span>5 casais</span></div>
        </div>
        <p className="image-note">Imagem editorial da experiência</p>
      </section>

      <section className="intro-strip" aria-label="Informação essencial">
        <p>Uma edição íntima, desenhada para que a logística desapareça e reste apenas o tempo de estarem juntos.</p>
        <div className="intro-facts"><span><MapPin />Bilene</span><span><CalendarDays />3 noites</span><span><Users />5 casais</span><span><LockKeyhole />Contrato prévio</span></div>
      </section>

      <section className="included section-pad" id="incluido">
        <header className="section-title reveal"><span>Tudo coordenado</span><h2>Tudo pensado para vocês dois.<br /><em>Sem correr atrás da logística.</em></h2><p>Do check-in ao último pequeno-almoço, cada detalhe foi desenhado para máxima conexão, conforto e tranquilidade.</p></header>
        <div className="inclusion-grid">
          {inclusions.map(({ title, text }, index) => <article className="inclusion-card reveal" key={title} style={{ transitionDelay: `${(index % 2) * 55}ms` }}><span className="inclusion-mark" aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></article>)}
        </div>
        <aside className="transparency-note reveal"><CircleAlert /><p><strong>Para planear sem surpresas:</strong> não estão incluídos o transporte entre a cidade de origem e Bilene, almoço/jantar do dia 13, almoço do dia 14, bebidas premium fora do menu e fotografia privada. Estes itens só serão adicionados se forem solicitados.</p></aside>
      </section>

      <section className="program section-pad" id="programa">
        <div className="program-head reveal"><span>O ritmo da experiência</span><h2>Quatro dias desenhados <em>sem pressas.</em></h2><p>A programação protege os momentos principais e deixa espaço real para descansarem e estarem juntos.</p></div>
        <div className="itinerary">{itinerary.map((item, index) => <article className="day-row reveal" key={item.date}><div className="day-number">{index + 1}</div><div className="day-date"><strong>{item.date}</strong><span>{item.day}</span></div><div className="day-copy"><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div>
        <p className="schedule-note">O horário final pode ser ajustado às condições meteorológicas e de segurança, mantendo o valor e a intenção da experiência.</p>
      </section>

      <section className="dinner-feature" aria-label="Jantar de São Valentim">
        <img src="/assets/valentines-dinner-evening.webp" alt="Casal num jantar intimista à luz das velas junto à lagoa" width="1600" height="818" loading="lazy" decoding="async" />
        <div className="dinner-shade" />
        <div className="dinner-copy reveal"><span>A noite de 14 de Fevereiro</span><h2>Uma celebração depois do pôr do sol.</h2><p>Um jantar de São Valentim com chef, serviço à mesa, bartender, música ao vivo e uma atmosfera pensada para a ocasião.</p><small>Imagem editorial da experiência</small></div>
      </section>

      <section className="scarcity" aria-label="Disponibilidade limitada">
        <div className="scarcity-lock"><LockKeyhole /></div><div><span>Disponibilidade real</span><h2>Apenas 5 vagas. Não abriremos lugares extra.</h2></div><p>Para preservar o serviço e a intimidade, a edição fecha ao atingir cinco casais. O evento é confirmado com o mínimo de três casais inscritos.</p>
      </section>

      <section className="pricing section-pad" id="investimento">
        <header className="section-title reveal"><span>Investimento transparente</span><h2>Escolham como querem <em>celebrar.</em></h2><p>Valores claros, contrato formal e pagamento faseado. O primeiro clique apenas solicita a proposta — não efectua cobrança.</p></header>
        <div className="payment-line reveal"><span>Plano de pagamento</span><strong>50% na reserva</strong><i /><strong>25% até 15 Dez 2026</strong><i /><strong>25% até 29 Jan 2027</strong></div>
        <div className="plan-grid">
          {plans.map((plan, index) => <article className={`plan-card reveal ${plan.id === "5" ? "featured" : ""}`} key={plan.id} style={{ transitionDelay: `${index * 70}ms` }}>
            <div className="plan-intro">
              <div className={`plan-badge ${plan.badge ? "" : "empty"}`} aria-hidden={!plan.badge}>{plan.badge || "Espaço reservado"}</div>
              <span className="plan-eyebrow">{plan.eyebrow}</span><h3>{plan.title}</h3><p>{plan.description}</p>
            </div>
            <div className="plan-actions">
              <div className="price"><strong>{plan.price}</strong><span>{plan.per}</span></div>
              <button className="button primary full" type="button" onClick={() => choosePlan(plan.id)}>{plan.cta}</button>
              <a className="whatsapp-link" href={whatsappHref(plan.whatsapp)} target="_blank" rel="noreferrer"><MessageCircle size={18} />{plan.id === "1" ? "Tirar dúvidas no WhatsApp" : plan.id === "4" ? "Falar sobre grupo" : "Consultar privatização"}</a>
            </div>
          </article>)}
        </div>
        <p className="group-rule">Os benefícios de grupo aplicam-se apenas a reservas conjuntas do mesmo grupo e não são retroactivos.</p>
      </section>

      <section className="trust section-pad" id="confianca">
        <div className="trust-heading reveal"><span>O compromisso Leolindo</span><h2>A confiança <em>faz parte do Experiência.</em></h2><p>Num pacote premium, contrato, provas da propriedade, mecanismo de reembolso e rasto profissional de pagamento não são detalhes administrativos. São parte da experiência.</p></div>
        <div className="trust-layout">
          <article className="evidence-card reveal"><div className="evidence-icon"><ShieldCheck /></div><h3>Sem fotografias falsas. Sem promessas vagas.</h3><p>Antes de qualquer pagamento, o casal recebe o dossier com o nome verificável da propriedade, fotografias actuais, vídeo contínuo, configuração dos quartos e informação dos operadores.</p><div className="property-status"><span className="status-dot" /><div><strong>Propriedade em validação final</strong><small>A prova específica será entregue antes da reserva.</small></div></div></article>
          <article className="process-card reveal"><span>Um processo simples</span><ol><li><b>01</b><div><strong>Recepção do dossier</strong><p>Informação completa e verificável.</p></div></li><li><b>02</b><div><strong>Conversa de qualificação</strong><p>Perguntas, expectativas e adequação.</p></div></li><li><b>03</b><div><strong>Contrato formal</strong><p>Termos, inclusões e política de reembolso.</p></div></li><li><b>04</b><div><strong>Pagamento com recibo</strong><p>Canal formal, referência e confirmação.</p></div></li></ol></article>
        </div>
      </section>

      <section className="faq section-pad" id="duvidas">
        <div className="faq-heading reveal"><span>Perguntas honestas</span><h2>Decidir bem também faz parte da experiência.</h2></div>
        <div className="faq-list reveal">{faqs.map(([question, answer], index) => <article className={openFaq === index ? "open" : ""} key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{question}</span><ChevronDown /></button><div className="faq-answer"><p>{answer}</p></div></article>)}</div>
      </section>

      <section className="interest section-pad" id="interesse">
        <div className="interest-copy reveal"><span>Pedido de proposta</span><h2>O próximo passo <em>não é pagar.</em></h2><p>É receber o dossier, conversar com a equipa e confirmar se esta edição faz sentido para a vossa relação.</p><div className="no-payment"><LockKeyhole /><div><strong>Sem pagamento agora</strong><small>O pedido não cria uma reserva nem obrigação financeira.</small></div></div></div>
        <form className="lead-form reveal" onSubmit={submitInterest}>
          <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label><span>Nome do casal *</span><input name="coupleName" required minLength={3} placeholder="Ex.: Amélia & Carlos" /></label>
          <div className="field-row"><label><span>WhatsApp *</span><input name="whatsapp" required inputMode="tel" placeholder="+258 84 000 0000" /></label><label><span>E-mail</span><input name="email" type="email" placeholder="nome@email.com" /></label></div>
          <label><span>Opção que querem conhecer</span><select name="groupSize" value={selectedPlan} onChange={(event) => setSelectedPlan(event.target.value as Plan)}><option value="1">Escapadinha a dois — 1 casal</option><option value="4">Grupo de amigos — 4 casais</option><option value="5">Privatização total — 5 casais</option><option value="unknown">Ainda não sabemos</option></select></label>
          <label><span>O que mais vos atrai?</span><select name="motivation" defaultValue="reconnection"><option value="reconnection">Tempo e reconexão a dois</option><option value="celebration">Celebrar uma data importante</option><option value="experiences">As experiências e actividades</option><option value="privacy">Privacidade e curadoria</option><option value="group">Viver a experiência com amigos</option></select></label>
          <label className="consent"><input name="consent" type="checkbox" value="yes" required /><span>Autorizo a Leolindo a contactar-me sobre esta experiência. Os meus dados não serão partilhados para outros fins.</span></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          {success ? <div className="form-success" role="status"><Check /><div><strong>Pedido recebido.</strong><p>Referência: {success.reference}. A equipa poderá agora partilhar os detalhes.</p></div></div> : <button className="button primary full" type="submit" disabled={submitting}>{submitting ? "A enviar…" : "Tenho interesse — receber proposta"}</button>}
          <small>Não solicitamos dados bancários nem fazemos cobranças neste formulário.</small>
        </form>
      </section>

      <footer><img src="/assets/leolindo-logo.png" alt="Leolindo" width="1000" height="467" loading="lazy" decoding="async" /><p>Produção, eventos & serviços — experiências com intenção e execução responsável.</p><span>Valentine’s Escape 2027 · Bilene · @leolindo_servicos</span></footer>
      <div className={`mobile-sticky ${showMobileCta ? "visible" : ""}`}><div><strong>114.500 MZN</strong><span>por casal · 5 vagas</span></div><a href={whatsappHref("Olá! Vi o Valentine's Escape 2027 (114.500 MZN por casal) e gostaria de receber os detalhes.")} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp</a></div>
    </main>
  );
}
