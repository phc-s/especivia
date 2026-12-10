/* Especivia — front-end em JavaScript puro. Os dados são simulados. */
const LOGO = "assets/logo.svg";

/* ---------- Ícones ---------- */
const PATHS = {
  accessibility: '<circle cx="12" cy="4.5" r="2.2"/><path d="M5 8.5h14M12 7v5m0 0-4 8m4-8 4 8"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4m8-4v4M3 10h18"/>',
  car: '<path d="m5 16-1-2 2-6h12l2 6-1 2"/><path d="M5 16h14v3H5zM7 19v2m10-2v2M7 13h.01M17 13h.01"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  ear: '<path d="M7 14V9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-6 0"/>',
  eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/>',
  location: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3m-4 0h8"/>',
  money: '<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="12" cy="12" r="3"/>',
  person: '<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  phone: '<path d="M7 3h3l2 5-2 2a15 15 0 0 0 4 4l2-2 5 2v3c0 2-2 4-4 4C9 20 4 15 3 7c0-2 2-4 4-4Z"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h3a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1A8 8 0 0 0 15 6l-.3-2.5h-4L10.5 6A8 8 0 0 0 9 7L6.6 6 4.5 9.5l2 1.5a7 7 0 0 0 0 2l-2 1.5L6.6 18 9 17a8 8 0 0 0 1.5 1l.3 2.5h4L15 18a8 8 0 0 0 1.5-1l2.4 1 2.1-3.5-2-1.5a7 7 0 0 0 .1-1Z"/>',
  shield: '<path d="M12 3 4 6v5c0 5 3 8 8 10 5-2 8-5 8-10V6l-8-3Zm-3 9 2 2 4-5"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9L12 3Z"/>',
  volume: '<path d="M5 9H2v6h3l5 4V5L5 9Z"/><path d="M14 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
  wheelchair: '<circle cx="11" cy="5" r="2"/><path d="M10 9v5h5l3 5M10 11H7a5 5 0 1 0 5 5"/>'
};
const icon = (name, size = 22) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]}</svg>`;

/* ---------- Dados ---------- */
const NEEDS = [
  { icon: "eye", label: "Deficiência visual", summary: "Baixa visão ou ausência total de visão.",
    characteristics: "Pode haver dificuldade para reconhecer obstáculos, placas, desníveis e localizar o veículo.",
    needs: "Orientação verbal, comunicação objetiva e apoio seguro no embarque e desembarque.",
    adaptations: ["Motorista treinado", "Espaço para cão-guia", "Avisos por voz"] },
  { icon: "ear", label: "Deficiência auditiva", summary: "Perda parcial ou total da audição.",
    characteristics: "Alertas sonoros e chamadas de voz podem não ser percebidos com clareza.",
    needs: "Comunicação por texto, sinais visuais e confirmação das etapas da viagem no aplicativo.",
    adaptations: ["Chat com motorista", "Alertas visuais", "Identificação clara"] },
  { icon: "accessibility", label: "Mobilidade reduzida", summary: "Dificuldade temporária ou permanente para se deslocar.",
    characteristics: "Pode incluir uso de bengala, muletas, próteses, idade avançada ou recuperação de lesão.",
    needs: "Mais tempo para embarcar, pouca distância a pé e parada em local plano e seguro.",
    adaptations: ["Degrau baixo", "Apoio lateral", "Embarque próximo"] },
  { icon: "wheelchair", label: "Uso de cadeira de rodas", summary: "Deslocamento com cadeira manual ou motorizada.",
    characteristics: "O passageiro pode viajar na própria cadeira e precisar de espaço adicional.",
    needs: "Entrada sem transferência, área interna livre e fixação segura durante todo o trajeto.",
    adaptations: ["Rampa ou elevador", "Ancoragem", "Cinto de 3 pontos"] },
  { icon: "person", label: "Necessidade de acompanhante", summary: "Apoio de outra pessoa durante a viagem.",
    characteristics: "O acompanhante pode auxiliar na comunicação, orientação ou cuidado pessoal.",
    needs: "Assento adicional garantido e embarque conjunto, sem separar o passageiro de sua rede de apoio.",
    adaptations: ["Lugar reservado", "Embarque conjunto", "Espaço adicional"] }
];

const DRIVERS = [
  { name: "Carlos Mendes", initials: "CM", rating: "4,9", trips: "328 viagens", car: "Chevrolet Spin • Branca", price: "R$ 28,50", time: "5 min", tags: ["Rampa", "Ancoragem"], featured: true, match: "100% compatível" },
  { name: "Ana Rodrigues", initials: "AR", rating: "4,8", trips: "214 viagens", car: "Fiat Doblò • Prata", price: "R$ 31,20", time: "3 min", tags: ["Elevador", "Espaço extra"], featured: false, match: "92% compatível" },
  { name: "João Ribeiro", initials: "JR", rating: "4,9", trips: "190 viagens", car: "Citroën Aircross • Azul", price: "R$ 33,00", time: "8 min", tags: ["Rampa", "Cão-guia"], featured: false, match: "88% compatível" }
];

/* ---------- Estado ---------- */
const state = {
  screen: "splash", history: [],
  origin: "Rua das Flores, 125", destination: "",
  driver: DRIVERS[0], trip: "idle",
  screenReader: false, largeText: false, highContrast: false, listening: false,
  needs: ["Uso de cadeira de rodas", "Necessidade de acompanhante"],
  priorities: ["Embarque acessível", "Trajeto confortável", "Veículo compatível"],
  profile: { name: "Marina Oliveira", email: "marina.oliveira@email.com", phone: "(11) 99876-5432", birthDate: "18/06/1992" },
  draft: null, form: {},
  login: { email: "marina@especivia.com", password: "123456" },
  role: "passenger", adaptations: ["Rampa"], expanded: "Uso de cadeira de rodas",
  showFilters: false, filter: "Todos", online: true, loading: "", confirm: false
};

/* ---------- Componentes ---------- */
const esc = (v = "") => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const btn = (label, action, { loading = false } = {}) =>
  `<button class="primary-button" data-action="${action}" ${loading ? 'disabled aria-busy="true"' : ""}>
    ${loading ? '<span class="button-spinner"></span> Aguarde...' : label + icon("arrow", 21)}</button>`;
const header = (title, action = "") =>
  `<header class="top-header"><button class="icon-button" data-action="back" aria-label="Voltar">${icon("back")}</button><h1>${title}</h1><div class="header-action">${action}</div></header>`;
const field = (label, placeholder, ic, { type = "text", model = "" } = {}) => {
  const value = model.startsWith("login.") ? state.login[model.slice(6)] : state.form[model] || "";
  return `<label class="field"><span>${label}</span><span class="field__input">${icon(ic, 20)}<input type="${type}" placeholder="${placeholder}" aria-label="${label}" data-model="${model}" value="${esc(value)}"></span></label>`;
};
const logo = () => `<div class="logo logo--compact" aria-label="Especivia"><span class="logo__mark"><img src="${LOGO}" alt=""></span><span>Especivia</span></div>`;
const bottomNav = active =>
  `<nav class="bottom-nav" aria-label="Navegação principal">${[["home", "home", "Início"], ["drivers", "car", "Viagens"], ["profile", "person", "Perfil"]]
    .map(([s, i, l]) => `<button class="${active === s ? "active" : ""}" data-action="go" data-value="${s}">${icon(i, 23)}<span>${l}</span></button>`).join("")}</nav>`;
const mapView = (tracking = false) =>
  `<div class="map ${tracking ? "map--tracking" : ""}" role="img" aria-label="Mapa da região com rota da viagem">
    <span class="block block--one"></span><span class="block block--two"></span><span class="block block--three"></span>
    <svg class="map-route" viewBox="0 0 320 180" aria-hidden="true"><path d="M40 140 C75 125 72 80 120 88 S190 145 235 110 250 55 286 42"/></svg>
    <span class="map-pin map-pin--start">${icon("location", 18)}</span>
    <span class="map-pin map-pin--end">${icon(tracking ? "car" : "location", 18)}</span>
    ${tracking ? '<span class="driver-bubble">Seu motorista</span>' : ""}
  </div>`;
const toggle = (on, action, label, value = "") =>
  `<button class="toggle ${on ? "on" : ""}" data-action="${action}" data-value="${value}" aria-pressed="${on}" aria-label="${label}"><span></span></button>`;
const screenEl = (classes, content) => `<main class="screen ${classes}">${content}</main>`;
const destinationName = () => state.destination.trim() || "Shopping Central";

/* ---------- Telas ---------- */
const SCREENS = {
  splash: () => screenEl("splash", `
    <div class="splash__glow"></div>
    <div class="splash__brand">
      <div class="splash__logo-showcase"><span class="logo-orbit logo-orbit--one"></span><span class="logo-orbit logo-orbit--two"></span><img src="${LOGO}" alt="Símbolo da Especivia"></div>
      <span class="splash__eyebrow">MOBILIDADE ACESSÍVEL</span><h1>Especivia</h1><p>Mobilidade para todos</p>
    </div>
    <div class="splash__footer">
      <p>Liberdade para ir onde você quiser, com conforto e segurança.</p>
      ${btn("Começar", "go-login")}
      <div class="trust-line">${icon("shield", 17)} Viagens seguras e acessíveis</div>
    </div>`),

  login: () => screenEl("auth-screen", `
    <div class="auth-header">${logo()}</div>
    <div class="auth-intro"><span class="eyebrow">Bem-vindo de volta</span><h1>Vamos seguir juntos?</h1><p>Entre para encontrar um transporte que entende suas necessidades.</p></div>
    <div class="form-stack">
      ${field("E-mail", "seuemail@exemplo.com", "mail", { type: "email", model: "login.email" })}
      ${field("Senha", "Digite sua senha", "lock", { type: "password", model: "login.password" })}
      <button class="text-link align-right" data-action="toast" data-value="Enviamos as instruções de recuperação para seu e-mail.">Esqueci minha senha</button>
      ${btn("Entrar", "login", { loading: state.loading === "login" })}
    </div>
    <div class="divider"><span>ou</span></div>
    <button class="outline-button" data-action="go" data-value="role">Criar uma conta</button>
    <p class="legal">Ao continuar, você concorda com nossos <button data-action="toast" data-value="Termos de uso abertos.">Termos</button> e <button data-action="toast" data-value="Política de privacidade aberta.">Política de Privacidade</button>.</p>`),

  role: () => screenEl("padded-screen", `
    ${header("Criar conta")}
    <section class="section-intro"><span class="step-label">PASSO 1 DE 3</span><h2>Como você quer usar a Especivia?</h2><p>Escolha uma opção para personalizarmos sua experiência.</p></section>
    <div class="role-list">${[["passenger", "person", "Sou passageiro", "Quero encontrar transportes acessíveis"], ["driver", "car", "Sou motorista", "Tenho um veículo adaptado"], ["company", "shield", "Sou uma empresa", "Quero gerenciar minha frota"]]
      .map(([id, i, t, d]) => `<button class="role-card ${state.role === id ? "selected" : ""}" data-action="role" data-value="${id}" aria-pressed="${state.role === id}">
        <span class="role-card__icon">${icon(i, 28)}</span><span class="role-card__copy"><strong>${t}</strong><small>${d}</small></span>
        <span class="radio">${state.role === id ? "<span></span>" : ""}</span></button>`).join("")}</div>
    <div class="sticky-action">${btn("Continuar", "continue-role")}</div>`),

  passenger: () => screenEl("padded-screen", `
    ${header("Perfil do passageiro")}
    <div class="progress"><span style="width:66%"></span></div>
    <section class="section-intro compact"><span class="step-label">PASSO 2 DE 3</span><h2>Conte um pouco sobre você</h2><p>Assim encontramos a melhor experiência para cada viagem.</p></section>
    <div class="form-stack tight">
      ${field("Nome completo", "Como você quer ser chamado?", "person", { model: "p-name" })}
      ${field("Celular", "(00) 00000-0000", "phone", { type: "tel", model: "p-phone" })}
      ${field("Data de nascimento", "DD / MM / AAAA", "calendar", { model: "p-birth" })}
    </div>
    <section class="access-section">
      <h3>Quais recursos você precisa?</h3><p>Selecione quantos forem necessários.</p>
      <div class="option-grid">${NEEDS.map((n, i) => {
        const on = state.needs.includes(n.label);
        return `<button class="option-card ${on ? "selected" : ""}" data-action="need-option" data-value="${i}" aria-pressed="${on}">${icon(n.icon, 25)}<span>${n.label}</span>${on ? `<i>${icon("check", 13)}</i>` : ""}</button>`;
      }).join("")}</div>
      <button class="learn-access-link" data-action="go" data-value="accessibility-guide">${icon("accessibility", 18)} Entenda cada necessidade e adaptação ${icon("chevron", 17)}</button>
    </section>
    ${btn("Finalizar cadastro", "go-home")}`),

  "driver-register": () => screenEl("padded-screen", `
    ${header("Perfil do motorista")}
    <div class="progress"><span style="width:66%"></span></div>
    <section class="section-intro compact"><span class="step-label">PASSO 2 DE 3</span><h2>Você e seu veículo</h2><p>Seus dados serão verificados para garantir viagens seguras.</p></section>
    <div class="form-stack tight">
      ${field("Nome completo", "Digite seu nome", "person", { model: "d-name" })}
      <div class="field-row">${field("CNH", "Nº do registro", "shield", { model: "d-cnh" })}${field("Validade", "MM/AAAA", "calendar", { model: "d-valid" })}</div>
      ${field("Veículo", "Marca e modelo", "car", { model: "d-car" })}
      <div class="field-row">${field("Placa", "ABC-1D23", "car", { model: "d-plate" })}${field("Ano", "2022", "calendar", { model: "d-year" })}</div>
    </div>
    <section class="access-section"><h3>Adaptações do veículo</h3><div class="chip-row">${["Rampa", "Elevador", "Ancoragem", "Espaço extra"].map(a => {
      const on = state.adaptations.includes(a);
      return `<button class="select-chip ${on ? "selected" : ""}" data-action="adaptation" data-value="${a}" aria-pressed="${on}">${on ? icon("check", 15) : ""}${a}</button>`;
    }).join("")}</div></section>
    ${btn("Enviar para análise", "go-driver-panel")}`),

  home: () => screenEl("app-screen with-nav", `
    <header class="home-header">
      <div><span>Olá, ${esc(state.profile.name.split(" ")[0])}</span><h1>Para onde vamos?</h1></div>
      <div class="home-header-actions">
        <button class="reader-button ${state.screenReader ? "active" : ""}" data-action="reader" aria-pressed="${state.screenReader}" aria-label="${state.screenReader ? "Desativar" : "Ativar"} leitura de tela">${icon("volume", 20)}</button>
        <button class="avatar-button" data-action="go" data-value="profile" aria-label="Abrir perfil">${esc(state.profile.name[0])}</button>
      </div>
    </header>
    <section class="location-card" aria-label="Planejar nova viagem">
      <label class="location-line"><span class="dot dot--blue"></span><span><small>Sua localização</small><input data-model="origin" value="${esc(state.origin)}" aria-label="Origem da viagem" placeholder="Informe o ponto de partida"></span></label>
      <div class="location-separator"></div>
      <label class="location-line"><span class="dot dot--coral"></span><span><small>Para onde?</small><input data-model="destination" value="${esc(state.destination)}" aria-label="Destino da viagem" placeholder="Digite ou fale seu destino"></span>
        <button type="button" class="voice-search ${state.listening ? "listening" : ""}" data-action="voice" aria-label="${state.listening ? "Ouvindo destino" : "Pesquisar destino por voz"}">${icon("mic", 20)}</button></label>
      ${state.listening ? '<div class="listening-status" role="status"><i></i> Ouvindo... diga seu destino ou um comando</div>' : ""}
    </section>
    ${mapView()}
    <section class="home-content">
      ${state.trip === "active" ? `<button class="active-trip-card" data-action="go" data-value="tracking"><span>${icon("car", 21)}</span><p><small>VIAGEM EM ANDAMENTO</small><strong>${state.driver.name} chega em 3 min</strong></p>${icon("chevron", 18)}</button>` : ""}
      <button class="smart-route-card" data-action="go" data-value="route-settings"><span class="smart-route-icon">${icon("route")}</span><span><small>ROTA PERSONALIZADA ATIVA</small><strong>Segura e acessível para você</strong><em>Rampa · embarque plano · menos barreiras</em></span>${icon("chevron", 18)}</button>
      ${btn("Encontrar transporte", "search", { loading: state.loading === "search" })}
      <div class="safety-card"><span>${icon("shield", 23)}</span><div><strong>Viaje com tranquilidade</strong><small>Todos os motoristas são verificados</small></div></div>
    </section>`) + bottomNav("home"),

  drivers: () => {
    const list = DRIVERS.filter(d => state.filter === "Todos" || d.tags.includes(state.filter));
    return screenEl("app-screen", `
      ${header("Transportes próximos", `<button class="icon-button ${state.showFilters ? "selected" : ""}" data-action="filters" aria-expanded="${state.showFilters}" aria-label="Abrir filtros de veículos">${icon("settings", 20)}</button>`)}
      <div class="route-summary"><div><span class="dot dot--blue"></span><span>${esc(state.origin)}</span></div><div><span class="dot dot--coral"></span><strong>${esc(destinationName())}</strong></div><button data-action="go" data-value="home">Editar</button></div>
      ${state.showFilters ? `<section class="filter-panel" aria-label="Filtros de acessibilidade"><strong>Recurso do veículo</strong><div>${["Todos", "Rampa", "Elevador", "Ancoragem"].map(f => `<button class="${state.filter === f ? "active" : ""}" data-action="filter" data-value="${f}" aria-pressed="${state.filter === f}">${f}</button>`).join("")}</div></section>` : ""}
      <button class="route-rationale" data-action="go" data-value="route-settings"><span>${icon("shield", 19)}</span><p><strong>Ordenado pela melhor adequação</strong><small>Priorizamos acessibilidade, não apenas rapidez.</small></p>${icon("chevron", 17)}</button>
      <div class="results-head"><strong>${list.length} ${list.length === 1 ? "opção compatível" : "opções compatíveis"}</strong><span>${icon("clock", 17)} 16 min de viagem</span></div>
      <div class="driver-list">${list.map(d => `
        <button class="driver-card" data-action="select-driver" data-value="${DRIVERS.indexOf(d)}" aria-label="${d.name}, avaliação ${d.rating}, veículo ${d.car}, preço ${d.price}, chegada em ${d.time}, ${d.match}">
          ${d.featured ? '<span class="recommended">MELHOR PARA VOCÊ</span>' : ""}
          <div class="driver-card__top"><span class="driver-avatar">${d.initials}<i></i></span><span class="driver-info"><strong>${d.name}</strong><small>${icon("star", 15)} ${d.rating} <em>•</em> ${d.trips}</small></span><span class="driver-price"><strong>${d.price}</strong><small>${d.time}</small></span></div>
          <div class="vehicle-line">${icon("car", 19)}<span>${d.car}</span></div>
          <span class="match-label">${icon("check", 13)} ${d.match}</span>
          <div class="chip-row small">${d.tags.map(t => `<span class="tag">${icon(t === "Elevador" ? "accessibility" : "wheelchair", 15)}${t}</span>`).join("")}</div>
        </button>`).join("") || `<div class="empty-state" role="status">${icon("car", 30)}<strong>Nenhum veículo com esse filtro</strong><p>Tente outro recurso de acessibilidade.</p></div>`}
      </div>`);
  },

  request: () => {
    const d = state.driver;
    return screenEl("padded-screen request-screen", `
      ${header("Confirmar viagem")}
      <section class="selected-driver"><span class="driver-avatar large">${d.initials}<i></i></span><div><strong>${d.name}</strong><small>${icon("star", 15)} ${d.rating} · ${d.car}</small></div><button data-action="toast" data-value="Ligação para ${d.name} iniciada." aria-label="Ligar para ${d.name}">${icon("phone", 21)}</button></section>
      <section class="trip-route-card">
        <div><span class="route-icon blue">${icon("location", 17)}</span><p><small>EMBARQUE</small><strong>${esc(state.origin)}</strong><span>Ponto acessível confirmado</span></p></div><i></i>
        <div><span class="route-icon coral">${icon("location", 17)}</span><p><small>DESTINO</small><strong>${esc(destinationName())}</strong><span>Entrada acessível selecionada</span></p></div>
      </section>
      <section class="route-fit-card">
        <div class="route-fit-head"><span>${icon("shield", 19)}</span><p><strong>Rota adequada para você</strong><small>4 min a mais para uma viagem sem barreiras</small></p><b>100%</b></div>
        <ul><li>${icon("check", 14)} Embarque em calçada plana e iluminada</li><li>${icon("check", 14)} Desembarque na entrada acessível</li><li>${icon("check", 14)} Veículo com rampa e ancoragem</li></ul>
        <button data-action="go" data-value="route-settings">Ver critérios da rota</button>
      </section>
      <section class="detail-list">
        <div><span>${icon("clock")} Tempo estimado</span><strong>16 min</strong></div>
        <div><span>${icon("route")} Distância</span><strong>6,4 km</strong></div>
        <div><span>${icon("wheelchair")} Acessibilidade</span><strong>Rampa + ancoragem</strong></div>
      </section>
      <section class="payment-card"><div><span class="payment-icon">${icon("money")}</span><p><small>FORMA DE PAGAMENTO</small><strong>Cartão final 4821</strong></p></div><button data-action="toast" data-value="Cartão final 4821 selecionado." aria-label="Alterar forma de pagamento">${icon("chevron", 19)}</button></section>
      <div class="fare-total"><span><small>Valor total</small><strong>Preço fixo, sem surpresas</strong></span><b>${d.price}</b></div>`) +
      `<div class="sticky-action">${btn("Solicitar transporte", "request", { loading: state.loading === "request" })}<p class="cancel-note">Cancelamento grátis por até 2 minutos</p></div>`;
  },

  tracking: () => {
    const d = state.driver;
    return screenEl("tracking-screen", `
      <div class="tracking-map">${mapView(true)}
        <button class="floating-back" data-action="go" data-value="home" aria-label="Voltar ao início">${icon("back")}</button>
        <button class="floating-help" data-action="toast" data-value="Central de segurança aberta. Compartilhamento de viagem disponível." aria-label="Abrir central de segurança">${icon("shield")}</button>
      </div>
      <section class="tracking-sheet">
        <div class="sheet-handle"></div>
        <span class="status-pill"><i></i> MOTORISTA A CAMINHO</span>
        <h1>Chega em <strong>3 minutos</strong></h1><p>${d.name} está indo até você</p>
        <div class="tracking-driver"><span class="driver-avatar large">${d.initials}<i></i></span><div><strong>${d.name}</strong><small>${icon("star", 15)} ${d.rating} · ${d.car}</small></div><span class="plate">ABC-1D23</span></div>
        <div class="contact-actions">
          <button data-action="toast" data-value="Ligando para ${d.name}.">${icon("phone")}<span>Ligar</span></button>
          <button data-action="toast" data-value="Mensagem automática enviada: Já estou no local.">${icon("mail")}<span>Mensagem</span></button>
          <button data-action="toast" data-value="Contato de segurança notificado sobre sua viagem.">${icon("shield")}<span>Segurança</span></button>
        </div>
        <div class="pickup-note">${icon("location")}<div><small>LOCAL DE EMBARQUE</small><strong>${esc(state.origin)}</strong></div></div>
        <button class="text-link center" data-action="ask-cancel">Cancelar viagem</button>
      </section>`);
  },

  "driver-panel": () => screenEl("app-screen with-nav driver-panel", `
    <header class="panel-header"><div><span>Boa tarde, Roberto</span><h1>Painel do motorista</h1></div><button class="icon-button light" data-action="toast" data-value="Você tem uma nova solicitação de corrida." aria-label="Abrir notificações">${icon("bell")}</button></header>
    <section class="availability-card"><div><span class="status-dot ${state.online ? "online" : ""}"></span><p><strong>${state.online ? "Você está disponível" : "Você está offline"}</strong><small>${state.online ? "Recebendo solicitações próximas" : "Ative para receber corridas"}</small></p></div>${toggle(state.online, "online", "Alternar disponibilidade")}</section>
    <section class="earnings-card"><span>GANHOS DE HOJE</span><h2>R$ 186,40</h2><p>${icon("route", 18)} 6 corridas <i></i> ${icon("clock", 18)} 4h 20min</p><div class="earnings-progress"><span></span></div><small>R$ 63,60 para sua meta diária</small></section>
    <section class="stats-grid">
      <div><span class="stat-icon blue">${icon("star")}</span><p><strong>4,9</strong><small>Avaliação</small></p></div>
      <div><span class="stat-icon green">${icon("check")}</span><p><strong>96%</strong><small>Aceitação</small></p></div>
    </section>
    <section class="next-rides">
      <div class="section-title"><h3>Próximas corridas</h3><button data-action="toast" data-value="Exibindo todas as corridas agendadas.">Ver todas</button></div>
      <button class="ride-card" data-action="toast" data-value="Detalhes da corrida de Marina: embarque às 15:40."><span class="time-box"><strong>15:40</strong><small>HOJE</small></span><div><strong>Marina Oliveira</strong><small>6,4 km · Cadeira de rodas</small><span>Rua das Flores → Shopping Central</span></div>${icon("chevron")}</button>
      <button class="ride-card" data-action="toast" data-value="Detalhes da corrida de Paulo: embarque às 17:15."><span class="time-box soft"><strong>17:15</strong><small>HOJE</small></span><div><strong>Paulo Santos</strong><small>8,2 km · Mobilidade reduzida</small><span>Hospital Municipal → Centro</span></div>${icon("chevron")}</button>
    </section>`) + bottomNav("home"),

  profile: () => {
    const n = state.needs.length;
    const menu = [
      ["person", "Dados pessoais", "Nome, telefone e e-mail", "edit-profile"],
      ["wheelchair", "Minhas acessibilidades", `${n} ${n === 1 ? "necessidade configurada" : "necessidades configuradas"}`, "accessibility-guide"],
      ["route", "Preferências de rota", "Segurança e conforto em primeiro lugar", "route-settings"],
      ["calendar", "Histórico de viagens", "12 viagens realizadas", ""],
      ["settings", "Configurações", "Leitura de tela, fonte e contraste", "settings"]
    ];
    return screenEl("app-screen with-nav profile-screen", `
      <header class="profile-header">${logo()}<button class="icon-button light" data-action="toast" data-value="Você não tem novas notificações." aria-label="Abrir notificações">${icon("bell")}</button></header>
      <section class="profile-hero"><span class="profile-avatar">${esc(initials(state.profile.name))}<i>${icon("check", 12)}</i></span><h1>${esc(state.profile.name)}</h1><p>Passageira desde março de 2024</p><span class="verified">${icon("shield", 15)} Perfil verificado</span></section>
      <section class="profile-menu">${menu.map(([i, l, t, s]) => `<button ${s ? `data-action="go" data-value="${s}"` : 'data-action="toast" data-value="Histórico: sua última viagem foi para o Shopping Central."'}><span class="menu-icon">${icon(i)}</span><p><strong>${l}</strong><small>${t}</small></p>${icon("chevron", 19)}</button>`).join("")}</section>
      <button class="support-card" data-action="toast" data-value="Atendimento iniciado. Um especialista responderá em instantes."><span>${icon("phone")}</span><p><strong>Precisa de ajuda?</strong><small>Nossa equipe está disponível 24h</small></p>${icon("chevron")}</button>
      <button class="logout" data-action="logout">Sair da conta</button>`) + bottomNav("profile");
  },

  "accessibility-guide": () => screenEl("app-screen guide-screen", `
    ${header("Minhas acessibilidades")}
    <section class="guide-intro"><span>${icon("accessibility", 24)}</span><div><h2>Uma viagem feita para você</h2><p>Selecione suas necessidades. Usaremos essas informações para escolher veículos, motoristas e rotas compatíveis.</p></div></section>
    <div class="need-list">${NEEDS.map((n, i) => {
      const on = state.needs.includes(n.label), open = state.expanded === n.label;
      return `<article class="need-card ${on ? "selected" : ""}">
        <button class="need-card__head" data-action="expand" data-value="${i}" aria-expanded="${open}"><span class="need-icon">${icon(n.icon, 23)}</span><span><strong>${n.label}</strong><small>${n.summary}</small></span>${icon("chevron", 18)}</button>
        ${open ? `<div class="need-details">
          <div><strong>Características</strong><p>${n.characteristics}</p></div>
          <div><strong>Durante a viagem</strong><p>${n.needs}</p></div>
          <strong>Adaptações recomendadas</strong>
          <div class="adaptation-tags">${n.adaptations.map(a => `<span>${icon("check", 12)}${a}</span>`).join("")}</div>
          <button class="need-toggle ${on ? "active" : ""}" data-action="need" data-value="${i}">${icon(on ? "check" : "accessibility", 17)}${on ? "Incluída no meu perfil" : "Adicionar ao meu perfil"}</button>
        </div>` : ""}
      </article>`;
    }).join("")}</div>`) +
    `<div class="guide-footer"><p>${icon("shield", 16)} Suas informações são privadas e usadas apenas para melhorar suas viagens.</p>${btn("Salvar preferências", "save-needs")}</div>`,

  "route-settings": () => screenEl("app-screen route-settings-screen", `
    ${header("Rota adequada")}
    <section class="route-hero"><span>${icon("route", 27)}</span><h2>Nem sempre a mais rápida.<br>Sempre a melhor para você.</h2><p>A Especivia compara barreiras, pontos de parada e veículos antes de sugerir seu trajeto.</p></section>
    <section class="route-profile-summary"><div><small>PERFIL ATIVO</small><strong>${esc(state.profile.name.split(" ")[0])} · Cadeira de rodas</strong></div><button data-action="go" data-value="accessibility-guide">Editar perfil</button></section>
    <section class="priority-section"><h3>O que devemos priorizar?</h3><p>Você pode alterar estas escolhas a qualquer momento.</p>
      <div class="priority-list">${[["Embarque acessível", "Calçada plana, iluminada e com espaço para rampa", "location"], ["Trajeto confortável", "Evita vias esburacadas, curvas bruscas e lombadas", "route"], ["Veículo compatível", "Somente veículos com suas adaptações essenciais", "car"], ["Desembarque seguro", "Entrada acessível e menor distância até o destino", "shield"]]
        .map(([l, t, i]) => { const on = state.priorities.includes(l); return `<button class="${on ? "active" : ""}" data-action="priority" data-value="${l}" aria-pressed="${on}"><span>${icon(i, 21)}</span><p><strong>${l}</strong><small>${t}</small></p><i>${on ? icon("check", 13) : ""}</i></button>`; }).join("")}</div>
    </section>
    <section class="route-comparison"><div class="comparison-head"><h3>Como escolhemos</h3><span>Exemplo de hoje</span></div>
      <div class="route-choice chosen"><span>${icon("shield")}</span><p><small>RECOMENDADA</small><strong>Rota acessível · 16 min</strong><em>Embarque plano · entrada acessível · via confortável</em></p>${icon("check", 19)}</div>
      <div class="route-choice"><span>${icon("clock")}</span><p><small>MAIS RÁPIDA</small><strong>Rota direta · 12 min</strong><em>Inclui calçada estreita e trecho irregular</em></p><b>+ 2 barreiras</b></div>
    </section>`) +
    `<div class="route-settings-footer">${btn("Usar estas preferências", "save-route")}</div>`,

  settings: () => {
    const row = (i, title, text, key, label) =>
      `<div class="setting-row"><span class="setting-icon">${icon(i)}</span><p><strong>${title}</strong><small>${text}</small></p>${toggle(state[key], "setting", label, key)}</div>`;
    return screenEl("app-screen settings-screen", `
      ${header("Configurações")}
      <section class="settings-intro"><span>${icon("accessibility", 25)}</span><div><h2>Acessibilidade do aplicativo</h2><p>Ajuste a experiência para navegar com mais autonomia e conforto.</p></div></section>
      <section class="settings-group" aria-labelledby="assistive-title"><h3 id="assistive-title">Recursos assistivos</h3>
        ${row("volume", "Leitura de tela", "Lê títulos, botões, menus e informações ao receber foco.", "screenReader", "Alternar leitura de tela")}
        <button class="screen-reader-test" data-action="test-voice">${icon("volume", 18)} Testar leitura em voz alta</button>
        ${row("accessibility", "Texto ampliado", "Aumenta fontes e espaçamento em todo o aplicativo.", "largeText", "Alternar texto ampliado")}
        ${row("eye", "Alto contraste", "Reforça contornos, textos e controles interativos.", "highContrast", "Alternar alto contraste")}
      </section>
      <section class="voice-help"><span>${icon("mic", 23)}</span><div><strong>Comandos por voz</strong><p>Na tela inicial, toque no microfone e diga “ir para Shopping Central”, “abrir perfil”, “abrir viagens” ou “ativar leitor”.</p></div></section>`);
  },

  "edit-profile": () => {
    const d = state.draft || (state.draft = { ...state.profile });
    const input = (label, key, type = "text") => `<label><span>${label}</span><input type="${type}" data-model="draft.${key}" value="${esc(d[key])}"></label>`;
    return screenEl("app-screen edit-profile-screen", `
      ${header("Dados pessoais")}
      <div class="edit-avatar"><span>${esc(initials(d.name))}</span><button data-action="toast" data-value="Use uma foto em JPG ou PNG de até 5 MB.">Alterar foto</button></div>
      <section class="edit-form" aria-label="Editar dados pessoais">${input("Nome completo", "name")}${input("E-mail", "email", "email")}${input("Celular", "phone", "tel")}${input("Data de nascimento", "birthDate")}</section>`) +
      `<div class="edit-profile-footer">${btn("Salvar alterações", "save-profile")}</div>`;
  }
};

function initials(name) {
  return name.trim().split(/\s+/).map(p => p[0] || "").slice(0, 2).join("");
}

/* ---------- Renderização e navegação ---------- */
const stage = document.getElementById("stage");
const view = document.getElementById("view");
const overlay = document.getElementById("overlay");
const toastBox = document.createElement("div");
const dialogBox = document.createElement("div");
const fabBox = document.createElement("div");
overlay.append(fabBox, toastBox, dialogBox);
let pending, toastTimer;

function render(keep = true) {
  const scroller = view.querySelector(".screen, .tracking-sheet");
  const top = keep && scroller ? scroller.scrollTop : 0;
  const active = document.activeElement;
  const key = keep && view.contains(active) && active.dataset.action
    ? `[data-action="${active.dataset.action}"][data-value="${active.dataset.value || ""}"], [data-action="${active.dataset.action}"]:not([data-value])` : null;

  stage.classList.toggle("large-text", state.largeText);
  stage.classList.toggle("high-contrast", state.highContrast);
  view.innerHTML = SCREENS[state.screen]();
  fabBox.innerHTML = state.screenReader && state.screen !== "home"
    ? `<button class="reader-fab" data-action="reader" aria-label="Desativar leitura de tela">${icon("volume", 21)}</button>` : "";

  const next = view.querySelector(".screen");
  if (next) next.scrollTop = top;
  if (key) view.querySelector(key)?.focus({ preventScroll: true });
}

function go(screen, { back = false } = {}) {
  clearTimeout(pending);
  state.loading = "";
  if (!back && screen !== state.screen) state.history.push(state.screen);
  if (screen !== "edit-profile") state.draft = null;
  state.screen = screen;
  render(false);
  if (state.screenReader) {
    const heading = view.querySelector("h1, h2")?.textContent;
    if (heading) setTimeout(() => speak(`Tela atual: ${heading}`), 200);
  }
}
const goBack = () => go(state.history.pop() || "home", { back: true });

function wait(name, ms, done) {
  state.loading = name;
  render();
  pending = setTimeout(() => { state.loading = ""; done(); }, ms);
}

function notify(message, type = "success") {
  clearTimeout(toastTimer);
  toastBox.innerHTML = `<div class="app-toast ${type}" role="${type === "error" ? "alert" : "status"}"><span>${icon(type === "success" ? "check" : "bell", 17)}</span>${esc(message)}</div>`;
  toastTimer = setTimeout(() => { toastBox.innerHTML = ""; }, 3200);
}

function setConfirm(open) {
  state.confirm = open;
  view.inert = open;
  dialogBox.innerHTML = open ? `<div class="dialog-backdrop"><section class="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-text">
    <span>${icon("shield", 27)}</span><h2 id="dialog-title">Cancelar esta viagem?</h2><p id="dialog-text">Seu motorista já está a caminho. Nesta demonstração, nenhum valor será cobrado.</p>
    <div><button data-action="close-dialog">Voltar</button><button data-action="confirm-cancel">Confirmar</button></div></section></div>` : "";
  if (open) dialogBox.querySelector("button").focus();
}

/* ---------- Voz ---------- */
function speak(text) {
  if (!("speechSynthesis" in window)) return notify("A leitura em voz alta não está disponível neste navegador.", "error");
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text.replace(/\s+/g, " ").trim());
  utterance.lang = "pt-BR";
  utterance.rate = 0.95;
  speechSynthesis.speak(utterance);
}

function setReader(on) {
  state.screenReader = on;
  render();
  notify(`Leitura de tela ${on ? "ativada" : "desativada"}.`);
  if (on) speak("Leitura de tela ativada. Navegue usando a tecla Tab.");
  else window.speechSynthesis?.cancel();
}

function voiceCommand(spoken) {
  const command = spoken.toLocaleLowerCase("pt-BR");
  if (command.includes("abrir perfil")) { go("profile"); notify("Abrindo seu perfil."); }
  else if (command.includes("abrir viagens") || command.includes("motoristas")) { go("drivers"); notify("Abrindo opções de viagem."); }
  else if (command.includes("início") || command.includes("tela inicial")) go("home");
  else if (command.includes("desativar leitor")) setReader(false);
  else if (command.includes("ativar leitor")) setReader(true);
  else {
    state.destination = spoken.replace(/^(ir para|quero ir para|destino|pesquisar)\s*/i, "").replace(/\.$/, "").trim() || spoken;
    render();
    notify(`Destino definido como ${state.destination}.`);
  }
}

function startVoice() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return notify("Seu navegador não oferece reconhecimento de voz. Digite o destino no campo.", "error");
  if (state.listening) return;
  const recognition = new Recognition();
  recognition.lang = "pt-BR";
  recognition.onstart = () => { state.listening = true; render(); };
  recognition.onend = () => { state.listening = false; if (state.screen === "home") render(); };
  recognition.onerror = () => notify("Não conseguimos ouvir. Verifique a permissão do microfone e tente novamente.", "error");
  recognition.onresult = e => { state.listening = false; voiceCommand(e.results[0][0].transcript); };
  recognition.start();
}

/* ---------- Ações ---------- */
const flip = (list, item) => list.includes(item) ? list.filter(v => v !== item) : [...list, item];

const ACTIONS = {
  go: v => go(v),
  back: goBack,
  "go-login": () => go("login"),
  "go-home": () => go("home"),
  "go-driver-panel": () => go("driver-panel"),
  toast: v => notify(v),
  logout: () => { state.history = []; go("login"); },
  login: () => {
    const { email, password } = state.login;
    if (!email.includes("@") || password.length < 6) return notify("Informe um e-mail válido e uma senha com pelo menos 6 caracteres.", "error");
    wait("login", 700, () => { go("home"); notify("Login realizado com sucesso."); });
  },
  role: v => { state.role = v; render(); },
  "continue-role": () => go(state.role === "passenger" ? "passenger" : "driver-register"),
  "need-option": v => { state.needs = flip(state.needs, NEEDS[v].label); render(); },
  adaptation: v => { state.adaptations = flip(state.adaptations, v); render(); },
  reader: () => setReader(!state.screenReader),
  voice: startVoice,
  search: () => {
    if (!state.origin.trim() || !state.destination.trim()) return notify("Informe a origem e o destino antes de buscar.", "error");
    wait("search", 900, () => { go("drivers"); notify("Encontramos 3 transportes compatíveis."); });
  },
  filters: () => { state.showFilters = !state.showFilters; render(); },
  filter: v => { state.filter = v; render(); notify(v === "Todos" ? "Exibindo todos os veículos." : `Filtro ${v} aplicado.`); },
  "select-driver": v => { state.driver = DRIVERS[v]; go("request"); },
  request: () => wait("request", 1200, () => {
    state.trip = "active";
    state.history = ["home"];
    state.screen = "home";
    go("tracking");
    notify(`${state.driver.name} aceitou sua viagem.`);
    if (state.screenReader) speak(`${state.driver.name} aceitou sua viagem e chega em 3 minutos.`);
  }),
  "ask-cancel": () => setConfirm(true),
  "close-dialog": () => setConfirm(false),
  "confirm-cancel": () => { setConfirm(false); state.trip = "idle"; state.history = []; go("home"); notify("Viagem cancelada. Nenhuma cobrança foi realizada."); },
  online: () => { state.online = !state.online; render(); notify(`Disponibilidade ${state.online ? "ativada" : "pausada"}.`); },
  expand: v => { state.expanded = state.expanded === NEEDS[v].label ? "" : NEEDS[v].label; render(); },
  need: v => {
    const { label } = NEEDS[v];
    state.needs = flip(state.needs, label);
    render();
    notify(`${label}: ${state.needs.includes(label) ? "adicionada ao" : "removida do"} perfil.`);
  },
  "save-needs": () => { goBack(); notify("Preferências de acessibilidade salvas."); },
  priority: v => { state.priorities = flip(state.priorities, v); render(); },
  "save-route": () => { goBack(); notify("Critérios de rota atualizados."); },
  setting: key => {
    if (key === "screenReader") return setReader(!state.screenReader);
    state[key] = !state[key];
    render();
    notify(`${key === "largeText" ? "Texto ampliado" : "Alto contraste"} ${state[key] ? "ativado" : "desativado"}.`);
  },
  "test-voice": () => speak("Leitura de tela da Especivia funcionando. Use a tecla Tab para navegar pelos elementos."),
  "save-profile": () => {
    const d = state.draft;
    if (!d.name.trim() || !d.email.includes("@") || d.phone.length < 8) return notify("Revise nome, e-mail e telefone antes de salvar.", "error");
    state.profile = { ...d };
    goBack();
    notify("Dados pessoais atualizados.");
  }
};

document.addEventListener("click", e => {
  const el = e.target.closest("[data-action]");
  if (el) ACTIONS[el.dataset.action]?.(el.dataset.value);
});

document.addEventListener("input", e => {
  const model = e.target.dataset.model;
  if (!model) return;
  const [group, key] = model.split(".");
  if (key) state[group][key] = e.target.value;
  else if (group === "origin" || group === "destination") state[group] = e.target.value;
  else state.form[group] = e.target.value;
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && state.confirm) setConfirm(false);
  if (e.key === "Enter" && e.target.matches("input")) {
    const action = { login: "login", home: "search", "edit-profile": "save-profile" }[state.screen];
    if (action && !state.loading) ACTIONS[action]();
  }
});

document.addEventListener("focusin", e => {
  if (!state.screenReader) return;
  const t = e.target;
  const text = t.getAttribute("aria-label") || t.innerText || "";
  if (text.trim()) speak(text.slice(0, 400));
});

render();
