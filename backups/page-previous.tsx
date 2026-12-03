"use client";

import {
  ArrowRight,
  Check,
  ChevronDown,
  FileCheck2,
  LockKeyhole,
  MapPinCheck,
  Menu,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

const experiences = [
  ["12 Fev", "Chegar sem pressa", "Recepção personalizada, welcome drinks, jantar de boas-vindas e tempo para pousar o mundo lá fora."],
  ["13 Fev", "Reconectar e explorar", "Momento de casal na praia, pequeno-almoço, experiência 4×4, barco e liberdade para viver Bilene ao vosso ritmo."],
  ["14 Fev", "Celebrar com intenção", "Tempo a dois, passeio a cavalo ao pôr do sol e um jantar de São Valentim com chef e música ao vivo."],
  ["15 Fev", "Levar o momento convosco", "Pequeno-almoço de despedida, fotografias, últimos instantes de tranquilidade e check-out."],
];

const trustPillars = [
  {
    icon: FileCheck2,
    title: "Contrato antes do pagamento",
    text: "Preço, inclusões, exclusões, datas, responsabilidades e política de cancelamento apresentados por escrito.",
  },
  {
    icon: MapPinCheck,
    title: "Provas autênticas da propriedade",
    text: "Nome e localização verificáveis, fotografias actuais, vídeo contínuo, quartos, comodidades e contacto do gestor.",
  },
  {
    icon: ShieldCheck,
    title: "Mecanismo de reembolso",
    text: "Se a organização não confirmar o evento nos termos do contrato, os valores elegíveis seguem a política de devolução acordada.",
  },
  {
    icon: ReceiptText,
    title: "Rasto profissional de pagamento",
    text: "Canal formal identificado, referência de reserva e confirmação ou recibo para cada pagamento.",
  },
];

const faqs = [
  ["As imagens da casa são reais?", "A imagem principal desta página é editorial. Antes de qualquer pagamento, receberá fotografias reais e actuais da propriedade, vídeo contínuo e elementos verificáveis. Nenhuma imagem de inspiração será apresentada como prova da casa."],
  ["Preciso pagar para receber os detalhes?", "Não. O primeiro passo é apenas manifestar interesse. Receberá os detalhes de reserva e terá uma conversa de qualificação antes de qualquer proposta, contrato ou pagamento."],
  ["Como sei que a experiência vai acontecer?", "O contrato define o mínimo de três casais, a data de confirmação e as obrigações da organização. A realização só é confirmada quando os requisitos contratuais forem cumpridos."],
  ["E se uma actividade não puder acontecer?", "Segurança vem primeiro. A actividade poderá ser reagendada, movida para outra janela ou substituída por uma experiência de valor comparável, conforme o contrato."],
  ["O transporte até Bilene está incluído?", "A viagem até Bilene não está incluída. Os transfers locais necessários para as actividades incluídas fazem parte do pacote. Opções adicionais poderão ser apresentadas separadamente."],
  ["Posso receber reembolso?", "Sim, nos casos e prazos previstos no contrato. As regras completas serão apresentadas antes do primeiro pagamento."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<{ reference: string } | null>(null);
  const [error, setError] = useState("");
  const [showMobileCta, setShowMobileCta] = useState(false);

  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
    const onScroll = () => setShowMobileCta(window.scrollY > 620);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      reveal.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  async function submitInterest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { reference?: string; error?: string };
      if (!response.ok || !result.reference) throw new Error(result.error || "Não foi possível enviar o pedido.");
      setSuccess({ reference: result.reference });
      form.reset();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Não foi possível enviar o pedido.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <nav className="nav-shell" aria-label="Navegação principal">
        <a className="brand" href="#top" aria-label="Leolindo — início">
          <img src="/assets/leolindo-logo.png" alt="Leolindo Produção, Eventos & Serviços" />
        </a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#experiencia" onClick={() => setMenuOpen(false)}>A experiência</a>
          <a href="#confianca" onClick={() => setMenuOpen(false)}>Como protegemos a reserva</a>
          <a href="#duvidas" onClick={() => setMenuOpen(false)}>Dúvidas</a>
        </div>
        <a className="button button-small desktop-cta" href="#interesse">Receber detalhes <ArrowRight size={16} /></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero" id="top">
        <img className="hero-photo" src="/assets/bilene-valentines-hero.png" alt="Casal numa composição editorial inspirada na lagoa de Bilene ao pôr do sol" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="kicker">Bilene · 12–15 Fevereiro 2027</span>
          <h1>O amor não precisa de mais uma prenda.<br /><em>Precisa de tempo.</em></h1>
          <p className="hero-lead">Três noites privadas para se afastarem do ruído, voltarem a escolher-se e criarem uma memória que a rotina não consegue oferecer.</p>
          <div className="hero-actions">
            <a className="button" href="#interesse">Quero receber os detalhes <ArrowRight size={19} /></a>
            <span><LockKeyhole size={16} /> Sem pagamento nesta fase</span>
          </div>
        </div>
        <div className="edition-card"><span>Edição limitada</span><strong>Apenas 5 casais</strong><small>Experiência privada</small></div>
        <p className="image-note">Imagem editorial inspirada em Bilene</p>
      </section>

      <section className="fact-strip" aria-label="Informação essencial">
        <div><small>Destino</small><strong>Bilene</strong></div>
        <div><small>Duração</small><strong>3 noites</strong></div>
        <div><small>Formato</small><strong>5 casais</strong></div>
        <div><small>Investimento</small><strong>114.500 MZN / casal</strong></div>
      </section>

      <section className="meaning section-pad reveal">
        <div className="section-heading">
          <span className="kicker dark">Porquê esta experiência</span>
          <h2>Há relações que não precisam de ser salvas.<br />Precisam de ser <em>priorizadas.</em></h2>
        </div>
        <div className="meaning-copy">
          <p>Entre trabalho, responsabilidades e dias que passam depressa, o tempo verdadeiramente presente torna-se raro. O Valentine’s Escape foi concebido para criar esse espaço — sem terem de coordenar cada reserva, fornecedor ou detalhe.</p>
          <blockquote>“Não é fugir da vida. É regressar à relação com mais atenção.”</blockquote>
        </div>
      </section>

      <section className="experience section-pad" id="experiencia">
        <div className="section-heading reveal">
          <span className="kicker">Uma celebração com ritmo</span>
          <h2>Tempo para aventura.<br />Tempo para silêncio.<br /><em>Tempo para os dois.</em></h2>
        </div>
        <div className="timeline">
          {experiences.map(([day, title, text], index) => (
            <article className="timeline-item reveal" key={day} style={{ transitionDelay: `${index * 70}ms` }}>
              <span>{day}</span><div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
        <p className="schedule-note">A sequência final poderá ser ajustada às condições meteorológicas e de segurança, preservando a qualidade da experiência.</p>
      </section>

      <section className="included section-pad">
        <div className="included-intro reveal">
          <span className="kicker dark">Tudo pensado. Nada excessivo.</span>
          <h2>O luxo aqui é não terem de organizar.</h2>
          <p>Da chegada ao pequeno-almoço de despedida, os momentos essenciais são coordenados para que a atenção fique onde deve estar: um no outro.</p>
        </div>
        <div className="included-grid reveal">
          {[
            "3 noites de alojamento seleccionado",
            "Welcome drinks e jantar de boas-vindas",
            "3 pequenos-almoços, água, fruta e snacks",
            "Experiência 4×4 e passeio de barco",
            "Passeio a cavalo ao pôr do sol",
            "Actividade de conexão na praia",
            "Jantar de São Valentim com chef dedicado",
            "Serviço à mesa, decoração e música ao vivo",
            "Transfers locais para actividades incluídas",
            "Coordenação e apoio durante a experiência",
          ].map((item) => <div key={item}><Check size={17} /><span>{item}</span></div>)}
        </div>
      </section>

      <section className="trust section-pad" id="confianca">
        <div className="section-heading reveal">
          <span className="kicker">Confiança faz parte da experiência</span>
          <h2>Num pacote premium, segurança não é burocracia.<br /><em>É parte do produto.</em></h2>
          <p className="section-lead">A experiência começa antes de chegarem a Bilene: com informação verificável, compromissos escritos e um processo de pagamento que deixa um rasto claro.</p>
        </div>
        <div className="trust-grid">
          {trustPillars.map(({ icon: Icon, title, text }, index) => (
            <article className="trust-card reveal" key={title} style={{ transitionDelay: `${index * 80}ms` }}>
              <Icon size={25} /><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
        <div className="property-status reveal">
          <div><span className="status-dot" /><strong>Propriedade em validação final</strong></div>
          <p>Não lhe pediremos que confie apenas numa fotografia bonita. O pacote verificável da propriedade será apresentado antes do pagamento: localização, imagens reais, vídeo, configuração dos quartos, comodidades e contacto de gestão.</p>
        </div>
      </section>

      <section className="investment section-pad">
        <div className="investment-copy reveal">
          <span className="kicker dark">O investimento</span>
          <h2>114.500 MZN <small>por casal</small></h2>
          <p>Inclui três noites e a curadoria completa da experiência. Não é apenas o custo de uma estadia; é o valor de tempo protegido, execução cuidada e segurança documentada.</p>
          <div className="group-benefits">
            <div><span>4 casais reservando juntos</span><strong>47.200 MZN</strong><small>de benefício conjunto</small></div>
            <div><span>5 casais reservando juntos</span><strong>94.500 MZN</strong><small>de benefício conjunto</small></div>
          </div>
        </div>
        <div className="next-step-card reveal">
          <Sparkles size={30} />
          <h3>O próximo passo não é pagar.</h3>
          <p>É perceber se esta experiência faz sentido para os dois e receber elementos suficientes para decidir com confiança.</p>
          <ol>
            <li><span>1</span>Manifeste interesse</li>
            <li><span>2</span>Receba os detalhes de reserva</li>
            <li><span>3</span>Valide a propriedade e o contrato</li>
            <li><span>4</span>Decida sem pressão</li>
          </ol>
          <a className="button full" href="#interesse">Quero conhecer o processo <ArrowRight size={18} /></a>
        </div>
      </section>

      <section className="faq section-pad" id="duvidas">
        <div className="section-heading reveal">
          <span className="kicker dark">Perguntas importantes</span>
          <h2>Confiança cresce quando as perguntas têm respostas claras.</h2>
        </div>
        <div className="faq-list reveal">
          {faqs.map(([question, answer], index) => (
            <article className={openFaq === index ? "open" : ""} key={question}>
              <button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}>
                <span>{question}</span><ChevronDown size={20} />
              </button>
              <div className="faq-answer"><p>{answer}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="interest section-pad" id="interesse">
        <div className="interest-copy reveal">
          <span className="kicker">Pedido de detalhes</span>
          <h2>Talvez esta seja a pausa que a vossa relação merece.</h2>
          <p>Deixe os seus dados para receber o processo de reserva, conversar com a equipa e validar os elementos da experiência.</p>
          <div className="no-payment"><LockKeyhole size={20} /><div><strong>Sem pagamento agora.</strong><span>Manifestar interesse não cria uma reserva nem obrigação financeira.</span></div></div>
        </div>

        <form className="lead-form reveal" onSubmit={submitInterest}>
          <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label><span>Nome do casal *</span><input name="coupleName" required minLength={3} placeholder="Ex.: Amélia & Carlos" /></label>
          <div className="field-row">
            <label><span>WhatsApp *</span><input name="whatsapp" required inputMode="tel" placeholder="+258 84 000 0000" /></label>
            <label><span>E-mail</span><input name="email" type="email" placeholder="nome@email.com" /></label>
          </div>
          <label><span>Como imaginam participar?</span><select name="groupSize" defaultValue="1"><option value="1">Apenas o nosso casal</option><option value="4">Com mais 3 casais amigos</option><option value="5">Com mais 4 casais amigos</option><option value="unknown">Ainda não sabemos</option></select></label>
          <label><span>O que mais vos atrai nesta experiência?</span><select name="motivation" defaultValue="reconnection"><option value="reconnection">Tempo e reconexão a dois</option><option value="celebration">Celebrar uma data importante</option><option value="experiences">As experiências e actividades</option><option value="privacy">Privacidade e curadoria</option><option value="group">Viver a experiência com amigos</option></select></label>
          <label className="consent"><input name="consent" type="checkbox" value="yes" required /><span>Autorizo a Leolindo a contactar-me sobre esta experiência. Os meus dados não serão utilizados para publicar imagens ou partilhados para outros fins.</span></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          {success ? (
            <div className="form-success" role="status"><Check size={24} /><div><strong>Interesse recebido.</strong><p>Referência: {success.reference}. A equipa poderá agora partilhar consigo os detalhes de reserva.</p></div></div>
          ) : (
            <button className="button full" type="submit" disabled={submitting}>{submitting ? "A enviar…" : "Tenho interesse — receber detalhes"}<ArrowRight size={18} /></button>
          )}
          <small>Este formulário não solicita dados bancários nem efectua qualquer cobrança.</small>
        </form>
      </section>

      <footer>
        <img src="/assets/leolindo-logo.png" alt="Leolindo" />
        <p>Momentos especiais, cuidadosamente coordenados.</p>
        <span>Valentine’s Escape 2027 · Bilene · @leolindo_servicos</span>
      </footer>
      <a className={`mobile-cta ${showMobileCta ? "visible" : ""}`} href="#interesse">Receber detalhes <ArrowRight size={17} /></a>
    </main>
  );
}
