
import { useState, useEffect } from "react";
import {
  Home, ArrowLeftRight, HandCoins, FileText, CalendarDays,
  Bell, Eye, EyeOff, ChevronRight, ShieldCheck, Wallet,
  UserRound, X, ArrowDownLeft, ArrowUpRight, Clock3,
  QrCode, KeyRound, AlertCircle, Send, Plus, Search,
  LockKeyhole, CheckCircle2, AlertTriangle, CircleHelp,
  MapPin, Mail, Phone, CreditCard, CalendarCheck,
  ReceiptText, Headphones, Banknote, Handshake
} from "lucide-react";
import splashImage from "../IMG_1311.jpeg";
import "./styles.css";

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [loginCpf, setLoginCpf] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginMessage, setLoginMessage] = useState("");

  const [page, setPage] = useState("Início");
  const [showBalance, setShowBalance] = useState(true);
  const [modal, setModal] = useState("");
  const [pixSection, setPixSection] = useState("");
  const [pixMessage, setPixMessage] = useState("");
  const [proposalSent, setProposalSent] = useState(false);
  const [installmentSection, setInstallmentSection] = useState("");
  const [installmentMessage, setInstallmentMessage] = useState("");

  useEffect(() => {
    if (screen !== "splash") return;
    const timer = setTimeout(() => setScreen("login"), 2500);
    return () => clearTimeout(timer);
  }, [screen]);

  function handleLogin(event) {
    event.preventDefault();

    if (!loginCpf.trim() || !loginPassword.trim()) {
      setLoginMessage("Preencha seu CPF e sua senha para continuar.");
      return;
    }

    setLoginMessage("");
    setScreen("app");
  }

  if (screen === "splash") {
    return (
      <div
        className="cred-splash"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(7,20,37,.08), rgba(7,20,37,.88)), url(${splashImage})`
        }}
      >
        <div className="splash-content">
          <div className="splash-logo">cred<span>+</span></div>
          <p>Seu dinheiro. Suas escolhas. Seu Cred+.</p>
          <div className="splash-loader"><span /></div>
        </div>
        <small className="splash-version">CRED+ • SERVIÇOS FINANCEIROS</small>
      </div>
    );
  }

  if (screen === "login") {
    return (
      <div className="login-screen">
        <div className="login-glow" />
        <div className="login-content">
          <div className="login-brand">
            <div className="logo">cred<span>+</span></div>
            <span>SEJA BEM-VINDO</span>
          </div>

          <div className="login-heading">
            <span className="eyebrow">SUA CONTA CRED+</span>
            <h1>Que bom ter você aqui.</h1>
            <p>Entre na sua conta para acessar seus serviços financeiros.</p>
          </div>

          <form className="login-card" onSubmit={handleLogin}>
            <div className="login-card-heading">
              <h2>Acessar minha conta</h2>
              <p>Informe seus dados de acesso.</p>
            </div>

            <label htmlFor="login-cpf">CPF</label>
            <div className="login-input-wrap">
              <CreditCard />
              <input
                id="login-cpf"
                type="text"
                inputMode="numeric"
                placeholder="Digite seu CPF"
                value={loginCpf}
                onChange={event => setLoginCpf(event.target.value)}
              />
            </div>

            <label htmlFor="login-password">Senha</label>
            <div className="login-input-wrap">
              <LockKeyhole />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                value={loginPassword}
                onChange={event => setLoginPassword(event.target.value)}
              />
              <button
                type="button"
                className="login-eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <button
              type="button"
              className="login-forgot"
              onClick={() => setLoginMessage("A recuperação de senha será disponibilizada em uma próxima versão.")}
            >
              Esqueci minha senha
            </button>

            {loginMessage && (
              <div className="login-message">
                <AlertCircle />
                <span>{loginMessage}</span>
              </div>
            )}

            <button type="submit" className="login-submit">
              Entrar na minha conta <ChevronRight />
            </button>

            <div className="login-security">
              <ShieldCheck />
              <span>Seus dados devem ser protegidos por uma conexão segura.</span>
            </div>
          </form>

          <div className="login-footer">
            <p>Precisa de ajuda? <strong>Fale com o Cred+</strong></p>
            <small>Cred+ • Protótipo demonstrativo</small>
          </div>
        </div>
      </div>
    );
  }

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
    setInstallmentSection("");
    setInstallmentMessage("");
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

    const titles = {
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
          <h2>{titles[pixSection]}</h2>
          <p>Consulte as opções disponíveis nesta área.</p>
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
            <button className="pix-primary-button" type="submit">Continuar <ChevronRight /></button>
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
            <p>No momento, não há propostas de crédito disponíveis para consulta. Você pode solicitar uma análise.</p>
          </div>
        </div>
        <div className="request-credit-card">
          <div className="request-credit-icon"><HandCoins /></div>
          <span className="eyebrow">QUER SOLICITAR CRÉDITO?</span>
          <h3>Vamos analisar sua solicitação.</h3>
          <p>Envie uma solicitação para que nossa equipe possa avaliar as possibilidades disponíveis.</p>
          <button className="request-credit-button" onClick={() => setProposalSent(true)} disabled={proposalSent}>
            {proposalSent ? "Solicitação enviada" : "Solicitar proposta"}
            {proposalSent ? <ShieldCheck /> : <ChevronRight />}
          </button>
        </div>
        {proposalSent && (
          <div className="proposal-success">
            <div className="proposal-success-icon"><ShieldCheck /></div>
            <div>
              <strong>Solicitação enviada com sucesso!</strong>
              <p>Esta confirmação é demonstrativa. Nenhuma solicitação foi enviada a uma instituição financeira.</p>
              <small>Integração de atendimento necessária para receber solicitações reais.</small>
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

  function renderInstallments() {
    if (installmentSection) {
      const details = {
        negociacao: {
          title: "Negociação",
          description: "Consulte as possibilidades para negociar parcelas em aberto."
        },
        adiantamento: {
          title: "Adiantamento",
          description: "Consulte as condições para antecipar o pagamento de parcelas."
        }
      };
      const selected = details[installmentSection];

      return (
        <section className="installments-page">
          <button className="back-button" onClick={() => {
            setInstallmentSection("");
            setInstallmentMessage("");
          }}>
            <ChevronRight /> Voltar para parcelas
          </button>
          <div className="installment-detail-heading">
            <div className="page-icon">
              {installmentSection === "negociacao" ? <Handshake /> : <CalendarCheck />}
            </div>
            <span className="eyebrow">ÁREA DE PARCELAS</span>
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
          </div>
          <div className="installment-detail-card">
            <div className="pix-large-icon">
              {installmentSection === "negociacao" ? <Handshake /> : <CalendarCheck />}
            </div>
            <h3>
              {installmentSection === "negociacao"
                ? "Vamos encontrar uma solução."
                : "Antecipe suas parcelas."}
            </h3>
            <p>
              {installmentSection === "negociacao"
                ? "Quando houver parcelas registradas, você poderá consultar as opções de negociação disponíveis."
                : "Quando houver um contrato ativo, você poderá consultar as parcelas disponíveis para antecipação."}
            </p>
            <button className="pix-primary-button" onClick={() => setInstallmentMessage(
              installmentSection === "negociacao"
                ? "A consulta de negociação estará disponível quando houver dados reais de contrato."
                : "A opção de adiantamento estará disponível quando houver parcelas registradas."
            )}>
              {installmentSection === "negociacao" ? "Consultar negociação" : "Consultar adiantamento"}
              <ChevronRight />
            </button>
          </div>
          {installmentMessage && (
            <div className="pix-feedback">
              <ShieldCheck />
              <p>{installmentMessage}</p>
              <button onClick={() => setInstallmentMessage("")}>Fechar</button>
            </div>
          )}
          <div className="pix-demo-warning">
            <LockKeyhole />
            <span>Ambiente demonstrativo. Nenhuma alteração ou pagamento real será realizado.</span>
          </div>
        </section>
      );
    }

    return (
      <section className="installments-page">
        <div className="installments-heading">
          <div className="page-icon"><CalendarDays /></div>
          <span className="eyebrow">ACOMPANHAMENTO FINANCEIRO</span>
          <h2>Minhas parcelas</h2>
          <p>Acompanhe seu empréstimo e a situação dos pagamentos.</p>
        </div>
        <div className="loan-summary-card">
          <span className="eyebrow">VALOR EMPRESTADO</span>
          <h3>R$ 0,00</h3>
          <span className="loan-demo-label">Nenhum empréstimo registrado</span>
          <div className="loan-summary-footer">
            <span>Contrato demonstrativo</span>
            <Wallet />
          </div>
        </div>
        <div className="installment-stats">
          <div className="installment-stat">
            <span className="stat-icon blue"><CalendarDays /></span>
            <strong>0</strong>
            <small>Total de parcelas</small>
          </div>
          <div className="installment-stat">
            <span className="stat-icon green"><CheckCircle2 /></span>
            <strong>0</strong>
            <small>Parcelas pagas</small>
          </div>
          <div className="installment-stat">
            <span className="stat-icon red"><AlertTriangle /></span>
            <strong>0</strong>
            <small>Parcelas atrasadas</small>
          </div>
        </div>
        <div className="installment-progress-card">
          <div className="installment-progress-heading">
            <strong>Progresso do pagamento</strong>
            <span>0%</span>
          </div>
          <div className="installment-progress-track">
            <div className="installment-progress-fill" />
          </div>
          <p>As informações de pagamento aparecerão quando houver um contrato ativo.</p>
        </div>
        <div className="installment-actions">
          <button onClick={() => setInstallmentSection("negociacao")}>
            <span className="installment-action-icon"><Handshake /></span>
            <span>
              <strong>Negociação</strong>
              <small>Consulte opções para negociar parcelas.</small>
            </span>
            <ChevronRight />
          </button>
          <button onClick={() => setInstallmentSection("adiantamento")}>
            <span className="installment-action-icon"><CalendarCheck /></span>
            <span>
              <strong>Adiantamento</strong>
              <small>Consulte opções para antecipar pagamentos.</small>
            </span>
            <ChevronRight />
          </button>
        </div>
        <div className="pix-demo-warning">
          <LockKeyhole />
          <span>Ambiente demonstrativo. Os valores e indicadores serão preenchidos com dados reais após a integração.</span>
        </div>
      </section>
    );
  }

  function renderProfile() {
    return (
      <div className="profile-modal-content">
        <div className="profile-avatar"><UserRound /></div>
        <span className="eyebrow">ÁREA DO CLIENTE</span>
        <h2>Minha conta</h2>
        <p className="profile-subtitle">Consulte suas informações cadastradas.</p>
        <div className="profile-fields">
          <div className="profile-field">
            <span><UserRound /> Nome completo</span>
            <strong>Cliente Cred+</strong>
          </div>
          <div className="profile-field">
            <span><CreditCard /> CPF</span>
            <strong>•••.•••.•••-••</strong>
          </div>
          <div className="profile-field">
            <span><Mail /> E-mail</span>
            <strong>Não informado</strong>
          </div>
          <div className="profile-field">
            <span><LockKeyhole /> Senha</span>
            <strong>••••••••••</strong>
          </div>
          <div className="profile-field">
            <span><MapPin /> Endereço</span>
            <strong>Não informado</strong>
          </div>
          <div className="profile-field">
            <span><Phone /> Telefone</span>
            <strong>Não informado</strong>
          </div>
        </div>
        <button className="profile-help-button" onClick={() => setModal("Ajuda")}>
          <Headphones /> Precisa de ajuda?
        </button>
        <p className="profile-demo-note">
          Informações ilustrativas. Os dados reais serão exibidos após a implementação do cadastro seguro.
        </p>
      </div>
    );
  }

  function content() {
    if (page === "Pix") return renderPix();
    if (page === "Créditos") return renderCredits();
    if (page === "Parcelas") return renderInstallments();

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
              <button onClick={() => openPage("Créditos")}>Ver créditos <ChevronRight /></button>
            </div>
            <div className="banner-icon"><HandCoins /></div>
          </section>
          <section className="statement-section">
            <div className="statement-heading">
              <div>
                <span className="eyebrow">MOVIMENTAÇÕES</span>
                <h2>Extrato</h2>
              </div>
              <button onClick={() => openPage("Extrato")}>Ver tudo <ChevronRight /></button>
            </div>
            <div className="statement-empty">
              <Clock3 />
              <div>
                <strong>Nenhuma movimentação</strong>
                <p>Suas movimentações aparecerão aqui.</p>
              </div>
            </div>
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
      Extrato: "Acompanhe todas as movimentações da sua conta."
    };
    const icons = { Contratos: FileText, Extrato: Clock3 };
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
        <div className="empty-state">
          <Icon />
          <h3>{page === "Contratos" ? "Nenhum contrato disponível" : "Nenhuma movimentação"}</h3>
          <p>As informações aparecerão aqui quando estiverem disponíveis.</p>
        </div>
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
            <button className="notification" onClick={() => setModal("Notificações")}><Bell /></button>
            <button className="profile-button" onClick={() => setModal("Meu perfil")}><UserRound /></button>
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
      <main className="main">{content()}</main>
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
            {modal === "Meu perfil" ? (
              renderProfile()
            ) : (
              <>
                <div className="modal-help-icon">
                  {modal === "Ajuda" ? <Headphones /> : <Bell />}
                </div>
                <h2>{modal}</h2>
                <p>
                  {modal === "Ajuda"
                    ? "Nossa área de atendimento será disponibilizada aqui. Você poderá tirar dúvidas sobre sua conta, créditos, parcelas e Pix."
                    : "Você ainda não possui notificações."}
                </p>
                <p className="modal-warning">
                  Ambiente demonstrativo: nenhum atendimento ou operação real está sendo realizado.
                </p>
                <button className="primary-button" onClick={() => setModal("")}>Entendi</button>
              </>
            )}
          </div>
        </div>
      )}
      <footer>Cred+ • Protótipo demonstrativo</footer>
    </div>
  );
}
