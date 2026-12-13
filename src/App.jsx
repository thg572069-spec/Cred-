
import { useState } from "react";
import {
  Home, ArrowLeftRight, HandCoins, FileText,
  CalendarDays, Bell, Eye, EyeOff, ChevronRight,
  ShieldCheck, Wallet, UserRound, X, ArrowDownLeft,
  ArrowUpRight, Clock3, QrCode, KeyRound,
  AlertCircle, Send, Plus, Search, LockKeyhole
} from "lucide-react";
import "./styles.css";

export default function App() {
  const [page, setPage] = useState("Início");
  const [showBalance, setShowBalance] = useState(true);
  const [modal, setModal] = useState("");
  const [pixSection, setPixSection] = useState("");
  const [pixMessage, setPixMessage] = useState("");
  const [proposalSent, setProposalSent] = useState(false);

  const services = [
    { name: "Pix", description: "Transferir e receber", icon: ArrowLeftRight },
    { name: "Créditos", description: "Consultar propostas", icon: HandCoins },
    { name: "Contratos", description: "Consultar documentos", icon: FileText },
    { name: "Parcelas", description: "Consultar pagamentos", icon: CalendarDays }
  ];

  const transactions = [];

  const pixOptions = [
    { name: "Transferir via Pix", description: "Envie dinheiro usando uma chave Pix.", icon: Send, section: "transferir" },
    { name: "Receber via Pix", description: "Receba dinheiro de outras pessoas.", icon: QrCode, section: "receber" },
    { name: "Minhas chaves", description: "Consulte e gerencie suas chaves.", icon: KeyRound, section: "chaves" },
    { name: "Contestações", description: "Consulte problemas com transações.", icon: AlertCircle, section: "contestacoes" }
  ];

  function openPage(name) {
    setPage(name);
    setPixSection("");
    setPixMessage("");
  }

  function renderPix() {
    if (!pixSection) {
      return (
        <section className="pix-page">
          <div className="pix-page-heading">
            <div className="page-icon"><ArrowLeftRight /></div>
            <span className="eyebrow">ÁREA DE PAGAMENTOS</span>
            <h2>Pix</h2>
            <p>Escolha o que deseja fazer.</p>
          </div>

          <div className="pix-options">
            {pixOptions.map(({ name, description, icon: Icon, section }) => (
              <button className="pix-option-card" key={section} onClick={() => setPixSection(section)}>
                <span className="pix-option-icon"><Icon /></span>
                <span className="pix-option-text">
                  <strong>{name}</strong>
                  <small>{description}</small>
                </span>
                <ChevronRight className="pix-option-arrow" />
              </button>
            ))}
          </div>

          <div className="pix-security">
            <ShieldCheck />
            <div>
              <strong>Segurança Cred+</strong>
              <p>Confira sempre os dados antes de confirmar qualquer operação.</p>
            </div>
          </div>

          <div className="pix-demo-warning">
            <LockKeyhole />
            <span>Ambiente demonstrativo. Nenhuma operação Pix real é realizada.</span>
          </div>
        </section>
      );
    }

    const sectionTitles = {
      transferir: "Transferir via Pix",
      receber: "Receber via Pix",
      chaves: "Minhas chaves",
      contestacoes: "Contestações"
    };

    return (
      <section className="pix-detail">
        <button className="back-button" onClick={() => setPixSection("")}>
          <ChevronRight /> Voltar para Pix
        </button>

        <div className="pix-detail-heading">
          <span className="eyebrow">ÁREA PIX</span>
          <h2>{sectionTitles[pixSection]}</h2>
          <p>
            {pixSection === "transferir" && "Preencha os dados para simular uma transferência."}
            {pixSection === "receber" && "Consulte as opções para simular o recebimento."}
            {pixSection === "chaves" && "Gerencie suas chaves Pix nesta área."}
            {pixSection === "contestacoes" && "Acompanhe ou registre uma contestação."}
          </p>
        </div>

        {pixSection === "transferir" && (
          <form className="pix-form" onSubmit={event => {
            event.preventDefault();
            setPixMessage("Simulação preenchida! Nenhum Pix foi enviado. A integração bancária será desenvolvida posteriormente.");
          }}>
            <label>Tipo de chave</label>
            <select required defaultValue="">
              <option value="" disabled>Selecione o tipo de chave</option>
              <option>CPF ou CNPJ</option>
              <option>Celular</option>
              <option>E-mail</option>
              <option>Chave aleatória</option>
            </select>

            <label>Chave Pix do destinatário</label>
            <input required placeholder="Digite a chave Pix" />

            <label>Valor da transferência</label>
            <div className="pix-value-input">
              <span>R$</span>
              <input required type="number" min="0.01" step="0.01" placeholder="0,00" />
            </div>

            <label>Descrição (opcional)</label>
            <input placeholder="Ex.: pagamento" />

            <div className="pix-form-notice">
              <ShieldCheck />
              <span>Você poderá conferir os dados antes de uma futura confirmação.</span>
            </div>

            <button className="pix-primary-button" type="submit">
              Continuar <ChevronRight />
            </button>
          </form>
        )}

        {pixSection === "receber" && (
          <div className="pix-information-card">
            <div className="pix-large-icon"><QrCode /></div>
            <h3>Receba com Pix</h3>
            <p>Aqui você poderá gerar um QR Code ou compartilhar uma chave para receber pagamentos.</p>
            <div className="pix-qr-placeholder">
              <QrCode />
              <span>QR CODE</span>
              <small>Disponível após integração Pix</small>
            </div>
            <button className="pix-primary-button" onClick={() => setPixMessage("A geração de QR Code estará disponível quando o Cred+ tiver integração Pix.")}>
              Gerar QR Code <ChevronRight />
            </button>
          </div>
        )}

        {pixSection === "chaves" && (
          <div className="pix-information-card">
            <div className="pix-large-icon"><KeyRound /></div>
            <h3>Suas chaves Pix</h3>
            <p>As chaves cadastradas na sua conta aparecerão nesta área.</p>
            <div className="pix-empty-state">
              <KeyRound />
              <strong>Nenhuma chave cadastrada</strong>
              <span>As chaves Pix serão exibidas aqui após a integração bancária.</span>
            </div>
            <button className="pix-primary-button" onClick={() => setPixMessage("O cadastro de chaves será habilitado após a integração com um provedor Pix.")}>
              <Plus /> Adicionar chave
            </button>
          </div>
        )}

        {pixSection === "contestacoes" && (
          <div className="pix-information-card">
            <div className="pix-large-icon"><AlertCircle /></div>
            <h3>Contestações Pix</h3>
            <p>Consulte situações relacionadas a transferências que você deseja questionar.</p>
            <div className="pix-empty-state">
              <Search />
              <strong>Nenhuma contestação encontrada</strong>
              <span>Quando houver registros, eles aparecerão nesta área.</span>
            </div>
            <button className="pix-primary-button" onClick={() => setPixMessage("O registro de contestações será habilitado após a integração do sistema.")}>
              Registrar contestação <ChevronRight />
            </button>
          </div>
        )}

        {pixMessage && (
          <div className="pix-feedback">
            <ShieldCheck />
            <p>{pixMessage}</p>
            <button onClick={() => setPixMessage("")}>Fechar</button>
          </div>
        )}

        <div className="pix-demo-warning">
          <LockKeyhole />
          <span>Protótipo demonstrativo. Nenhuma operação financeira real é realizada.</span>
        </div>
      </section>
    );
  }

  function renderCredits() {
    return (
      <section className="credits-page">
        <div className="credits-heading">
          <div className="page-icon"><HandCoins /></div>
          <span className="eyebrow">SOLUÇÕES FINANCEIRAS</span>
          <h2>Créditos</h2>
          <p>Consulte suas propostas e acompanhe suas solicitações.</p>
        </div>

        <div className="credits-available">
          <div className="credits-card-heading">
            <div>
              <span className="eyebrow">ÁREA DO CLIENTE</span>
              <h3>Propostas disponíveis</h3>
            </div>
            <HandCoins />
          </div>

          <div className="credits-empty">
            <div className="credits-empty-icon"><FileText /></div>
            <strong>Nenhuma proposta disponível</strong>
            <p>
              No momento, não há propostas de crédito disponíveis
              para consulta. Você pode solicitar uma análise.
            </p>
          </div>
        </div>

        <div className="request-credit-card">
          <div className="request-credit-icon"><HandCoins /></div>
          <span className="eyebrow">QUER SOLICITAR CRÉDITO?</span>
          <h3>Vamos analisar sua solicitação.</h3>
          <p>
            Envie uma solicitação para que nossa equipe possa
            avaliar as possibilidades disponíveis.
          </p>

          <button
            className="request-credit-button"
            onClick={() => setProposalSent(true)}
            disabled={proposalSent}
          >
            {proposalSent ? "Solicitação enviada" : "Solicitar proposta"}
            {proposalSent ? <ShieldCheck /> : <ChevronRight />}
          </button>
        </div>

        {proposalSent && (
          <div className="proposal-success">
            <div className="proposal-success-icon"><ShieldCheck /></div>
            <div>
              <strong>Solicitação enviada com sucesso!</strong>
              <p>
                Recebemos sua solicitação e ela será analisada pela
                nossa equipe. Aguarde nosso retorno em até 2 horas.
              </p>
              <small>Esta é uma confirmação demonstrativa.</small>
            </div>
          </div>
        )}

        <div className="credits-security">
          <ShieldCheck />
          <div>
            <strong>Transparência e segurança</strong>
            <p>As condições de qualquer proposta deverão ser apresentadas antes da contratação.</p>
          </div>
        </div>

        <div className="pix-demo-warning">
          <LockKeyhole />
          <span>Ambiente demonstrativo. A solicitação não é enviada a uma instituição financeira.</span>
        </div>
      </section>
    );
  }

  function content() {
    if (page === "Pix") return renderPix();
    if (page === "Créditos") return renderCredits();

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
                <button className="service-card" key={name} onClick={() => openPage(name)}>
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
              <button onClick={() => openPage("Créditos")}>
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
              <button onClick={() => openPage("Extrato")}>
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
            ) : null}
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
      Contratos: "Consulte seus documentos e contratos.",
      Parcelas: "Acompanhe vencimentos e pagamentos.",
      Extrato: "Acompanhe todas as movimentações da sua conta."
    };

    const icons = {
      Contratos: FileText,
      Parcelas: CalendarDays,
      Extrato: Clock3
    };

    const Icon = icons[page] || Wallet;

    return (
      <section className="inner-page">
        <button className="back-button" onClick={() => openPage("Início")}>
          <ChevronRight /> Voltar ao início
        </button>
        <div className="page-icon"><Icon /></div>
        <span className="eyebrow">ÁREA DO CLIENTE</span>
        <h2>{page}</h2>
        <p>{descriptions[page]}</p>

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

        {page === "Início" && (
          <div className="welcome">
            <span>Bem-vindo ao Cred+</span>
            <h1>Olá, cliente!</h1>
            <p>Sua vida financeira em um só lugar.</p>
          </div>
        )}
      </header>

      <main className="main">
        {content()}
      </main>

      <nav className="bottom-nav">
        <button className={page === "Início" ? "selected" : ""} onClick={() => openPage("Início")}>
          <Home /><span>Início</span>
        </button>
        <button className={page === "Pix" ? "selected" : ""} onClick={() => openPage("Pix")}>
          <ArrowLeftRight /><span>Pix</span>
        </button>
        <button className={page === "Créditos" ? "selected" : ""} onClick={() => openPage("Créditos")}>
          <HandCoins /><span>Créditos</span>
        </button>
        <button className={page === "Parcelas" ? "selected" : ""} onClick={() => openPage("Parcelas")}>
          <CalendarDays /><span>Parcelas</span>
        </button>
      </nav>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal("")}>
          <div className="modal" onClick={event => event.stopPropagation()}>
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
