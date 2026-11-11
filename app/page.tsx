"use client";

import {
  ArrowRight, CalendarDays, Car, Check, ChevronDown, CircleAlert, FileCheck2,
  GlassWater, Heart, House, LockKeyhole, MapPin, Menu, MessageCircle, Music2,
  ShieldCheck, Ship, Sun, Users, Utensils, X,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

type Plan = "1" | "4" | "5" | "unknown";
const WHATSAPP_NUMBER = "";

const inclusions = [
  { icon: House, title: "3 noites de alojamento privado", text: "Estadia seleccionada de 12 a 15 de Fevereiro numa propriedade reservada para o grupo.", tone: "sand" },
  { icon: Utensils, title: "Jantar de São Valentim com chef", text: "Menu especial, serviço à mesa, bartender, decoração cuidada e música ao vivo.", tone: "rose" },
  { icon: Car, title: "Aventura 4×4 & passeio de barco", text: "Percurso guiado e saída de barco / ocean safari com operadores licenciados.", tone: "lagoon" },
  { icon: Sun, title: "Passeio a cavalo ao pôr do sol", text: "Experiência guiada na praia no dia 14, ajustada ao ritmo do casal.", tone: "sunset" },
  { icon: Heart, title: "Conexão na praia", text: "Sessão matinal orientada de yoga, respiração ou dinâmica a dois à beira-mar.", tone: "paper" },
  { icon: GlassWater, title: "Gastronomia & welcome kit", text: "Welcome drinks, jantar de abertura, 3 pequenos-almoços, frutas, snacks, água e gelo.", tone: "paper" },
  { icon: Ship, title: "Transfers locais incluídos", text: "Transporte terrestre local necessário para as actividades previstas no programa.", tone: "paper" },
  { icon: ShieldCheck, title: "Apoio operacional dedicado", text: "Equipa Leolindo no local para coordenar segurança, horários, fornecedores e privacidade.", tone: "paper" },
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
  ["As imagens da casa são reais?", "A imagem principal é editorial e está identificada como tal. Antes de qualquer pagamento, receberá o nome verificável da propriedade, fotografias actuais, vídeo contínuo, configuração dos quartos e contacto de gestão."],
  ["Preciso pagar para receber a proposta?", "Não. Manifestar interesse permite receber o dossier e conversar com a equipa. A reserva só avança depois de validar a proposta, o contrato e a propriedade."],
  ["Como é confirmado o evento?", "A edição é confirmada com o mínimo de três casais inscritos. O contrato define a data de confirmação, os critérios e o procedimento aplicável caso o mínimo não seja atingido."],
  ["E se uma actividade não puder acontecer?", "Condições meteorológicas e segurança podem exigir nova janela ou substituição por uma experiência comparável. O procedimento estará definido no contrato."],
  ["O transporte até Bilene está incluído?", "Não. A viagem entre a cidade de origem e Bilene não está incluída. Os transfers locais necessários para as actividades do programa estão incluídos."],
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
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
    const onScroll = () => setShowMobileCta(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { reveal.disconnect(); window.removeEventListener("scroll", onScroll); };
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
        <a className="brand" href="#top" aria-label="Leolindo — início"><img src="/assets/leolindo-logo.png" alt="Leolindo Produção, Eventos & Serviços" /></a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#incluido" onClick={() => setMenuOpen(false)}>Incluído</a><a href="#programa" onClick={() => setMenuOpen(false)}>Programa</a><a href="#investimento" onClick={() => setMenuOpen(false)}>Investimento</a><a href="#confianca" onClick={() => setMenuOpen(false)}>Confiança</a>
        </div>
        <a className="nav-cta" href="#investimento">Ver opções <ArrowRight size={16} /></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      </nav>

      <section className="hero" id="top">
        <img className="hero-photo" src="/assets/bilene-valentines-hero.png" alt="Casal junto à lagoa ao pôr do sol, numa representação editorial da experiência" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="limited-badge"><span className="pulse" /> Edição privada · limitada a apenas 5 casais</div>
          <p className="hero-date"><CalendarDays size={17} /> Bilene · 12–15 de Fevereiro de 2027</p>
          <h1>3 noites de privacidade à beira-mar: <em>jantar com chef, passeio a cavalo e aventura 4×4 a dois.</em></h1>
          <p className="hero-lead">De 12 a 15 de Fevereiro de 2027. Uma escapadinha íntima com tudo coordenado para celebrarem o amor com tempo, intenção e zero preocupações.</p>
          <div className="hero-actions"><a className="button primary" href="#programa">Ver programa & investimento <ArrowRight size={19} /></a><span><FileCheck2 size={17} /> Contrato e dossier verificável</span></div>
          <p className="hero-assurance">Organização formal · Leolindo Limitada</p>
        </div>
        <p className="image-note">Ambiente ilustrativo da experiência — não representa a propriedade</p>
      </section>

      <section className="intro-strip" aria-label="Informação essencial">
        <div><MapPin /><span>Bilene</span></div><div><CalendarDays /><span>3 noites</span></div><div><Users /><span>Apenas 5 casais</span></div><div><LockKeyhole /><span>Contrato antes de pagar</span></div>
      </section>

      <section className="included section-pad" id="incluido">
        <header className="section-title reveal"><span>01 · Tudo coordenado</span><h2>Tudo pensado para vocês dois.<br /><em>Sem correr atrás da logística.</em></h2><p>Do check-in ao último pequeno-almoço, cada detalhe foi desenhado para máxima conexão, conforto e tranquilidade.</p></header>
        <div className="inclusion-grid">
          {inclusions.map(({ icon: Icon, title, text, tone }, index) => <article className={`inclusion-card ${tone} reveal`} key={title} style={{ transitionDelay: `${(index % 4) * 55}ms` }}><div className="card-index">0{index + 1}</div><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}
        </div>
        <aside className="transparency-note reveal"><CircleAlert /><p><strong>Para planear sem surpresas:</strong> não estão incluídos o transporte entre a cidade de origem e Bilene, almoço/jantar do dia 13, almoço do dia 14, bebidas premium fora do menu e fotografia privada. Estes itens só serão adicionados se forem solicitados.</p></aside>
      </section>

      <section className="program section-pad" id="programa">
        <div className="program-head reveal"><span>02 · O ritmo da experiência</span><h2>Quatro dias desenhados <em>sem pressas.</em></h2><p>A programação protege os momentos principais e deixa espaço real para descansarem e estarem juntos.</p></div>
        <div className="itinerary">{itinerary.map((item, index) => <article className="day-row reveal" key={item.date}><div className="day-number">{index + 1}</div><div className="day-date"><strong>{item.date}</strong><span>{item.day}</span></div><div className="day-copy"><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div>
        <p className="schedule-note">O horário final pode ser ajustado às condições meteorológicas e de segurança, mantendo o valor e a intenção da experiência.</p>
      </section>

      <section className="scarcity" aria-label="Disponibilidade limitada">
        <div className="scarcity-lock"><LockKeyhole /></div><div><span>Disponibilidade real</span><h2>Apenas 5 vagas. Não abriremos lugares extra.</h2></div><p>Para preservar o serviço e a intimidade, a edição fecha ao atingir cinco casais. O evento é confirmado com o mínimo de três casais inscritos.</p>
      </section>

      <section className="pricing section-pad" id="investimento">
        <header className="section-title reveal"><span>03 · Investimento transparente</span><h2>Escolham como querem <em>celebrar.</em></h2><p>Valores claros, contrato formal e pagamento faseado. O primeiro clique apenas solicita a proposta — não efectua cobrança.</p></header>
        <div className="payment-line reveal"><span>Plano de pagamento</span><strong>50% na reserva</strong><i /><strong>25% até 15 Dez 2026</strong><i /><strong>25% até 29 Jan 2027</strong></div>
        <div className="plan-grid">
          {plans.map((plan, index) => <article className={`plan-card reveal ${plan.id === "5" ? "featured" : ""}`} key={plan.id} style={{ transitionDelay: `${index * 70}ms` }}>
            {plan.badge && <div className="plan-badge">{plan.badge}</div>}<span className="plan-eyebrow">{plan.eyebrow}</span><h3>{plan.title}</h3><p>{plan.description}</p><div className="price"><strong>{plan.price}</strong><span>{plan.per}</span></div>
            <button className="button primary full" type="button" onClick={() => choosePlan(plan.id)}>{plan.cta} <ArrowRight size={18} /></button>
            <a className="whatsapp-link" href={whatsappHref(plan.whatsapp)} target="_blank" rel="noreferrer"><MessageCircle size={18} />{plan.id === "1" ? "Tirar dúvidas no WhatsApp" : plan.id === "4" ? "Falar sobre grupo" : "Consultar privatização"}</a>
          </article>)}
        </div>
        <p className="group-rule">Os benefícios de grupo aplicam-se apenas a reservas conjuntas do mesmo grupo e não são retroactivos.</p>
      </section>

      <section className="trust section-pad" id="confianca">
        <div className="trust-heading reveal"><span>04 · O compromisso Leolindo</span><h2>A confiança não vem depois da venda. <em>Faz parte do produto.</em></h2><p>Num pacote premium, contrato, provas da propriedade, mecanismo de reembolso e rasto profissional de pagamento não são detalhes administrativos. São parte da experiência.</p></div>
        <div className="trust-layout">
          <article className="evidence-card reveal"><div className="evidence-icon"><ShieldCheck /></div><h3>Sem fotografias falsas. Sem promessas vagas.</h3><p>Antes de qualquer pagamento, o casal recebe o dossier com o nome verificável da propriedade, fotografias actuais, vídeo contínuo, plano de energia e água, configuração dos quartos e informação dos operadores.</p><div className="property-status"><span className="status-dot" /><div><strong>Propriedade em validação final</strong><small>A prova específica será entregue antes da reserva.</small></div></div></article>
          <article className="process-card reveal"><span>Um processo simples</span><ol><li><b>01</b><div><strong>Recepção do dossier</strong><p>Informação completa e verificável.</p></div></li><li><b>02</b><div><strong>Conversa de qualificação</strong><p>Perguntas, expectativas e adequação.</p></div></li><li><b>03</b><div><strong>Contrato formal</strong><p>Termos, inclusões e política de reembolso.</p></div></li><li><b>04</b><div><strong>Pagamento com recibo</strong><p>Canal formal, referência e confirmação.</p></div></li></ol></article>
        </div>
        <div className="testimony-policy reveal"><Music2 /><div><strong>Sobre avaliações de clientes</strong><p>Não publicamos depoimentos genéricos ou atribuídos a pessoas fictícias. Avaliações reais de eventos anteriores serão acrescentadas apenas com confirmação e autorização dos clientes.</p></div></div>
      </section>

      <section className="faq section-pad" id="duvidas">
        <div className="faq-heading reveal"><span>05 · Perguntas honestas</span><h2>Decidir bem também faz parte da experiência.</h2></div>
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
          {success ? <div className="form-success" role="status"><Check /><div><strong>Pedido recebido.</strong><p>Referência: {success.reference}. A equipa poderá agora partilhar os detalhes.</p></div></div> : <button className="button primary full" type="submit" disabled={submitting}>{submitting ? "A enviar…" : "Tenho interesse — receber proposta"}<ArrowRight /></button>}
          <small>Não solicitamos dados bancários nem fazemos cobranças neste formulário.</small>
        </form>
      </section>

      <footer><img src="/assets/leolindo-logo.png" alt="Leolindo" /><p>Produção, eventos & serviços — experiências com intenção e execução responsável.</p><span>Valentine’s Escape 2027 · Bilene · @leolindo_servicos</span></footer>
      <div className={`mobile-sticky ${showMobileCta ? "visible" : ""}`}><div><strong>114.500 MZN</strong><span>por casal · 5 vagas</span></div><a href={whatsappHref("Olá! Vi o Valentine's Escape 2027 (114.500 MZN por casal) e gostaria de receber os detalhes.")} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp</a></div>
    </main>
  );
}
