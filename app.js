const LOGO = "assets/logo.svg";

const ICON_PATHS = {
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

function createIcon(name, size = 22) {
  const path = ICON_PATHS[name] || "";
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" 
         stroke="currentColor" stroke-width="1.8" stroke-linecap="round" 
         stroke-linejoin="round" aria-hidden="true">
      ${path}
    </svg>
  `;
}

const ACCESSIBILITY_NEEDS = [
  {
    icon: "eye",
    label: "Deficiência visual",
    summary: "Baixa visão ou ausência total de visão.",
    characteristics: "Pode haver dificuldade para reconhecer obstáculos, placas, desníveis e localizar o veículo.",
    needs: "Orientação verbal, comunicação objetiva e apoio seguro no embarque e desembarque.",
    adaptations: ["Motorista treinado", "Espaço para cão-guia", "Avisos por voz"]
  },
  {
    icon: "ear",
    label: "Deficiência auditiva",
    summary: "Perda parcial ou total da audição.",
    characteristics: "Alertas sonoros e chamadas de voz podem não ser percebidos com clareza.",
    needs: "Comunicação por texto, sinais visuais e confirmação das etapas da viagem no aplicativo.",
    adaptations: ["Chat com motorista", "Alertas visuais", "Identificação clara"]
  },
  {
    icon: "accessibility",
    label: "Mobilidade reduzida",
    summary: "Dificuldade temporária ou permanente para se deslocar.",
    characteristics: "Pode incluir uso de bengala, muletas, próteses, idade avançada ou recuperação de lesão.",
    needs: "Mais tempo para embarcar, pouca distância a pé e parada em local plano e seguro.",
    adaptations: ["Degrau baixo", "Apoio lateral", "Embarque próximo"]
  },
  {
    icon: "wheelchair",
    label: "Uso de cadeira de rodas",
    summary: "Deslocamento com cadeira manual ou motorizada.",
    characteristics: "O passageiro pode viajar na própria cadeira e precisar de espaço adicional.",
    needs: "Entrada sem transferência, área interna livre e fixação segura durante todo o trajeto.",
    adaptations: ["Rampa ou elevador", "Ancoragem", "Cinto de 3 pontos"]
  },
  {
    icon: "person",
    label: "Necessidade de acompanhante",
    summary: "Apoio de outra pessoa durante a viagem.",
    characteristics: "O acompanhante pode auxiliar na comunicação, orientação ou cuidado pessoal.",
    needs: "Assento adicional garantido e embarque conjunto, sem separar o passageiro de sua rede de apoio.",
    adaptations: ["Lugar reservado", "Embarque conjunto", "Espaço adicional"]
  }
];

const DRIVERS = [
  {
    name: "Carlos Mendes",
    initials: "CM",
    rating: "4,9",
    trips: "328 viagens",
    car: "Chevrolet Spin • Branca",
    price: "R$ 28,50",
    time: "5 min",
    tags: ["Rampa", "Ancoragem"],
    featured: true,
    match: "100% compatível"
  },
  {
    name: "Ana Rodrigues",
    initials: "AR",
    rating: "4,8",
    trips: "214 viagens",
    car: "Fiat Doblò • Prata",
    price: "R$ 31,20",
    time: "3 min",
    tags: ["Elevador", "Espaço extra"],
    featured: false,
    match: "92% compatível"
  },
  {
    name: "João Ribeiro",
    initials: "JR",
    rating: "4,9",
    trips: "190 viagens",
    car: "Citroën Aircross • Azul",
    price: "R$ 33,00",
    time: "8 min",
    tags: ["Rampa", "Cão-guia"],
    featured: false,
    match: "88% compatível"
  }
];

const state = {
  currentScreen: "splash",
  screenHistory: [],

  origin: "Rua das Flores, 125",
  destination: "",
  selectedDriver: DRIVERS[0],
  tripStatus: "idle", 
  screenReader: false,
  largeText: false,
  highContrast: false,
  isListening: false,

  userNeeds: ["Uso de cadeira de rodas", "Necessidade de acompanhante"],
  routePriorities: ["Embarque acessível", "Trajeto confortável", "Veículo compatível"],
  driverAdaptations: ["Rampa"],
  expandedNeed: "Uso de cadeira de rodas",

  profile: {
    name: "Marina Oliveira",
    email: "marina.oliveira@email.com",
    phone: "(11) 99876-5432",
    birthDate: "18/06/1992"
  },
  profileDraft: null,
  formInputs: {},
  loginInputs: {
    email: "marina@especivia.com",
    password: "123456"
  },

  selectedRole: "passenger",
  showFilters: false,
  activeFilter: "Todos",
  driverOnline: true,
  loadingAction: "",
  isCancelDialogOpen: false
};

function escapeHTML(text = "") {
  const replacements = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };
  return String(text).replace(/[&<>"']/g, char => replacements[char]);
}

function getInitials(fullName) {
  const words = fullName.trim().split(/\s+/);
  const firstTwoWords = words.slice(0, 2);
  return firstTwoWords.map(word => word[0] || "").join("");
}

function toggleArrayItem(array, item) {
  if (array.includes(item)) {
    return array.filter(existingItem => existingItem !== item);
  } else {
    return [...array, item];
  }
}

function getDestinationName() {
  return state.destination.trim() || "Shopping Central";
}

function createPrimaryButton(label, actionName, isLoading = false) {
  if (isLoading) {
    return `
      <button class="primary-button" data-action="${actionName}" disabled aria-busy="true">
        <span class="button-spinner"></span> Aguarde...
      </button>
    `;
  }

  return `
    <button class="primary-button" data-action="${actionName}">
      ${label} ${createIcon("arrow", 21)}
    </button>
  `;
}

function createHeader(title, rightButtonHTML = "") {
  return `
    <header class="top-header">
      <button class="icon-button" data-action="back" aria-label="Voltar">
        ${createIcon("back")}
      </button>
      <h1>${title}</h1>
      <div class="header-action">${rightButtonHTML}</div>
    </header>
  `;
}

function createInputField(label, placeholder, iconName, options = {}) {
  const type = options.type || "text";
  const model = options.model || "";

  let currentValue = "";
  if (model.startsWith("login.")) {
    const fieldName = model.replace("login.", "");
    currentValue = state.loginInputs[fieldName];
  } else {
    currentValue = state.formInputs[model] || "";
  }

  return `
    <label class="field">
      <span>${label}</span>
      <span class="field__input">
        ${createIcon(iconName, 20)}
        <input type="${type}" placeholder="${placeholder}" aria-label="${label}" 
               data-model="${model}" value="${escapeHTML(currentValue)}">
      </span>
    </label>
  `;
}

function createLogo() {
  return `
    <div class="logo logo--compact" aria-label="Especivia">
      <span class="logo__mark"><img src="${LOGO}" alt=""></span>
      <span>Especivia</span>
    </div>
  `;
}

function createBottomNav(activeTab) {
  const tabs = [
    { screen: "home", icon: "home", label: "Início" },
    { screen: "drivers", icon: "car", label: "Viagens" },
    { screen: "profile", icon: "person", label: "Perfil" }
  ];

  const buttonsHTML = tabs.map(tab => {
    const activeClass = activeTab === tab.screen ? "active" : "";
    return `
      <button class="${activeClass}" data-action="go" data-value="${tab.screen}">
        ${createIcon(tab.icon, 23)}
        <span>${tab.label}</span>
      </button>
    `;
  }).join("");

  return `<nav class="bottom-nav" aria-label="Navegação principal">${buttonsHTML}</nav>`;
}

function createMapView(isTracking = false) {
  const trackingClass = isTracking ? "map--tracking" : "";
  const endIcon = isTracking ? "car" : "location";
  const driverBubble = isTracking ? '<span class="driver-bubble">Seu motorista</span>' : "";

  return `
    <div class="map ${trackingClass}" role="img" aria-label="Mapa da região com rota da viagem">
      <span class="block block--one"></span>
      <span class="block block--two"></span>
      <span class="block block--three"></span>
      <svg class="map-route" viewBox="0 0 320 180" aria-hidden="true">
        <path d="M40 140 C75 125 72 80 120 88 S190 145 235 110 250 55 286 42"/>
      </svg>
      <span class="map-pin map-pin--start">${createIcon("location", 18)}</span>
      <span class="map-pin map-pin--end">${createIcon(endIcon, 18)}</span>
      ${driverBubble}
    </div>
  `;
}

function createToggleSwitch(isOn, actionName, ariaLabel, value = "") {
  const onClass = isOn ? "on" : "";
  return `
    <button class="toggle ${onClass}" data-action="${actionName}" data-value="${value}" 
            aria-pressed="${isOn}" aria-label="${ariaLabel}">
      <span></span>
    </button>
  `;
}

function wrapInScreen(classes, innerHTML) {
  return `<main class="screen ${classes}">${innerHTML}</main>`;
}

const SCREENS = {
  splash() {
    return wrapInScreen("splash", `
      <div class="splash__glow"></div>
      <div class="splash__brand">
        <div class="splash__logo-showcase">
          <span class="logo-orbit logo-orbit--one"></span>
          <span class="logo-orbit logo-orbit--two"></span>
          <img src="${LOGO}" alt="Símbolo da Especivia">
        </div>
        <span class="splash__eyebrow">MOBILIDADE ACESSÍVEL</span>
        <h1>Especivia</h1>
        <p>Mobilidade para todos</p>
      </div>
      <div class="splash__footer">
        <p>Liberdade para ir onde você quiser, com conforto e segurança.</p>
        ${createPrimaryButton("Começar", "go-login")}
        <div class="trust-line">${createIcon("shield", 17)} Viagens seguras e acessíveis</div>
      </div>
    `);
  },

  login() {
    const isLoading = state.loadingAction === "login";
    return wrapInScreen("auth-screen", `
      <div class="auth-header">${createLogo()}</div>
      <div class="auth-intro">
        <span class="eyebrow">Bem-vindo de volta</span>
        <h1>Vamos seguir juntos?</h1>
        <p>Entre para encontrar um transporte que entende suas necessidades.</p>
      </div>
      <div class="form-stack">
        ${createInputField("E-mail", "seuemail@exemplo.com", "mail", { type: "email", model: "login.email" })}
        ${createInputField("Senha", "Digite sua senha", "lock", { type: "password", model: "login.password" })}
        <button class="text-link align-right" data-action="toast" data-value="Enviamos as instruções de recuperação para seu e-mail.">
          Esqueci minha senha
        </button>
        ${createPrimaryButton("Entrar", "login", isLoading)}
      </div>
      <div class="divider"><span>ou</span></div>
      <button class="outline-button" data-action="go" data-value="role">Criar uma conta</button>
      <p class="legal">
        Ao continuar, você concorda com nossos 
        <button data-action="toast" data-value="Termos de uso abertos.">Termos</button> e 
        <button data-action="toast" data-value="Política de privacidade aberta.">Política de Privacidade</button>.
      </p>
    `);
  },

  role() {
    const roles = [
      { id: "passenger", icon: "person", title: "Sou passageiro", desc: "Quero encontrar transportes acessíveis" },
      { id: "driver", icon: "car", title: "Sou motorista", desc: "Tenho um veículo adaptado" },
      { id: "company", icon: "shield", title: "Sou uma empresa", desc: "Quero gerenciar minha frota" }
    ];

    const roleCardsHTML = roles.map(role => {
      const isSelected = state.selectedRole === role.id;
      return `
        <button class="role-card ${isSelected ? "selected" : ""}" data-action="role" data-value="${role.id}" aria-pressed="${isSelected}">
          <span class="role-card__icon">${createIcon(role.icon, 28)}</span>
          <span class="role-card__copy">
            <strong>${role.title}</strong>
            <small>${role.desc}</small>
          </span>
          <span class="radio">${isSelected ? "<span></span>" : ""}</span>
        </button>
      `;
    }).join("");

    return wrapInScreen("padded-screen", `
      ${createHeader("Criar conta")}
      <section class="section-intro">
        <span class="step-label">PASSO 1 DE 3</span>
        <h2>Como você quer usar a Especivia?</h2>
        <p>Escolha uma opção para personalizarmos sua experiência.</p>
      </section>
      <div class="role-list">${roleCardsHTML}</div>
      <div class="sticky-action">${createPrimaryButton("Continuar", "continue-role")}</div>
    `);
  },

  passenger() {
    const needsHTML = ACCESSIBILITY_NEEDS.map((need, index) => {
      const isSelected = state.userNeeds.includes(need.label);
      return `
        <button class="option-card ${isSelected ? "selected" : ""}" data-action="need-option" data-value="${index}" aria-pressed="${isSelected}">
          ${createIcon(need.icon, 25)}
          <span>${need.label}</span>
          ${isSelected ? `<i>${createIcon("check", 13)}</i>` : ""}
        </button>
      `;
    }).join("");

    return wrapInScreen("padded-screen", `
      ${createHeader("Perfil do passageiro")}
      <div class="progress"><span style="width:66%"></span></div>
      <section class="section-intro compact">
        <span class="step-label">PASSO 2 DE 3</span>
        <h2>Conte um pouco sobre você</h2>
        <p>Assim encontramos a melhor experiência para cada viagem.</p>
      </section>
      <div class="form-stack tight">
        ${createInputField("Nome completo", "Como você quer ser chamado?", "person", { model: "p-name" })}
        ${createInputField("Celular", "(00) 00000-0000", "phone", { type: "tel", model: "p-phone" })}
        ${createInputField("Data de nascimento", "DD / MM / AAAA", "calendar", { model: "p-birth" })}
      </div>
      <section class="access-section">
        <h3>Quais recursos você precisa?</h3>
        <p>Selecione quantos forem necessários.</p>
        <div class="option-grid">${needsHTML}</div>
        <button class="learn-access-link" data-action="go" data-value="accessibility-guide">
          ${createIcon("accessibility", 18)} Entenda cada necessidade e adaptação ${createIcon("chevron", 17)}
        </button>
      </section>
      ${createPrimaryButton("Finalizar cadastro", "go-home")}
    `);
  },

  "driver-register"() {
    const adaptations = ["Rampa", "Elevador", "Ancoragem", "Espaço extra"];
    const chipsHTML = adaptations.map(item => {
      const isSelected = state.driverAdaptations.includes(item);
      return `
        <button class="select-chip ${isSelected ? "selected" : ""}" data-action="adaptation" data-value="${item}" aria-pressed="${isSelected}">
          ${isSelected ? createIcon("check", 15) : ""}${item}
        </button>
      `;
    }).join("");

    return wrapInScreen("padded-screen", `
      ${createHeader("Perfil do motorista")}
      <div class="progress"><span style="width:66%"></span></div>
      <section class="section-intro compact">
        <span class="step-label">PASSO 2 DE 3</span>
        <h2>Você e seu veículo</h2>
        <p>Seus dados serão verificados para garantir viagens seguras.</p>
      </section>
      <div class="form-stack tight">
        ${createInputField("Nome completo", "Digite seu nome", "person", { model: "d-name" })}
        <div class="field-row">
          ${createInputField("CNH", "Nº do registro", "shield", { model: "d-cnh" })}
          ${createInputField("Validade", "MM/AAAA", "calendar", { model: "d-valid" })}
        </div>
        ${createInputField("Veículo", "Marca e modelo", "car", { model: "d-car" })}
        <div class="field-row">
          ${createInputField("Placa", "ABC-1D23", "car", { model: "d-plate" })}
          ${createInputField("Ano", "2022", "calendar", { model: "d-year" })}
        </div>
      </div>
      <section class="access-section">
        <h3>Adaptações do veículo</h3>
        <div class="chip-row">${chipsHTML}</div>
      </section>
      ${createPrimaryButton("Enviar para análise", "go-driver-panel")}
    `);
  },

  home() {
    const firstName = escapeHTML(state.profile.name.split(" ")[0]);
    const userInitial = escapeHTML(state.profile.name[0]);
    const isSearching = state.loadingAction === "search";

    const activeTripBanner = state.tripStatus === "active"
      ? `
        <button class="active-trip-card" data-action="go" data-value="tracking">
          <span>${createIcon("car", 21)}</span>
          <p>
            <small>VIAGEM EM ANDAMENTO</small>
            <strong>${state.selectedDriver.name} chega em 3 min</strong>
          </p>
          ${createIcon("chevron", 18)}
        </button>
      `
      : "";

    const listeningIndicator = state.isListening
      ? '<div class="listening-status" role="status"><i></i> Ouvindo... diga seu destino ou um comando</div>'
      : "";

    const screenHTML = wrapInScreen("app-screen with-nav", `
      <header class="home-header">
        <div>
          <span>Olá, ${firstName}</span>
          <h1>Para onde vamos?</h1>
        </div>
        <div class="home-header-actions">
          <button class="reader-button ${state.screenReader ? "active" : ""}" data-action="reader" 
                  aria-pressed="${state.screenReader}" 
                  aria-label="${state.screenReader ? "Desativar" : "Ativar"} leitura de tela">
            ${createIcon("volume", 20)}
          </button>
          <button class="avatar-button" data-action="go" data-value="profile" aria-label="Abrir perfil">
            ${userInitial}
          </button>
        </div>
      </header>

      <section class="location-card" aria-label="Planejar nova viagem">
        <label class="location-line">
          <span class="dot dot--blue"></span>
          <span>
            <small>Sua localização</small>
            <input data-model="origin" value="${escapeHTML(state.origin)}" aria-label="Origem da viagem" placeholder="Informe o ponto de partida">
          </span>
        </label>
        <div class="location-separator"></div>
        <label class="location-line">
          <span class="dot dot--coral"></span>
          <span>
            <small>Para onde?</small>
            <input data-model="destination" value="${escapeHTML(state.destination)}" aria-label="Destino da viagem" placeholder="Digite ou fale seu destino">
          </span>
          <button type="button" class="voice-search ${state.isListening ? "listening" : ""}" data-action="voice" 
                  aria-label="${state.isListening ? "Ouvindo destino" : "Pesquisar destino por voz"}">
            ${createIcon("mic", 20)}
          </button>
        </label>
        ${listeningIndicator}
      </section>

      ${createMapView()}

      <section class="home-content">
        ${activeTripBanner}
        <button class="smart-route-card" data-action="go" data-value="route-settings">
          <span class="smart-route-icon">${createIcon("route")}</span>
          <span>
            <small>ROTA PERSONALIZADA ATIVA</small>
            <strong>Segura e acessível para você</strong>
            <em>Rampa · embarque plano · menos barreiras</em>
          </span>
          ${createIcon("chevron", 18)}
        </button>

        ${createPrimaryButton("Encontrar transporte", "search", isSearching)}

        <div class="safety-card">
          <span>${createIcon("shield", 23)}</span>
          <div>
            <strong>Viaje com tranquilidade</strong>
            <small>Todos os motoristas são verificados</small>
          </div>
        </div>
      </section>
    `);

    return screenHTML + createBottomNav("home");
  },

  drivers() {
    const filteredDrivers = DRIVERS.filter(driver => {
      if (state.activeFilter === "Todos") return true;
      return driver.tags.includes(state.activeFilter);
    });

    const filterButtons = ["Todos", "Rampa", "Elevador", "Ancoragem"].map(filterName => {
      const isActive = state.activeFilter === filterName;
      return `<button class="${isActive ? "active" : ""}" data-action="filter" data-value="${filterName}" aria-pressed="${isActive}">${filterName}</button>`;
    }).join("");

    const filterPanelHTML = state.showFilters
      ? `<section class="filter-panel" aria-label="Filtros de acessibilidade"><strong>Recurso do veículo</strong><div>${filterButtons}</div></section>`
      : "";

    let driverCardsHTML = "";
    if (filteredDrivers.length > 0) {
      driverCardsHTML = filteredDrivers.map(driver => {
        const driverIndex = DRIVERS.indexOf(driver);
        const featuredBadge = driver.featured ? '<span class="recommended">MELHOR PARA VOCÊ</span>' : "";
        const tagsHTML = driver.tags.map(tag => {
          const tagIcon = tag === "Elevador" ? "accessibility" : "wheelchair";
          return `<span class="tag">${createIcon(tagIcon, 15)}${tag}</span>`;
        }).join("");

        return `
          <button class="driver-card" data-action="select-driver" data-value="${driverIndex}" 
                  aria-label="${driver.name}, avaliação ${driver.rating}, veículo ${driver.car}, preço ${driver.price}, chegada em ${driver.time}, ${driver.match}">
            ${featuredBadge}
            <div class="driver-card__top">
              <span class="driver-avatar">${driver.initials}<i></i></span>
              <span class="driver-info">
                <strong>${driver.name}</strong>
                <small>${createIcon("star", 15)} ${driver.rating} <em>•</em> ${driver.trips}</small>
              </span>
              <span class="driver-price">
                <strong>${driver.price}</strong>
                <small>${driver.time}</small>
              </span>
            </div>
            <div class="vehicle-line">${createIcon("car", 19)}<span>${driver.car}</span></div>
            <span class="match-label">${createIcon("check", 13)} ${driver.match}</span>
            <div class="chip-row small">${tagsHTML}</div>
          </button>
        `;
      }).join("");
    } else {
      driverCardsHTML = `
        <div class="empty-state" role="status">
          ${createIcon("car", 30)}
          <strong>Nenhum veículo com esse filtro</strong>
          <p>Tente outro recurso de acessibilidade.</p>
        </div>
      `;
    }

    const filterHeaderBtn = `
      <button class="icon-button ${state.showFilters ? "selected" : ""}" data-action="filters" 
              aria-expanded="${state.showFilters}" aria-label="Abrir filtros de veículos">
        ${createIcon("settings", 20)}
      </button>
    `;

    const countLabel = filteredDrivers.length === 1 ? "opção compatível" : "opções compatíveis";

    return wrapInScreen("app-screen", `
      ${createHeader("Transportes próximos", filterHeaderBtn)}
      <div class="route-summary">
        <div><span class="dot dot--blue"></span><span>${escapeHTML(state.origin)}</span></div>
        <div><span class="dot dot--coral"></span><strong>${escapeHTML(getDestinationName())}</strong></div>
        <button data-action="go" data-value="home">Editar</button>
      </div>
      ${filterPanelHTML}
      <button class="route-rationale" data-action="go" data-value="route-settings">
        <span>${createIcon("shield", 19)}</span>
        <p><strong>Ordenado pela melhor adequação</strong><small>Priorizamos acessibilidade, não apenas rapidez.</small></p>
        ${createIcon("chevron", 17)}
      </button>
      <div class="results-head">
        <strong>${filteredDrivers.length} ${countLabel}</strong>
        <span>${createIcon("clock", 17)} 16 min de viagem</span>
      </div>
      <div class="driver-list">${driverCardsHTML}</div>
    `);
  },

  request() {
    const driver = state.selectedDriver;
    const isRequesting = state.loadingAction === "request";

    const mainContent = wrapInScreen("padded-screen request-screen", `
      ${createHeader("Confirmar viagem")}
      <section class="selected-driver">
        <span class="driver-avatar large">${driver.initials}<i></i></span>
        <div>
          <strong>${driver.name}</strong>
          <small>${createIcon("star", 15)} ${driver.rating} · ${driver.car}</small>
        </div>
        <button data-action="toast" data-value="Ligação para ${driver.name} iniciada." aria-label="Ligar para ${driver.name}">
          ${createIcon("phone", 21)}
        </button>
      </section>

      <section class="trip-route-card">
        <div>
          <span class="route-icon blue">${createIcon("location", 17)}</span>
          <p><small>EMBARQUE</small><strong>${escapeHTML(state.origin)}</strong><span>Ponto acessível confirmado</span></p>
        </div>
        <i></i>
        <div>
          <span class="route-icon coral">${createIcon("location", 17)}</span>
          <p><small>DESTINO</small><strong>${escapeHTML(getDestinationName())}</strong><span>Entrada acessível selecionada</span></p>
        </div>
      </section>

      <section class="route-fit-card">
        <div class="route-fit-head">
          <span>${createIcon("shield", 19)}</span>
          <p><strong>Rota adequada para você</strong><small>4 min a mais para uma viagem sem barreiras</small></p>
          <b>100%</b>
        </div>
        <ul>
          <li>${createIcon("check", 14)} Embarque em calçada plana e iluminada</li>
          <li>${createIcon("check", 14)} Desembarque na entrada acessível</li>
          <li>${createIcon("check", 14)} Veículo com rampa e ancoragem</li>
        </ul>
        <button data-action="go" data-value="route-settings">Ver critérios da rota</button>
      </section>

      <section class="detail-list">
        <div><span>${createIcon("clock")} Tempo estimado</span><strong>16 min</strong></div>
        <div><span>${createIcon("route")} Distância</span><strong>6,4 km</strong></div>
        <div><span>${createIcon("wheelchair")} Acessibilidade</span><strong>Rampa + ancoragem</strong></div>
      </section>

      <section class="payment-card">
        <div>
          <span class="payment-icon">${createIcon("money")}</span>
          <p><small>FORMA DE PAGAMENTO</small><strong>Cartão final 4821</strong></p>
        </div>
        <button data-action="toast" data-value="Cartão final 4821 selecionado." aria-label="Alterar forma de pagamento">
          ${createIcon("chevron", 19)}
        </button>
      </section>

      <div class="fare-total">
        <span><small>Valor total</small><strong>Preço fixo, sem surpresas</strong></span>
        <b>${driver.price}</b>
      </div>
    `);

    const stickyFooter = `
      <div class="sticky-action">
        ${createPrimaryButton("Solicitar transporte", "request", isRequesting)}
        <p class="cancel-note">Cancelamento grátis por até 2 minutos</p>
      </div>
    `;

    return mainContent + stickyFooter;
  },

  tracking() {
    const driver = state.selectedDriver;
    return wrapInScreen("tracking-screen", `
      <div class="tracking-map">
        ${createMapView(true)}
        <button class="floating-back" data-action="go" data-value="home" aria-label="Voltar ao início">${createIcon("back")}</button>
        <button class="floating-help" data-action="toast" data-value="Central de segurança aberta. Compartilhamento de viagem disponível." aria-label="Abrir central de segurança">${createIcon("shield")}</button>
      </div>
      <section class="tracking-sheet">
        <div class="sheet-handle"></div>
        <span class="status-pill"><i></i> MOTORISTA A CAMINHO</span>
        <h1>Chega em <strong>3 minutos</strong></h1>
        <p>${driver.name} está indo até você</p>
        <div class="tracking-driver">
          <span class="driver-avatar large">${driver.initials}<i></i></span>
          <div>
            <strong>${driver.name}</strong>
            <small>${createIcon("star", 15)} ${driver.rating} · ${driver.car}</small>
          </div>
          <span class="plate">ABC-1D23</span>
        </div>
        <div class="contact-actions">
          <button data-action="toast" data-value="Ligando para ${driver.name}.">${createIcon("phone")}<span>Ligar</span></button>
          <button data-action="toast" data-value="Mensagem automática enviada: Já estou no local.">${createIcon("mail")}<span>Mensagem</span></button>
          <button data-action="toast" data-value="Contato de segurança notificado sobre sua viagem.">${createIcon("shield")}<span>Segurança</span></button>
        </div>
        <div class="pickup-note">
          ${createIcon("location")}
          <div><small>LOCAL DE EMBARQUE</small><strong>${escapeHTML(state.origin)}</strong></div>
        </div>
        <button class="text-link center" data-action="ask-cancel">Cancelar viagem</button>
      </section>
    `);
  },

  "driver-panel"() {
    const statusText = state.driverOnline ? "Você está disponível" : "Você está offline";
    const statusSubtext = state.driverOnline ? "Recebendo solicitações próximas" : "Ative para receber corridas";

    const screenHTML = wrapInScreen("app-screen with-nav driver-panel", `
      <header class="panel-header">
        <div><span>Boa tarde, Roberto</span><h1>Painel do motorista</h1></div>
        <button class="icon-button light" data-action="toast" data-value="Você tem uma nova solicitação de corrida." aria-label="Abrir notificações">
          ${createIcon("bell")}
        </button>
      </header>
      <section class="availability-card">
        <div>
          <span class="status-dot ${state.driverOnline ? "online" : ""}"></span>
          <p><strong>${statusText}</strong><small>${statusSubtext}</small></p>
        </div>
        ${createToggleSwitch(state.driverOnline, "online", "Alternar disponibilidade")}
      </section>
      <section class="earnings-card">
        <span>GANHOS DE HOJE</span>
        <h2>R$ 186,40</h2>
        <p>${createIcon("route", 18)} 6 corridas <i></i> ${createIcon("clock", 18)} 4h 20min</p>
        <div class="earnings-progress"><span></span></div>
        <small>R$ 63,60 para sua meta diária</small>
      </section>
      <section class="stats-grid">
        <div><span class="stat-icon blue">${createIcon("star")}</span><p><strong>4,9</strong><small>Avaliação</small></p></div>
        <div><span class="stat-icon green">${createIcon("check")}</span><p><strong>96%</strong><small>Aceitação</small></p></div>
      </section>
      <section class="next-rides">
        <div class="section-title">
          <h3>Próximas corridas</h3>
          <button data-action="toast" data-value="Exibindo todas as corridas agendadas.">Ver todas</button>
        </div>
        <button class="ride-card" data-action="toast" data-value="Detalhes da corrida de Marina: embarque às 15:40.">
          <span class="time-box"><strong>15:40</strong><small>HOJE</small></span>
          <div><strong>Marina Oliveira</strong><small>6,4 km · Cadeira de rodas</small><span>Rua das Flores → Shopping Central</span></div>
          ${createIcon("chevron")}
        </button>
        <button class="ride-card" data-action="toast" data-value="Detalhes da corrida de Paulo: embarque às 17:15.">
          <span class="time-box soft"><strong>17:15</strong><small>HOJE</small></span>
          <div><strong>Paulo Santos</strong><small>8,2 km · Mobilidade reduzida</small><span>Hospital Municipal → Centro</span></div>
          ${createIcon("chevron")}
        </button>
      </section>
    `);

    return screenHTML + createBottomNav("home");
  },

  profile() {
    const needsCount = state.userNeeds.length;
    const needsSubtitle = needsCount === 1
      ? "1 necessidade configurada"
      : `${needsCount} necessidades configuradas`;

    const menuItems = [
      { icon: "person", title: "Dados pessoais", subtitle: "Nome, telefone e e-mail", targetScreen: "edit-profile" },
      { icon: "wheelchair", title: "Minhas acessibilidades", subtitle: needsSubtitle, targetScreen: "accessibility-guide" },
      { icon: "route", title: "Preferências de rota", subtitle: "Segurança e conforto em primeiro lugar", targetScreen: "route-settings" },
      { icon: "calendar", title: "Histórico de viagens", subtitle: "12 viagens realizadas", targetScreen: "" },
      { icon: "settings", title: "Configurações", subtitle: "Leitura de tela, fonte e contraste", targetScreen: "settings" }
    ];

    const menuHTML = menuItems.map(item => {
      const actionAttr = item.targetScreen
        ? `data-action="go" data-value="${item.targetScreen}"`
        : `data-action="toast" data-value="Histórico: sua última viagem foi para o Shopping Central."`;

      return `
        <button ${actionAttr}>
          <span class="menu-icon">${createIcon(item.icon)}</span>
          <p><strong>${item.title}</strong><small>${item.subtitle}</small></p>
          ${createIcon("chevron", 19)}
        </button>
      `;
    }).join("");

    const screenHTML = wrapInScreen("app-screen with-nav profile-screen", `
      <header class="profile-header">
        ${createLogo()}
        <button class="icon-button light" data-action="toast" data-value="Você não tem novas notificações." aria-label="Abrir notificações">
          ${createIcon("bell")}
        </button>
      </header>
      <section class="profile-hero">
        <span class="profile-avatar">${escapeHTML(getInitials(state.profile.name))}<i>${createIcon("check", 12)}</i></span>
        <h1>${escapeHTML(state.profile.name)}</h1>
        <p>Passageira desde março de 2024</p>
        <span class="verified">${createIcon("shield", 15)} Perfil verificado</span>
      </section>
      <section class="profile-menu">${menuHTML}</section>
      <button class="support-card" data-action="toast" data-value="Atendimento iniciado. Um especialista responderá em instantes.">
        <span>${createIcon("phone")}</span>
        <p><strong>Precisa de ajuda?</strong><small>Nossa equipe está disponível 24h</small></p>
        ${createIcon("chevron")}
      </button>
      <button class="logout" data-action="logout">Sair da conta</button>
    `);

    return screenHTML + createBottomNav("profile");
  },

  "accessibility-guide"() {
    const cardsHTML = ACCESSIBILITY_NEEDS.map((need, index) => {
      const isSelected = state.userNeeds.includes(need.label);
      const isExpanded = state.expandedNeed === need.label;

      let detailsHTML = "";
      if (isExpanded) {
        const adaptationsHTML = need.adaptations.map(adaptation => `<span>${createIcon("check", 12)}${adaptation}</span>`).join("");
        const toggleButtonText = isSelected ? "Incluída no meu perfil" : "Adicionar ao meu perfil";
        const toggleButtonIcon = isSelected ? "check" : "accessibility";

        detailsHTML = `
          <div class="need-details">
            <div><strong>Características</strong><p>${need.characteristics}</p></div>
            <div><strong>Durante a viagem</strong><p>${need.needs}</p></div>
            <strong>Adaptações recomendadas</strong>
            <div class="adaptation-tags">${adaptationsHTML}</div>
            <button class="need-toggle ${isSelected ? "active" : ""}" data-action="need" data-value="${index}">
              ${createIcon(toggleButtonIcon, 17)} ${toggleButtonText}
            </button>
          </div>
        `;
      }

      return `
        <article class="need-card ${isSelected ? "selected" : ""}">
          <button class="need-card__head" data-action="expand" data-value="${index}" aria-expanded="${isExpanded}">
            <span class="need-icon">${createIcon(need.icon, 23)}</span>
            <span><strong>${need.label}</strong><small>${need.summary}</small></span>
            ${createIcon("chevron", 18)}
          </button>
          ${detailsHTML}
        </article>
      `;
    }).join("");

    const mainHTML = wrapInScreen("app-screen guide-screen", `
      ${createHeader("Minhas acessibilidades")}
      <section class="guide-intro">
        <span>${createIcon("accessibility", 24)}</span>
        <div>
          <h2>Uma viagem feita para você</h2>
          <p>Selecione suas necessidades. Usaremos essas informações para escolher veículos, motoristas e rotas compatíveis.</p>
        </div>
      </section>
      <div class="need-list">${cardsHTML}</div>
    `);

    const footerHTML = `
      <div class="guide-footer">
        <p>${createIcon("shield", 16)} Suas informações são privadas e usadas apenas para melhorar suas viagens.</p>
        ${createPrimaryButton("Salvar preferências", "save-needs")}
      </div>
    `;

    return mainHTML + footerHTML;
  },

  "route-settings"() {
    const priorityOptions = [
      { label: "Embarque acessível", desc: "Calçada plana, iluminada e com espaço para rampa", icon: "location" },
      { label: "Trajeto confortável", desc: "Evita vias esburacadas, curvas bruscas e lombadas", icon: "route" },
      { label: "Veículo compatível", desc: "Somente veículos com suas adaptações essenciais", icon: "car" },
      { label: "Desembarque seguro", desc: "Entrada acessível e menor distância até o destino", icon: "shield" }
    ];

    const prioritiesHTML = priorityOptions.map(option => {
      const isSelected = state.routePriorities.includes(option.label);
      return `
        <button class="${isSelected ? "active" : ""}" data-action="priority" data-value="${option.label}" aria-pressed="${isSelected}">
          <span>${createIcon(option.icon, 21)}</span>
          <p><strong>${option.label}</strong><small>${option.desc}</small></p>
          <i>${isSelected ? createIcon("check", 13) : ""}</i>
        </button>
      `;
    }).join("");

    const mainHTML = wrapInScreen("app-screen route-settings-screen", `
      ${createHeader("Rota adequada")}
      <section class="route-hero">
        <span>${createIcon("route", 27)}</span>
        <h2>Nem sempre a mais rápida.<br>Sempre a melhor para você.</h2>
        <p>A Especivia compara barreiras, pontos de parada e veículos antes de sugerir seu trajeto.</p>
      </section>
      <section class="route-profile-summary">
        <div><small>PERFIL ATIVO</small><strong>${escapeHTML(state.profile.name.split(" ")[0])} · Cadeira de rodas</strong></div>
        <button data-action="go" data-value="accessibility-guide">Editar perfil</button>
      </section>
      <section class="priority-section">
        <h3>O que devemos priorizar?</h3>
        <p>Você pode alterar estas escolhas a qualquer momento.</p>
        <div class="priority-list">${prioritiesHTML}</div>
      </section>
      <section class="route-comparison">
        <div class="comparison-head"><h3>Como escolhemos</h3><span>Exemplo de hoje</span></div>
        <div class="route-choice chosen">
          <span>${createIcon("shield")}</span>
          <p><small>RECOMENDADA</small><strong>Rota acessível · 16 min</strong><em>Embarque plano · entrada acessível · via confortável</em></p>
          ${createIcon("check", 19)}
        </div>
        <div class="route-choice">
          <span>${createIcon("clock")}</span>
          <p><small>MAIS RÁPIDA</small><strong>Rota direta · 12 min</strong><em>Inclui calçada estreita e trecho irregular</em></p>
          <b>+ 2 barreiras</b>
        </div>
      </section>
    `);

    return mainHTML + `<div class="route-settings-footer">${createPrimaryButton("Usar estas preferências", "save-route")}</div>`;
  },

  settings() {
    function createSettingRow(iconName, title, description, stateKey, ariaLabel) {
      return `
        <div class="setting-row">
          <span class="setting-icon">${createIcon(iconName)}</span>
          <p><strong>${title}</strong><small>${description}</small></p>
          ${createToggleSwitch(state[stateKey], "setting", ariaLabel, stateKey)}
        </div>
      `;
    }

    return wrapInScreen("app-screen settings-screen", `
      ${createHeader("Configurações")}
      <section class="settings-intro">
        <span>${createIcon("accessibility", 25)}</span>
        <div>
          <h2>Acessibilidade do aplicativo</h2>
          <p>Ajuste a experiência para navegar com mais autonomia e conforto.</p>
        </div>
      </section>
      <section class="settings-group" aria-labelledby="assistive-title">
        <h3 id="assistive-title">Recursos assistivos</h3>
        ${createSettingRow("volume", "Leitura de tela", "Lê títulos, botões, menus e informações ao receber foco.", "screenReader", "Alternar leitura de tela")}
        <button class="screen-reader-test" data-action="test-voice">${createIcon("volume", 18)} Testar leitura em voz alta</button>
        ${createSettingRow("accessibility", "Texto ampliado", "Aumenta fontes e espaçamento em todo o aplicativo.", "largeText", "Alternar texto ampliado")}
        ${createSettingRow("eye", "Alto contraste", "Reforça contornos, textos e controles interativos.", "highContrast", "Alternar alto contraste")}
      </section>
      <section class="voice-help">
        <span>${createIcon("mic", 23)}</span>
        <div>
          <strong>Comandos por voz</strong>
          <p>Na tela inicial, toque no microfone e diga “ir para Shopping Central”, “abrir perfil”, “abrir viagens” ou “ativar leitor”.</p>
        </div>
      </section>
    `);
  },

  "edit-profile"() {
    if (!state.profileDraft) {
      state.profileDraft = { ...state.profile };
    }
    const draft = state.profileDraft;

    function createEditInput(label, key, type = "text") {
      return `
        <label>
          <span>${label}</span>
          <input type="${type}" data-model="draft.${key}" value="${escapeHTML(draft[key])}">
        </label>
      `;
    }

    const mainHTML = wrapInScreen("app-screen edit-profile-screen", `
      ${createHeader("Dados pessoais")}
      <div class="edit-avatar">
        <span>${escapeHTML(getInitials(draft.name))}</span>
        <button data-action="toast" data-value="Use uma foto em JPG ou PNG de até 5 MB.">Alterar foto</button>
      </div>
      <section class="edit-form" aria-label="Editar dados pessoais">
        ${createEditInput("Nome completo", "name")}
        ${createEditInput("E-mail", "email", "email")}
        ${createEditInput("Celular", "phone", "tel")}
        ${createEditInput("Data de nascimento", "birthDate")}
      </section>
    `);

    return mainHTML + `<div class="edit-profile-footer">${createPrimaryButton("Salvar alterações", "save-profile")}</div>`;
  }
};

const stageElement = document.getElementById("stage");
const viewElement = document.getElementById("view");
const overlayElement = document.getElementById("overlay");

const toastContainer = document.createElement("div");
const dialogContainer = document.createElement("div");
const floatingButtonContainer = document.createElement("div");
overlayElement.append(floatingButtonContainer, toastContainer, dialogContainer);

let loadingTimer;
let toastTimer;

function render(preserveScrollAndFocus = true) {
  const scrollContainer = viewElement.querySelector(".screen, .tracking-sheet");
  const savedScrollTop = (preserveScrollAndFocus && scrollContainer) ? scrollContainer.scrollTop : 0;

  const activeEl = document.activeElement;
  let focusSelector = null;
  if (preserveScrollAndFocus && viewElement.contains(activeEl) && activeEl.dataset.action) {
    const action = activeEl.dataset.action;
    const value = activeEl.dataset.value || "";
    focusSelector = `[data-action="${action}"][data-value="${value}"], [data-action="${action}"]:not([data-value])`;
  }

  stageElement.classList.toggle("large-text", state.largeText);
  stageElement.classList.toggle("high-contrast", state.highContrast);

  const buildScreenHTML = SCREENS[state.currentScreen];
  viewElement.innerHTML = buildScreenHTML();

  if (state.screenReader && state.currentScreen !== "home") {
    floatingButtonContainer.innerHTML = `
      <button class="reader-fab" data-action="reader" aria-label="Desativar leitura de tela">
        ${createIcon("volume", 21)}
      </button>
    `;
  } else {
    floatingButtonContainer.innerHTML = "";
  }

  const newScreen = viewElement.querySelector(".screen");
  if (newScreen) newScreen.scrollTop = savedScrollTop;

  if (focusSelector) {
    const elementToFocus = viewElement.querySelector(focusSelector);
    if (elementToFocus) elementToFocus.focus({ preventScroll: true });
  }
}

function navigateTo(nextScreen, isGoingBack = false) {
  clearTimeout(loadingTimer);
  state.loadingAction = "";

  if (!isGoingBack && nextScreen !== state.currentScreen) {
    state.screenHistory.push(state.currentScreen);
  }

  if (nextScreen !== "edit-profile") {
    state.profileDraft = null;
  }

  state.currentScreen = nextScreen;
  render(false);

  if (state.screenReader) {
    const heading = viewElement.querySelector("h1, h2");
    if (heading && heading.textContent) {
      setTimeout(() => speakText(`Tela atual: ${heading.textContent}`), 200);
    }
  }
}

function navigateBack() {
  const previousScreen = state.screenHistory.pop() || "home";
  navigateTo(previousScreen, true);
}

function simulateLoading(actionName, delayMs, onComplete) {
  state.loadingAction = actionName;
  render();
  loadingTimer = setTimeout(() => {
    state.loadingAction = "";
    onComplete();
  }, delayMs);
}

function showToast(message, type = "success") {
  clearTimeout(toastTimer);
  const iconName = type === "success" ? "check" : "bell";
  const ariaRole = type === "error" ? "alert" : "status";

  toastContainer.innerHTML = `
    <div class="app-toast ${type}" role="${ariaRole}">
      <span>${createIcon(iconName, 17)}</span>${escapeHTML(message)}
    </div>
  `;

  toastTimer = setTimeout(() => {
    toastContainer.innerHTML = "";
  }, 3200);
}

function toggleCancelDialog(isOpen) {
  state.isCancelDialogOpen = isOpen;
  viewElement.inert = isOpen; 

  if (isOpen) {
    dialogContainer.innerHTML = `
      <div class="dialog-backdrop">
        <section class="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-text">
          <span>${createIcon("shield", 27)}</span>
          <h2 id="dialog-title">Cancelar esta viagem?</h2>
          <p id="dialog-text">Seu motorista já está a caminho. Nesta demonstração, nenhum valor será cobrado.</p>
          <div>
            <button data-action="close-dialog">Voltar</button>
            <button data-action="confirm-cancel">Confirmar</button>
          </div>
        </section>
      </div>
    `;
    dialogContainer.querySelector("button").focus();
  } else {
    dialogContainer.innerHTML = "";
  }
}


function speakText(text) {
  if (!("speechSynthesis" in window)) {
    showToast("A leitura em voz alta não está disponível neste navegador.", "error");
    return;
  }

  window.speechSynthesis.cancel(); 
  const cleanText = text.replace(/\s+/g, " ").trim();
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = "pt-BR";
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

function toggleScreenReader(turnOn) {
  state.screenReader = turnOn;
  render();
  showToast(`Leitura de tela ${turnOn ? "ativada" : "desativada"}.`);

  if (turnOn) {
    speakText("Leitura de tela ativada. Navegue usando a tecla Tab.");
  } else if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

function handleVoiceCommand(spokenText) {
  const command = spokenText.toLocaleLowerCase("pt-BR");

  if (command.includes("abrir perfil")) {
    navigateTo("profile");
    showToast("Abrindo seu perfil.");
  } else if (command.includes("abrir viagens") || command.includes("motoristas")) {
    navigateTo("drivers");
    showToast("Abrindo opções de viagem.");
  } else if (command.includes("início") || command.includes("tela inicial")) {
    navigateTo("home");
  } else if (command.includes("desativar leitor")) {
    toggleScreenReader(false);
  } else if (command.includes("ativar leitor")) {
    toggleScreenReader(true);
  } else {

    const cleanedDestination = spokenText
      .replace(/^(ir para|quero ir para|destino|pesquisar)\s*/i, "")
      .replace(/\.$/, "")
      .trim();

    state.destination = cleanedDestination || spokenText;
    render();
    showToast(`Destino definido como ${state.destination}.`);
  }
}

function startVoiceRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    showToast("Seu navegador não oferece reconhecimento de voz. Digite o destino no campo.", "error");
    return;
  }
  if (state.isListening) return;

  const recognition = new SpeechRecognition();
  recognition.lang = "pt-BR";

  recognition.onstart = () => {
    state.isListening = true;
    render();
  };

  recognition.onend = () => {
    state.isListening = false;
    if (state.currentScreen === "home") render();
  };

  recognition.onerror = () => {
    showToast("Não conseguimos ouvir. Verifique a permissão do microfone e tente novamente.", "error");
  };

  recognition.onresult = event => {
    state.isListening = false;
    const transcript = event.results[0][0].transcript;
    handleVoiceCommand(transcript);
  };

  recognition.start();
}

const ACTIONS = {
  go: screenName => navigateTo(screenName),
  back: () => navigateBack(),
  "go-login": () => navigateTo("login"),
  "go-home": () => navigateTo("home"),
  "go-driver-panel": () => navigateTo("driver-panel"),
  logout: () => {
    state.screenHistory = [];
    navigateTo("login");
  },

  toast: message => showToast(message),

  login: () => {
    const { email, password } = state.loginInputs;
    if (!email.includes("@") || password.length < 6) {
      showToast("Informe um e-mail válido e uma senha com pelo menos 6 caracteres.", "error");
      return;
    }
    simulateLoading("login", 700, () => {
      navigateTo("home");
      showToast("Login realizado com sucesso.");
    });
  },
  role: roleId => {
    state.selectedRole = roleId;
    render();
  },
  "continue-role": () => {
    const nextScreen = state.selectedRole === "passenger" ? "passenger" : "driver-register";
    navigateTo(nextScreen);
  },
  "need-option": index => {
    const needLabel = ACCESSIBILITY_NEEDS[index].label;
    state.userNeeds = toggleArrayItem(state.userNeeds, needLabel);
    render();
  },
  adaptation: item => {
    state.driverAdaptations = toggleArrayItem(state.driverAdaptations, item);
    render();
  },

  reader: () => toggleScreenReader(!state.screenReader),
  voice: () => startVoiceRecognition(),
  search: () => {
    if (!state.origin.trim() || !state.destination.trim()) {
      showToast("Informe a origem e o destino antes de buscar.", "error");
      return;
    }
    simulateLoading("search", 900, () => {
      navigateTo("drivers");
      showToast("Encontramos 3 transportes compatíveis.");
    });
  },

  filters: () => {
    state.showFilters = !state.showFilters;
    render();
  },
  filter: filterName => {
    state.activeFilter = filterName;
    render();
    const msg = filterName === "Todos" ? "Exibindo todos os veículos." : `Filtro ${filterName} aplicado.`;
    showToast(msg);
  },
  "select-driver": index => {
    state.selectedDriver = DRIVERS[index];
    navigateTo("request");
  },
  request: () => {
    simulateLoading("request", 1200, () => {
      state.tripStatus = "active";
      state.screenHistory = ["home"];
      state.currentScreen = "home";
      navigateTo("tracking");
      showToast(`${state.selectedDriver.name} aceitou sua viagem.`);

      if (state.screenReader) {
        speakText(`${state.selectedDriver.name} aceitou sua viagem e chega em 3 minutos.`);
      }
    });
  },

  "ask-cancel": () => toggleCancelDialog(true),
  "close-dialog": () => toggleCancelDialog(false),
  "confirm-cancel": () => {
    toggleCancelDialog(false);
    state.tripStatus = "idle";
    state.screenHistory = [];
    navigateTo("home");
    showToast("Viagem cancelada. Nenhuma cobrança foi realizada.");
  },

  online: () => {
    state.driverOnline = !state.driverOnline;
    render();
    showToast(`Disponibilidade ${state.driverOnline ? "ativada" : "pausada"}.`);
  },

  expand: index => {
    const label = ACCESSIBILITY_NEEDS[index].label;
    state.expandedNeed = (state.expandedNeed === label) ? "" : label;
    render();
  },
  need: index => {
    const label = ACCESSIBILITY_NEEDS[index].label;
    state.userNeeds = toggleArrayItem(state.userNeeds, label);
    render();
    const status = state.userNeeds.includes(label) ? "adicionada ao" : "removida do";
    showToast(`${label}: ${status} perfil.`);
  },
  "save-needs": () => {
    navigateBack();
    showToast("Preferências de acessibilidade salvas.");
  },
  priority: label => {
    state.routePriorities = toggleArrayItem(state.routePriorities, label);
    render();
  },
  "save-route": () => {
    navigateBack();
    showToast("Critérios de rota atualizados.");
  },

  setting: key => {
    if (key === "screenReader") {
      toggleScreenReader(!state.screenReader);
      return;
    }
    state[key] = !state[key];
    render();
    const settingName = key === "largeText" ? "Texto ampliado" : "Alto contraste";
    showToast(`${settingName} ${state[key] ? "ativado" : "desativado"}.`);
  },
  "test-voice": () => {
    speakText("Leitura de tela da Especivia funcionando. Use a tecla Tab para navegar pelos elementos.");
  },
  "save-profile": () => {
    const draft = state.profileDraft;
    if (!draft.name.trim() || !draft.email.includes("@") || draft.phone.length < 8) {
      showToast("Revise nome, e-mail e telefone antes de salvar.", "error");
      return;
    }
    state.profile = { ...draft };
    navigateBack();
    showToast("Dados pessoais atualizados.");
  }
};

document.addEventListener("click", event => {
  const clickedButton = event.target.closest("[data-action]");
  if (!clickedButton) return;

  const actionName = clickedButton.dataset.action;
  const actionValue = clickedButton.dataset.value;

  if (ACTIONS[actionName]) {
    ACTIONS[actionName](actionValue);
  }
});

document.addEventListener("input", event => {
  const model = event.target.dataset.model;
  if (!model) return;

  const value = event.target.value;

  if (model.startsWith("login.")) {
    const key = model.replace("login.", "");
    state.loginInputs[key] = value;
  } else if (model.startsWith("draft.")) {
    const key = model.replace("draft.", "");
    state.profileDraft[key] = value;
  } else if (model === "origin" || model === "destination") {
    state[model] = value;
  } else {
    state.formInputs[model] = value;
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && state.isCancelDialogOpen) {
    toggleCancelDialog(false);
  }

  if (event.key === "Enter" && event.target.matches("input")) {
    const enterActions = {
      login: "login",
      home: "search",
      "edit-profile": "save-profile"
    };
    const actionToRun = enterActions[state.currentScreen];
    if (actionToRun && !state.loadingAction) {
      ACTIONS[actionToRun]();
    }
  }
});

document.addEventListener("focusin", event => {
  if (!state.screenReader) return;

  const target = event.target;
  const textToRead = target.getAttribute("aria-label") || target.innerText || "";
  if (textToRead.trim()) {
    speakText(textToRead.slice(0, 400));
  }
});

render();