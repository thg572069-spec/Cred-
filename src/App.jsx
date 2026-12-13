import { useState } from "react";
import {
  Home, CreditCard, Users, UserRound, Bell, Search, Moon,
  Headphones, Eye, EyeOff, Settings, Copy, ChevronRight,
  CalendarDays, ArrowLeftRight, ReceiptText, HandCoins,
  Gift, Wallet, QrCode, Send, FileText, CircleHelp,
  X, Check, Sparkles, ShieldCheck
} from "lucide-react";

const services = [
  { title: "Crédito parcelado", subtitle: "Consulte opções", icon: CalendarDays, color: "orange", tab: "Crédito" },
  { title: "Transferir", subtitle: "Pix demonstrativo", icon: ArrowLeftRight, color: "blue", tab: "Pix" },
  { title: "Extrato da conta", subtitle: "Veja movimentações", icon: ReceiptText, color: "green", tab: "Extrato" },
  { title: "Empréstimos", subtitle: "Consulte simulações", icon: HandCoins, color: "orange", tab: "Crédito" },
  { title: "Contratos", subtitle: "Seus documentos", icon: FileText, color: "blue", tab: "Contratos" },
  { title: "Cartão Cred+", subtitle: "Em breve", icon: CreditCard, color: "gray", tab: "Cartão", soon: true },
];

const movements = [
  { title: "Crédito demonstrativo", date: "Hoje • 10:42", amount: "+ R$ 250,00", type: "in" },
  { title: "Pagamento demonstrativo", date: "Ontem • 16:20", amount: "- R$ 89,90", type: "out" },
  { title: "Transferência demonstrativa", date: "12 dez • 09:15", amount: "- R$ 35,00", type: "out" },
];

export default function App() {
  const [tab, setTab] = useState("Início");
  const [modal, setModal] = useState("");
  const [visible, setVisible] = useState(true);
  const [notice, setNotice] = useState("");
  const [pixKey, setPixKey] = useState("");
  const [pixValue, setPixValue] = useState("");
  const [copied, setCopied] = useState(false);

  function notify(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3000);
  }

  function closeModal() {
    setModal("");
    setPixKey("");
    setPixValue("");
  }

  function copyAccount() {
    navigator.clipboard?.writeText("00012345-6");
    setCopied(true);
    notify("Número demonstrativo copiado!");
  }

  function submitPix(event) {
    event.preventDefault();
    closeModal();
    notify("Simulação concluída. Nenhum Pix foi enviado.");
  }

  function renderMovements() {
    return (
      <div className="movement-list">
        {movements.map((item, index) => (
          <div className="movement-row" key={index}>
            <div className={`movement-icon ${item.type}`}>
              {item.type === "in" ? <ArrowLeftRight /> : <Send />}
            </div>
            <div className="movement-info">
              <strong>{item.title}</strong>
              <span>{item.date}</span>
            </div>
            <strong className={`movement-value ${item.type}`}>{item.amount}</strong>
          </div>
        ))}
        <p className="demo-caption">Movimentações fictícias para demonstração.</p>
      </div>
    );
  }

  function renderPage() {
    if (tab === "Início") {
      return (
        <>
          <section className="account-card">
            <div className="account-title">
              <div className="account-heading">
                <h2>Carteira+</h2>
                <button onClick={() => setVisible(!visible)} aria-label="Mostrar saldo">
                  {visible ? <Eye /> : <EyeOff />}
                </button>
                <button onClick={() => setModal("settings")} aria-label="Configurações">
                  <Settings />
                </button>
              </div>
              <button className="account-number" onClick={copyAccount}>
                Conta+: 00012345-6
                {copied ? <Check /> : <Copy />}
              </button>
            </div>

            <div className="balance-columns">
              <div className="balance-column available">
                <span>Saldo disponível</span>
                <strong>{visible ? "R$ 0,00" : "••••••"}</strong>
              </div>
              <div className="balance-column">
                <span>Em processamento</span>
                <strong>{visible ? "R$ 0,00" : "••••••"}</strong>
              </div>
              <div className="balance-column reserved">
                <span>Saldo reservado</span>
                <strong>{visible ? "R$ 0,00" : "••••••"}</strong>
              </div>
            </div>
            <span className="account-demo">CONTA DE DEMONSTRAÇÃO</span>
          </section>

          <section className="promo-card">
            <div className="promo-copy">
              <span className="promo-label">NOVIDADE CRED+</span>
              <h2>Seu dinheiro,<br />seus planos.</h2>
              <p>Conheça as soluções financeiras Cred+.</p>
              <button onClick={() => setTab("Crédito")}>
                Conhecer agora <ChevronRight />
              </button>
            </div>
            <div className="promo-art">
              <div className="promo-card-shape back-card">
                <span>C+</span>
              </div>
              <div className="promo-card-shape front-card">
                <span className="card-chip" />
                <strong>cred+</strong>
                <small>CONTA DIGITAL</small>
              </div>
              <Sparkles className="promo-sparkle" />
            </div>
          </section>

          <div className="carousel-dots">
            <span className="selected" />
            <span />
            <span />
          </div>

          <section className="services-section">
            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <button
                    className="service-item"
                    key={service.title}
                    onClick={() => {
                      if (service.tab === "Cartão") {
                        setModal("card");
                      } else {
                        setTab(service.tab);
                      }
                    }}
                  >
                    {service.soon && <span className="soon-label">EM BREVE!</span>}
                    <span className={`service-icon ${service.color}`}>
                      <Icon />
                    </span>
                    <strong>{service.title}</strong>
                    <small>{service.subtitle}</small>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="home-movements">
            <div className="section-title">
              <div>
                <span className="section-kicker">ACOMPANHAMENTO</span>
                <h2>Últimas movimentações</h2>
              </div>
              <button onClick={() => setTab("Extrato")}>Ver todas <ChevronRight /></button>
            </div>
            {renderMovements()}
          </section>
        </>
      );
    }

    if (tab === "MAIS Card" || tab === "Cartão") {
      return (
        <section className="inner-page">
          <span className="section-kicker">CRED+ CARD</span>
          <h2>Seu cartão Cred+</h2>
          <p>Uma nova experiência para organizar sua vida financeira.</p>
          <div className="large-card-preview">
            <span>C+</span>
            <strong>cred+</strong>
            <small>CONTA DIGITAL</small>
            <div className="card-decoration" />
          </div>
          <div className="info-panel">
            <h3>Cartão em desenvolvimento</h3>
            <p>Esta área será ativada quando o produto de cartão estiver disponível.</p>
          </div>
        </section>
      );
    }

    if (tab === "Indicar") {
      return (
        <section className="inner-page">
          <span className="section-kicker">PROGRAMA CRED+</span>
          <div className="referral-illustration"><Gift /></div>
          <h2>Indique e ganhe</h2>
          <p>Compartilhe o Cred+ com seus amigos e conheça nosso programa de indicação.</p>
          <div className="referral-code">
            <span>SEU CÓDIGO DEMONSTRATIVO</span>
            <strong>CREDMAIS-DEMO</strong>
            <button onClick={() => {
              navigator.clipboard?.writeText("CREDMAIS-DEMO");
              notify("Código demonstrativo copiado!");
            }}>
              <Copy /> Copiar código
            </button>
          </div>
          <p className="demo-caption">Este código não gera recompensas reais.</p>
        </section>
      );
    }

    if (tab === "Perfil") {
      return (
        <section className="inner-page">
          <span className="section-kicker">ÁREA DO CLIENTE</span>
          <h2>Meu perfil</h2>
          <div className="profile-card">
            <div className="profile-avatar"><UserRound /></div>
            <div>
              <strong>Usuário demonstrativo</strong>
              <span>Conta de teste Cred+</span>
            </div>
          </div>
          <div className="profile-options">
            <button onClick={() => setModal("settings")}><Settings /> Configurações <ChevronRight /></button>
            <button onClick={() => notify("Central de ajuda demonstrativa.")}><CircleHelp /> Ajuda e suporte <ChevronRight /></button>
            <button onClick={() => notify("Ambiente de demonstração protegido.")}><ShieldCheck /> Segurança <ChevronRight /></button>
          </div>
        </section>
      );
    }

    if (tab === "Crédito") {
      return (
        <section className="inner-page">
          <span className="section-kicker">SOLUÇÕES CRED+</span>
          <h2>Crédito para seus planos.</h2>
          <p>Consulte as opções ilustrativas desta demonstração.</p>
          <div className="credit-panel">
            <HandCoins />
            <h3>Encontre possibilidades para seus projetos.</h3>
            <p>As propostas abaixo são apenas exemplos visuais.</p>
          </div>
          <div className="profile-options">
            <button onClick={() => setModal("proposal")}><Wallet /> Crédito pessoal <ChevronRight /></button>
            <button onClick={() => setModal("proposal")}><CalendarDays /> Crédito parcelado <ChevronRight /></button>
            <button onClick={() => setTab("Contratos")}><FileText /> Meus contratos <ChevronRight /></button>
          </div>
          <p className="demo-caption">Não existem ofertas ou contratações reais nesta versão.</p>
        </section>
      );
    }

    if (tab === "Pix") {
      return (
        <section className="inner-page">
          <span className="section-kicker">TRANSFERÊNCIAS</span>
          <h2>Área Pix</h2>
          <p>Teste a experiência de transferência em ambiente demonstrativo.</p>
          <div className="profile-options">
            <button onClick={() => setModal("pix")}><Send /> Simular envio de Pix <ChevronRight /></button>
            <button onClick={() => notify("Chave fictícia: credmais@demo.com")}><Copy /> Minha chave Pix <ChevronRight /></button>
            <button onClick={() => notify("Recurso demonstrativo.")}><QrCode /> Receber por QR Code <ChevronRight /></button>
          </div>
          <p className="demo-caption">Nenhuma transferência será realizada.</p>
        </section>
      );
    }

    if (tab === "Extrato") {
      return (
        <section className="inner-page">
          <span className="section-kicker">MOVIMENTAÇÕES</span>
          <h2>Extrato da conta</h2>
          <p>Histórico fictício da conta de demonstração.</p>
          {renderMovements()}
        </section>
      );
    }

    if (tab === "Contratos") {
      return (
        <section className="inner-page">
          <span className="section-kicker">DOCUMENTOS</span>
          <h2>Meus contratos</h2>
          <div className="empty-panel">
            <FileText />
            <h3>Nenhum contrato disponível</h3>
            <p>Os documentos demonstrativos aparecerão nesta área.</p>
          </div>
        </section>
      );
    }

    return null;
  }

  const navItems = [
    { label: "Início", icon: Home },
    { label: "MAIS Card", icon: CreditCard },
    { label: "Serviços", icon: Users },
    { label: "Indicar", icon: Send },
    { label: "Perfil", icon: UserRound },
  ];

  return (
    <div className="app-shell">
      <div className="demo-strip">
        <ShieldCheck size={13} />
        AMBIENTE DE DEMONSTRAÇÃO • SEM OPERAÇÕES REAIS
      </div>

      <header className="bank-header">
        <div className="header-top">
          <div className="cred-logo">
            <span className="logo-symbol">C+</span>
            <span>cred<span>+</span></span>
          </div>
          <div className="header-tools">
            <button onClick={() => notify("Tema escuro em desenvolvimento.")}><Moon /></button>
            <button onClick={() => notify("Central de atendimento demonstrativa.")}><Headphones /></button>
            <button className="bell-button" onClick={() => notify("Você não tem notificações.")}>
              <Bell /><i />
            </button>
            <button onClick={() => setTab("Perfil")}><Search /></button>
          </div>
        </div>

        <div className="greeting">
          <div className="greeting-avatar">
            <UserRound />
            <span className="camera-dot">+</span>
          </div>
          <div>
            <h1>Olá, seja bem-vindo! <span>👋</span></h1>
            <p>Aqui você é mais com o Cred+.</p>
          </div>
        </div>
      </header>

      <main className="main-content">
        {renderPage()}
      </main>

      <nav className="bottom-navigation">
        {navItems.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className={`bottom-item ${tab === label || (label === "Serviços" && ["Pix", "Crédito", "Contratos", "Extrato"].includes(tab)) ? "active" : ""} ${label === "Serviços" ? "central-item" : ""}`}
            onClick={() => {
              if (label === "Serviços") {
                setTab("Crédito");
              } else {
                setTab(label);
              }
            }}
          >
            <span className="bottom-icon"><Icon /></span>
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {notice && <div className="toast"><Check /> {notice}</div>}

      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={(event) => event.stopPropagation()}>
            <div className="modal-top">
              <div className="cred-logo modal-logo">
                <span className="logo-symbol">C+</span>
                <span>cred<span>+</span></span>
              </div>
              <button onClick={closeModal}><X /></button>
            </div>

            {modal === "pix" && (
              <>
                <span className="section-kicker">PIX DEMONSTRATIVO</span>
                <h2>Simular transferência</h2>
                <form onSubmit={submitPix}>
                  <label>Chave Pix fictícia</label>
                  <input value={pixKey} onChange={(e) => setPixKey(e.target.value)} placeholder="Digite uma chave de exemplo" required />
                  <label>Valor da simulação</label>
                  <input value={pixValue} onChange={(e) => setPixValue(e.target.value)} placeholder="R$ 0,00" required />
                  <div className="warning-box">Nenhum dinheiro será enviado. Esta função é apenas uma simulação.</div>
                  <button className="primary-button" type="submit">Continuar simulação</button>
                </form>
              </>
            )}

            {modal === "proposal" && (
              <>
                <span className="section-kicker">PROPOSTA DEMONSTRATIVA</span>
                <h2>Simulação de crédito</h2>
                <div className="proposal-info-box">
                  <span>Valor ilustrativo</span><strong>R$ 2.000,00</strong>
                  <span>Prazo ilustrativo</span><strong>12 meses</strong>
                  <span>Status</span><strong>Não contratável</strong>
                </div>
                <div className="warning-box">Esta não é uma oferta real e não existe contratação disponível.</div>
                <button className="primary-button" onClick={closeModal}>Entendi</button>
              </>
            )}

            {modal === "card" && (
              <>
                <span className="section-kicker">CRED+ CARD</span>
                <h2>Cartão em breve</h2>
                <p>Estamos preparando esta área para uma próxima etapa do projeto.</p>
                <button className="primary-button" onClick={closeModal}>Entendi</button>
              </>
            )}

            {modal === "settings" && (
              <>
                <span className="section-kicker">CONFIGURAÇÕES</span>
                <h2>Preferências da conta</h2>
                <p>As configurações de segurança e conta serão adicionadas nas próximas etapas.</p>
                <button className="primary-button" onClick={closeModal}>Fechar</button>
              </>
            )}
          </div>
        </div>
      )}

      <footer className="footer-note">
        Cred+ • Protótipo demonstrativo • Não é uma instituição financeira.
      </footer>
    </div>
  );
}
