
import { useState } from "react";
import {
  Home, ArrowLeftRight, HandCoins, FileText,
  CalendarDays, Bell, Eye, EyeOff, ChevronRight,
  ShieldCheck, Wallet, UserRound, X, ArrowDownLeft,
  ArrowUpRight, Clock3
} from "lucide-react";
import "./styles.css";

export default function App() {
  const [page, setPage] = useState("Início");
  const [showBalance, setShowBalance] = useState(true);
  const [modal, setModal] = useState("");

  const services = [
    { name: "Pix", description: "Transferir e receber", icon: ArrowLeftRight },
    { name: "Créditos", description: "Consultar propostas", icon: HandCoins },
    { name: "Contratos", description: "Consultar documentos", icon: FileText },
    { name: "Parcelas", description: "Consultar pagamentos", icon: CalendarDays }
  ];

  const transactions = [];

  function content() {
    if (page === "Início") {
      return (
        <>
          <section className="balance-card">
            <div className="balance-top">
              <div>
                <span className="eyebrow">SALDO DISPONÍVEL</span>
                <h2>{showBalance ? "R$ 0,00" : "••••••"}</h2>
              </div>
              <button className="eye-button" onClick={() => setShowBalance(!showBalance)}>
                {showBalance ? <Eye /> : <EyeOff />}
              </button>
            </div>
            <div className="balance-bottom">
              <span>Conta demonstrativa</span>
              <span>Cred+</span>
            </div>
          </section>

          <section className="quick-section">
            <div className="section-heading">
              <span className="eyebrow">ÁREA FINANCEIRA</span>
              <h2>O que deseja fazer?</h2>
            </div>

            <div className="service-grid">
              {services.map(({ name, description, icon: Icon }) => (
                <button className="service-card" key={name} onClick={() => setPage(name)}>
                  <span className="service-icon"><Icon /></span>
                  <strong>{name}</strong>
                  <small>{description}</small>
                  <ChevronRight className="service-arrow" />
                </button>
              ))}
            </div>
          </section>

          <section className="credit-banner">
            <div>
              <span className="eyebrow">SOLUÇÕES CRED+</span>
              <h2>Crédito para seus planos.</h2>
              <p>Consulte as propostas disponíveis.</p>
              <button onClick={() => setPage("Créditos")}>
                Ver créditos <ChevronRight />
              </button>
            </div>
            <div className="banner-icon"><HandCoins /></div>
          </section>

          <section className="statement-section">
            <div className="statement-heading">
              <div>
                <span className="eyebrow">MOVIMENTAÇÕES</span>
                <h2>Extrato</h2>
              </div>
              <button onClick={() => setPage("Extrato")}>
                Ver tudo <ChevronRight />
              </button>
            </div>

            {transactions.length === 0 ? (
              <div className="statement-empty">
                <Clock3 />
                <div>
                  <strong>Nenhuma movimentação</strong>
                  <p>Suas movimentações aparecerão aqui.</p>
                </div>
              </div>
            ) : (
              transactions.map((item, index) => (
                <div className="transaction-row" key={index}>
                  <span className="transaction-icon">
                    {item.type === "entrada" ? <ArrowDownLeft /> : <ArrowUpRight />}
                  </span>
                  <div className="transaction-info">
                    <strong>{item.description}</strong>
                    <small>{item.date}</small>
                  </div>
                  <strong className={item.type === "entrada" ? "positive" : "negative"}>
                    {item.type === "entrada" ? "+" : "-"} R$ {item.value}
                  </strong>
                </div>
              ))
            )}
          </section>

          <section className="security-note">
            <ShieldCheck />
            <div>
              <strong>Segurança e transparência</strong>
              <p>Seus serviços financeiros em um só lugar.</p>
            </div>
          </section>
        </>
      );
    }

    const descriptions = {
      Pix: "Área de transferências e recebimentos.",
      Créditos: "Consulte propostas e simulações de crédito.",
      Contratos: "Consulte seus documentos e contratos.",
      Parcelas: "Acompanhe vencimentos e pagamentos.",
      Extrato: "Acompanhe todas as movimentações da sua conta."
    };

    const icons = {
      Pix: ArrowLeftRight,
      Créditos: HandCoins,
      Contratos: FileText,
      Parcelas: CalendarDays,
      Extrato: Clock3
    };

    const Icon = icons[page] || Wallet;

    return (
      <section className="inner-page">
        <button className="back-button" onClick={() => setPage("Início")}>
          <ChevronRight /> Voltar ao início
        </button>

        <div className="page-icon"><Icon /></div>
        <span className="eyebrow">ÁREA DO CLIENTE</span>
        <h2>{page}</h2>
        <p>{descriptions[page]}</p>

        {page === "Pix" && (
          <div className="action-list">
            <button onClick={() => setModal("Enviar Pix")}>
              <ArrowLeftRight /> Transferir via Pix <ChevronRight />
            </button>
            <button onClick={() => setModal("Receber Pix")}>
              <Wallet /> Receber Pix <ChevronRight />
            </button>
          </div>
        )}

        {page === "Créditos" && (
          <div className="empty-state">
            <HandCoins />
            <h3>Propostas de crédito</h3>
            <p>As propostas serão apresentadas aqui quando estiverem disponíveis.</p>
          </div>
        )}

        {page === "Contratos" && (
          <div className="empty-state">
            <FileText />
            <h3>Nenhum contrato disponível</h3>
            <p>Seus contratos poderão ser consultados nesta área.</p>
          </div>
        )}

        {page === "Parcelas" && (
          <div className="empty-state">
            <CalendarDays />
            <h3>Pagamentos de parcelas</h3>
            <p>Seus vencimentos e pagamentos aparecerão aqui.</p>
          </div>
        )}

        {page === "Extrato" && (
          <div className="empty-state">
            <Clock3 />
            <h3>Seu extrato</h3>
            <p>Nenhuma movimentação registrada até o momento.</p>
          </div>
        )}
      </section>
    );
  }

  return (
    <div className="app">
      <div className="demo-notice">
        <ShieldCheck size={14} />
        AMBIENTE DE DEMONSTRAÇÃO
      </div>

      <header className="header">
        <div className="header-top">
          <div className="logo">cred<span>+</span></div>
          <div className="header-actions">
            <button className="notification" onClick={() => setModal("Notificações")}>
              <Bell />
            </button>
            <button className="profile-button" onClick={() => setModal("Meu perfil")}>
              <UserRound />
            </button>
          </div>
        </div>

        <div className="welcome">
          <span>Bem-vindo ao Cred+</span>
          <h1>Olá, cliente!</h1>
          <p>Sua vida financeira em um só lugar.</p>
        </div>
      </header>

      <main className="main">
        {content()}
      </main>

      <nav className="bottom-nav">
        <button className={page === "Início" ? "selected" : ""} onClick={() => setPage("Início")}>
          <Home /><span>Início</span>
        </button>
        <button className={page === "Pix" ? "selected" : ""} onClick={() => setPage("Pix")}>
          <ArrowLeftRight /><span>Pix</span>
        </button>
        <button className={page === "Créditos" ? "selected" : ""} onClick={() => setPage("Créditos")}>
          <HandCoins /><span>Créditos</span>
        </button>
        <button className={page === "Parcelas" ? "selected" : ""} onClick={() => setPage("Parcelas")}>
          <CalendarDays /><span>Parcelas</span>
        </button>
      </nav>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal("")}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setModal("")}><X /></button>
            <h2>{modal}</h2>
            <p>
              {modal === "Meu perfil"
                ? "Aqui ficará a área de informações e configurações do cliente."
                : "Esta funcionalidade será desenvolvida nas próximas etapas do Cred+."}
            </p>
            <p className="modal-warning">
              Demonstração: nenhuma operação financeira real é realizada.
            </p>
            <button className="primary-button" onClick={() => setModal("")}>Entendi</button>
          </div>
        </div>
      )}

      <footer>Cred+ • Protótipo demonstrativo</footer>
    </div>
  );
}
