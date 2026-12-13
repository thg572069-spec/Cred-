import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  Check,
  ChevronRight,
  CircleHelp,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  FileText,
  Gift,
  HandCoins,
  Home,
  LockKeyhole,
  Menu,
  Plus,
  QrCode,
  Send,
  ShieldCheck,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";

const transactions = [
  {
    title: "Crédito demonstrativo",
    detail: "Exemplo de movimentação",
    date: "Hoje, 10:42",
    value: "+ R$ 250,00",
    type: "in",
  },
  {
    title: "Pagamento demonstrativo",
    detail: "Exemplo de movimentação",
    date: "Ontem, 16:20",
    value: "- R$ 89,90",
    type: "out",
  },
  {
    title: "Transferência demonstrativa",
    detail: "Exemplo de movimentação",
    date: "12 dez, 09:15",
    value: "- R$ 35,00",
    type: "out",
  },
];

const proposals = [
  {
    name: "Crédito pessoal",
    description: "Uma simulação de crédito para seus planos.",
    amount: "Até R$ 5.000",
    color: "orange",
  },
  {
    name: "Crédito planejado",
    description: "Consulte uma proposta demonstrativa.",
    amount: "Até R$ 2.500",
    color: "blue",
  },
];

function App() {
  const [activeTab, setActiveTab] = useState("Início");
  const [showBalance, setShowBalance] = useState(true);
  const [modal, setModal] = useState("");
  const [notice, setNotice] = useState("");
  const [pixKey, setPixKey] = useState("");
  const [pixAmount, setPixAmount] = useState("");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [copied, setCopied] = useState(false);

  const balance = "R$ 2.450,80";

  function notify(message) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3200);
  }

  function openAction(action) {
    setModal(action);
  }

  function closeModal() {
    setModal("");
    setPixKey("");
    setPixAmount("");
    setPaymentAmount("");
  }

  function handlePix(event) {
    event.preventDefault();
    notify("Simulação concluída. Nenhum Pix foi enviado.");
    closeModal();
  }

  function handlePayment(event) {
    event.preventDefault();
    notify("Pagamento demonstrativo registrado apenas nesta simulação.");
    closeModal();
  }

  function copyCode() {
    const code = "CREDMAIS-DEMO-2026";
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code);
    }
    setCopied(true);
    notify("Código demonstrativo copiado.");
  }

  const navItems = [
    { label: "Início", icon: Home },
    { label: "Pix", icon: QrCode },
    { label: "Crédito", icon: HandCoins },
    { label: "Mais", icon: Menu },
  ];

  return (
    <div className="app-shell">
      <div className="demo-banner">
        <ShieldCheck size={14} />
        AMBIENTE DE DEMONSTRAÇÃO • SEM OPERAÇÕES REAIS
      </div>

      <header className="topbar">
        <div className="brand">
          <div className="brand-symbol">C+</div>
          <span>cred<span className="brand-plus">+</span></span>
        </div>

        <div className="header-actions">
          <button
            className="icon-button notification-button"
            aria-label="Notificações"
            onClick={() => notify("Você não tem novas notificações.")}
          >
            <Bell size={20} />
            <i />
          </button>
          <button
            className="profile-button"
            onClick={() => openAction("profile")}
            aria-label="Meu perfil"
          >
            U
          </button>
        </div>
      </header>

      <main className="main-content">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">SUA VIDA FINANCEIRA</p>
            <h1>Olá, tudo bem? <span>✦</span></h1>
            <p className="muted">Bem-vindo ao seu espaço Cred+.</p>
          </div>
          <div className="welcome-decoration">
            <Sparkles size={23} />
          </div>
        </section>

        {activeTab === "Início" && (
          <>
            <section className="balance-card">
              <div className="balance-top">
                <div className="balance-label">
                  <span className="balance-dot" />
                  SALDO DEMONSTRATIVO
                </div>
                <button
                  className="eye-button"
                  onClick={() => setShowBalance(!showBalance)}
                  aria-label="Mostrar ou ocultar saldo"
                >
                  {showBalance ? <Eye size={19} /> : <EyeOff size={19} />}
                </button>
              </div>

              <div className="balance-value">
                {showBalance ? balance : "R$ ••••••"}
              </div>

              <div className="balance-bottom">
                <span>Valor fictício para demonstração</span>
                <span className="balance-tag">CONTA DEMO</span>
              </div>

              <div className="card-orbit orbit-one" />
              <div className="card-orbit orbit-two" />
              <div className="card-glow" />
            </section>

            <section className="quick-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">ACESSO RÁPIDO</p>
                  <h2>O que você precisa?</h2>
                </div>
              </div>

              <div className="quick-grid">
                <button className="quick-item" onClick={() => openAction("pix")}>
                  <span className="quick-icon orange-bg"><QrCode /></span>
                  <span>Pix</span>
                </button>
                <button className="quick-item" onClick={() => setActiveTab("Crédito")}>
                  <span className="quick-icon blue-bg"><HandCoins /></span>
                  <span>Crédito</span>
                </button>
                <button className="quick-item" onClick={() => setActiveTab("Contratos")}>
                  <span className="quick-icon green-bg"><FileText /></span>
                  <span>Contratos</span>
                </button>
                <button className="quick-item" onClick={() => openAction("payment")}>
                  <span className="quick-icon purple-bg"><CreditCard /></span>
                  <span>Pagamentos</span>
                </button>
              </div>
            </section>

            <section className="feature-card">
              <div className="feature-content">
                <span className="feature-label">CRED+ INDICA</span>
                <h2>Compartilhe e<br />ganhe benefícios.</h2>
                <p>Convide pessoas para conhecer o Cred+.</p>
                <button className="feature-button" onClick={() => setActiveTab("Indique")}>
                  Conhecer programa <ChevronRight size={16} />
                </button>
              </div>
              <div className="gift-art">
                <div className="gift-circle"><Gift size={37} /></div>
                <Sparkles className="gift-sparkle one" />
                <Sparkles className="gift-sparkle two" />
              </div>
            </section>

            <section className="transactions-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">ACOMPANHAMENTO</p>
                  <h2>Movimentações</h2>
                </div>
                <button className="text-button" onClick={() => setActiveTab("Extrato")}>
                  Ver todas <ChevronRight size={15} />
                </button>
              </div>

              <div className="transaction-list">
                {transactions.map((item, index) => (
                  <div className="transaction-row" key={index}>
                    <div className={`transaction-icon ${item.type}`}>
                      {item.type === "in" ? <ArrowDownLeft /> : <ArrowUpRight />}
                    </div>
                    <div className="transaction-info">
                      <strong>{item.title}</strong>
                      <span>{item.detail} • {item.date}</span>
                    </div>
                    <strong className={`transaction-value ${item.type}`}>
                      {item.value}
                    </strong>
                  </div>
                ))}
              </div>
              <p className="list-disclaimer">
                Todas as movimentações acima são fictícias.
              </p>
            </section>
          </>
        )}

        {activeTab === "Pix" && (
          <section className="page-section">
            <p className="eyebrow">TRANSFERÊNCIAS</p>
            <h2>Área Pix</h2>
            <p className="muted">Explore as funções de Pix neste ambiente demonstrativo.</p>
            <div className="action-list">
              <button onClick={() => openAction("pix")}>
                <span className="action-icon orange-bg"><Send /></span>
                <span><strong>Enviar Pix</strong><small>Simular uma transferência</small></span>
                <ChevronRight />
              </button>
              <button onClick={() => notify("Chave Pix fictícia: credmais@demo.com")}>
                <span className="action-icon green-bg"><Copy /></span>
                <span><strong>Minha chave Pix</strong><small>Consultar chave demonstrativa</small></span>
                <ChevronRight />
              </button>
              <button onClick={() => notify("QR Code disponível apenas em uma futura versão demonstrativa.")}>
                <span className="action-icon blue-bg"><QrCode /></span>
                <span><strong>Receber com QR Code</strong><small>Recurso demonstrativo</small></span>
                <ChevronRight />
              </button>
            </div>
          </section>
        )}

        {activeTab === "Crédito" && (
          <section className="page-section">
            <p className="eyebrow">SOLUÇÕES DE CRÉDITO</p>
            <h2>Crédito para seus planos.</h2>
            <p className="muted">Conheça propostas fictícias para testar a experiência.</p>
            <div className="credit-highlight">
              <div className="credit-highlight-icon"><HandCoins size={27} /></div>
              <span>SIMULAÇÃO DE CRÉDITO</span>
              <h3>Seu próximo projeto começa com planejamento.</h3>
              <p>Consulte as opções demonstrativas disponíveis.</p>
            </div>
            {proposals.map((proposal) => (
              <div className="proposal-card" key={proposal.name}>
                <div className={`proposal-icon ${proposal.color}`}>
                  <Wallet />
                </div>
                <div className="proposal-info">
                  <strong>{proposal.name}</strong>
                  <p>{proposal.description}</p>
                  <b>{proposal.amount}</b>
                </div>
                <button
                  className="round-arrow"
                  onClick={() => openAction("proposal")}
                  aria-label="Ver proposta"
                >
                  <ChevronRight />
                </button>
              </div>
            ))}
            <p className="list-disclaimer">
              Não são ofertas reais de crédito. Nenhuma contratação está disponível.
            </p>
          </section>
        )}

        {activeTab === "Contratos" && (
          <section className="page-section">
            <p className="eyebrow">DOCUMENTOS</p>
            <h2>Meus contratos</h2>
            <p className="muted">Seus documentos demonstrativos aparecem aqui.</p>
            <div className="empty-state">
              <div className="empty-icon"><FileText size={32} /></div>
              <h3>Nenhum contrato disponível</h3>
              <p>Quando houver documentos de exemplo, eles aparecerão nesta área.</p>
              <span className="demo-pill">ÁREA DE DEMONSTRAÇÃO</span>
            </div>
          </section>
        )}

        {activeTab === "Extrato" && (
          <section className="page-section">
            <p className="eyebrow">HISTÓRICO</p>
            <h2>Movimentações</h2>
            <p className="muted">Histórico fictício da conta de demonstração.</p>
            <div className="transaction-list full-list">
              {transactions.map((item, index) => (
                <div className="transaction-row" key={index}>
                  <div className={`transaction-icon ${item.type}`}>
                    {item.type === "in" ? <ArrowDownLeft /> : <ArrowUpRight />}
                  </div>
                  <div className="transaction-info">
                    <strong>{item.title}</strong>
                    <span>{item.detail} • {item.date}</span>
                  </div>
                  <strong className={`transaction-value ${item.type}`}>
                    {item.value}
                  </strong>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "Indique" && (
          <section className="page-section">
            <div className="referral-hero">
              <div className="referral-icon"><Gift size={38} /></div>
              <p className="eyebrow">PROGRAMA DE INDICAÇÃO</p>
              <h2>Uma boa novidade merece ser compartilhada.</h2>
              <p>Convide seus amigos para conhecer o projeto Cred+.</p>
            </div>
            <div className="referral-code">
              <span>SEU CÓDIGO DEMONSTRATIVO</span>
              <strong>CREDMAIS-DEMO-2026</strong>
              <button onClick={copyCode}>
                {copied ? <Check size={17} /> : <Copy size={17} />}
                {copied ? "Copiado" : "Copiar código"}
              </button>
            </div>
            <p className="list-disclaimer">
              Este código não gera pagamentos ou recompensas reais.
            </p>
          </section>
        )}

        {activeTab === "Mais" && (
          <section className="page-section">
            <p className="eyebrow">SEU ESPAÇO</p>
            <h2>Mais opções</h2>
            <div className="action-list">
              <button onClick={() => openAction("profile")}>
                <span className="action-icon blue-bg"><Wallet /></span>
                <span><strong>Meu perfil</strong><small>Informações demonstrativas</small></span>
                <ChevronRight />
              </button>
              <button onClick={() => setActiveTab("Contratos")}>
                <span className="action-icon green-bg"><FileText /></span>
                <span><strong>Contratos</strong><small>Documentos demonstrativos</small></span>
                <ChevronRight />
              </button>
              <button onClick={() => notify("Central de ajuda demonstrativa.")}>
                <span className="action-icon purple-bg"><CircleHelp /></span>
                <span><strong>Ajuda e suporte</strong><small>Central de atendimento</small></span>
                <ChevronRight />
              </button>
              <button onClick={() => notify("Este é um protótipo sem conta financeira real.")}>
                <span className="action-icon orange-bg"><LockKeyhole /></span>
                <span><strong>Segurança</strong><small>Informações do ambiente demo</small></span>
                <ChevronRight />
              </button>
            </div>
          </section>
        )}
      </main>

      <nav className="bottom-nav">
        {navItems.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className={activeTab === label ? "nav-item active" : "nav-item"}
            onClick={() => setActiveTab(label)}
          >
            <Icon size={21} strokeWidth={activeTab === label ? 2.5 : 1.8} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {notice && <div className="toast"><Check size={17} />{notice}</div>}

      {modal && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-brand">
                <div className="brand-symbol small">C+</div>
                <strong>Cred+</strong>
              </div>
              <button className="close-button" onClick={closeModal}>
                <X size={21} />
              </button>
            </div>

            {modal === "pix" && (
              <>
                <p className="eyebrow">AMBIENTE DE DEMONSTRAÇÃO</p>
                <h2>Simular Pix</h2>
                <p className="muted">Preencha os dados fictícios para testar a tela.</p>
                <form onSubmit={handlePix} className="modal-form">
                  <label>Chave Pix de exemplo</label>
                  <input
                    value={pixKey}
                    onChange={(event) => setPixKey(event.target.value)}
                    placeholder="Digite uma chave fictícia"
                    required
                  />
                  <label>Valor da simulação</label>
                  <input
                    value={pixAmount}
                    onChange={(event) => setPixAmount(event.target.value)}
                    placeholder="R$ 0,00"
                    inputMode="decimal"
                    required
                  />
                  <div className="warning-note">
                    Nenhum dinheiro será enviado. Esta função é apenas uma simulação.
                  </div>
                  <button className="primary-button" type="submit">Continuar simulação</button>
                </form>
              </>
            )}

            {modal === "payment" && (
              <>
                <p className="eyebrow">PAGAMENTOS</p>
                <h2>Simular pagamento</h2>
                <p className="muted">Teste o fluxo de pagamento sem realizar uma cobrança.</p>
                <form onSubmit={handlePayment} className="modal-form">
                  <label>Valor fictício</label>
                  <input
                    value={paymentAmount}
                    onChange={(event) => setPaymentAmount(event.target.value)}
                    placeholder="R$ 0,00"
                    inputMode="decimal"
                    required
                  />
                  <div className="warning-note">
                    Nenhum boleto ou conta será pago de verdade.
                  </div>
                  <button className="primary-button" type="submit">Simular pagamento</button>
                </form>
              </>
            )}

            {modal === "proposal" && (
              <>
                <p className="eyebrow">PROPOSTA DEMONSTRATIVA</p>
                <h2>Conheça a simulação</h2>
                <p className="muted">Esta tela representa apenas um exemplo de proposta de crédito.</p>
                <div className="proposal-detail">
                  <span>Valor ilustrativo</span>
                  <strong>R$ 5.000,00</strong>
                  <span>Prazo ilustrativo</span>
                  <strong>12 meses</strong>
                  <span>Status</span>
                  <strong className="status-demo">Não contratável</strong>
                </div>
                <div className="warning-note">
                  Não existe aprovação, oferta ou contratação real nesta demonstração.
                </div>
                <button className="primary-button" onClick={closeModal}>Entendi</button>
              </>
            )}

            {modal === "profile" && (
              <>
                <p className="eyebrow">ÁREA DO CLIENTE</p>
                <h2>Meu perfil</h2>
                <div className="profile-detail">
                  <div className="profile-avatar">U</div>
                  <div><strong>Usuário demonstrativo</strong><p>Conta de teste Cred+</p></div>
                </div>
                <div className="warning-note">
                  Este protótipo não possui cadastro nem dados bancários reais.
                </div>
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

export default App;
