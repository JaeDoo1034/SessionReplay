const productCategories = [
  { id: "checking", icon: "입", label: "입출금", description: "월급, 생활비, 자동이체 관리" },
  { id: "deposit", icon: "예", label: "예금", description: "목돈을 안정적으로 운용" },
  { id: "savings", icon: "적", label: "적금", description: "목표 금액을 꾸준히 달성" },
  { id: "loan", icon: "대", label: "대출", description: "신용, 전월세, 주택 자금" },
  { id: "subscription", icon: "청", label: "청약상품", description: "내 집 마련 준비" },
  { id: "fund", icon: "펀", label: "펀드", description: "전문가가 운용하는 투자" },
  { id: "isa", icon: "I", label: "ISA", description: "절세형 통합 투자 계좌" },
  { id: "irp", icon: "연", label: "IRP", description: "퇴직연금과 세액공제" }
];

const products = {
  checking: [
    { id: "checking-main", name: "ON 주거래 통장", summary: "급여 이체와 생활비 관리를 한 계좌에서", rate: "수수료 0원", tags: ["급여", "생활비", "ATM"] },
    { id: "checking-pocket", name: "포켓 생활비 통장", summary: "식비, 교통비, 쇼핑비를 목적별로 분리", rate: "쪼개기", tags: ["예산", "자동분류", "알림"] },
    { id: "checking-global", name: "글로벌 입출금 통장", summary: "외화 결제와 환전을 자주 쓰는 고객용", rate: "환율 우대", tags: ["외화", "여행", "카드"] }
  ],
  deposit: [
    { id: "deposit-plus", name: "ON 플러스 정기예금", summary: "목돈을 안정적으로 굴리고 싶은 고객에게 적합", rate: "연 3.85%", tags: ["목돈", "비대면", "만기알림"] },
    { id: "deposit-ladder", name: "만기 분산 예금", summary: "만기를 나눠 금리와 유동성을 함께 관리", rate: "연 3.60%", tags: ["분산", "자동재예치", "안정형"] },
    { id: "deposit-green", name: "ESG 안심 예금", summary: "친환경 프로젝트와 연계된 안정형 예금", rate: "연 3.45%", tags: ["ESG", "안정", "우대"] }
  ],
  savings: [
    { id: "savings-youth", name: "청년 성장 적금", summary: "목표 금액 달성 시 리워드를 더하는 적금", rate: "연 5.20%", tags: ["청년", "목표", "리워드"] },
    { id: "savings-daily", name: "매일 모으기 적금", summary: "소액 자동 저축으로 소비 후 잔돈을 모음", rate: "연 4.10%", tags: ["소액", "자동저축", "습관"] },
    { id: "savings-family", name: "가족 여행 적금", summary: "가족 공동 목표를 함께 채우는 적금", rate: "연 4.40%", tags: ["공동목표", "여행", "초대"] }
  ],
  loan: [
    { id: "loan-credit", name: "ON 직장인 신용대출", summary: "서류 없이 예상 한도와 금리를 바로 확인", rate: "최저 4.91%", tags: ["비대면", "한도조회", "직장인"] },
    { id: "loan-rent", name: "전월세 보증금 대출", summary: "계약서 촬영으로 필요한 자금을 빠르게 준비", rate: "최저 3.98%", tags: ["전월세", "보증금", "간편심사"] },
    { id: "loan-home", name: "주택담보대출 갈아타기", summary: "기존 대출 조건과 비교해 절감액을 계산", rate: "비교하기", tags: ["주담대", "갈아타기", "절감"] }
  ],
  subscription: [
    { id: "subscription-home", name: "주택청약종합저축", summary: "내 집 마련 준비를 위한 기본 청약 상품", rate: "청약 기본", tags: ["청약", "주택", "장기"] },
    { id: "subscription-youth", name: "청년 우대 청약저축", summary: "조건 충족 시 우대 혜택을 더하는 청약 상품", rate: "우대형", tags: ["청년", "우대", "소득공제"] },
    { id: "subscription-guide", name: "청약 점수 관리", summary: "가점과 납입 회차를 한 화면에서 관리", rate: "관리", tags: ["가점", "납입", "알림"] }
  ],
  fund: [
    { id: "fund-global", name: "글로벌 성장주 펀드", summary: "장기 성장 산업에 분산 투자하는 펀드", rate: "위험 4", tags: ["글로벌", "성장", "분산"] },
    { id: "fund-income", name: "월지급 인컴 펀드", summary: "배당과 채권 수익을 월 단위로 관리", rate: "위험 3", tags: ["배당", "채권", "월지급"] },
    { id: "fund-ai", name: "AI 테마 셀렉트 펀드", summary: "AI 반도체와 소프트웨어 테마에 투자", rate: "위험 5", tags: ["AI", "테마", "고위험"] }
  ],
  isa: [
    { id: "isa-basic", name: "ON 중개형 ISA", summary: "예금, 펀드, ETF를 한 계좌에서 절세 운용", rate: "절세", tags: ["ISA", "ETF", "절세"] },
    { id: "isa-model", name: "모델 포트폴리오 ISA", summary: "투자 성향에 맞춘 자산 배분을 제안", rate: "추천형", tags: ["포트폴리오", "성향", "리밸런싱"] },
    { id: "isa-safe", name: "안정형 ISA 예금랩", summary: "예금 중심으로 절세 혜택을 챙기는 상품", rate: "안정형", tags: ["예금", "절세", "저위험"] }
  ],
  irp: [
    { id: "irp-core", name: "ON 퇴직연금 IRP", summary: "세액공제와 노후 준비를 함께 관리", rate: "세액공제", tags: ["IRP", "연금", "절세"] },
    { id: "irp-etf", name: "ETF IRP 포트폴리오", summary: "장기 투자용 ETF를 연금 계좌에서 운용", rate: "장기투자", tags: ["ETF", "연금", "리밸런싱"] },
    { id: "irp-safe", name: "원리금보장 IRP", summary: "원리금보장 상품 중심의 보수적 운용", rate: "안정형", tags: ["보장", "안정", "퇴직금"] }
  ]
};

const events = [
  {
    id: "event-salary",
    title: "급여이체 고객 최대 2만P",
    period: "2026.06.01 - 2026.07.31",
    summary: "첫 급여이체와 자동이체 등록을 완료하면 포인트를 적립합니다.",
    bullets: ["급여 입금 1회 이상", "공과금 자동이체 1건 등록", "조건 달성 다음 달 15일 포인트 지급"]
  },
  {
    id: "event-travel",
    title: "여름 환전 90% 우대",
    period: "2026.06.20 - 2026.08.31",
    summary: "달러, 엔화, 유로 환전 시 우대율과 여행 보험 쿠폰을 제공합니다.",
    bullets: ["앱에서 환전 신청", "공항 수령 또는 지점 수령 선택", "여행 카드 결제 시 추가 캐시백"]
  },
  {
    id: "event-invest",
    title: "첫 펀드 가입 리워드",
    period: "2026.06.10 - 2026.07.15",
    summary: "펀드 첫 가입 고객에게 투자 성향 분석과 포인트 혜택을 제공합니다.",
    bullets: ["투자성향 분석 완료", "펀드 10만원 이상 가입", "위험등급 확인 후 가입 필요"]
  }
];

const spending = [
  { label: "식비·카페", amount: "642,800원", percent: 76 },
  { label: "쇼핑", amount: "418,300원", percent: 58 },
  { label: "교통·차량", amount: "284,100원", percent: 42 },
  { label: "구독·콘텐츠", amount: "92,400원", percent: 24 }
];

let currentScreen = "home";
let currentCategory = "deposit";
let currentProduct = null;
let recentViewed = ["deposit-plus", "loan-credit", "savings-youth"];
let sessionOperation = "";
let behaviorCount = 0;
let feedbackTimer;
const narrowView = window.matchMedia("(max-width: 900px)");
const favorites = new Set();
const eventLabels = { page: "페이지 방문", click: "버튼 클릭", scroll: "스크롤", pop: "팝업", input: "입력" };

const screenTitle = document.getElementById("screen-title");
const productCategoriesEl = document.getElementById("product-categories");
const productListTitle = document.getElementById("product-list-title");
const productListEl = document.getElementById("product-list");
const recentProductList = document.getElementById("recent-product-list");
const eventListEl = document.getElementById("event-list");
const eventTitle = document.getElementById("event-title");
const eventDetailCard = document.getElementById("event-detail-card");
const spendingBars = document.getElementById("spending-bars");
const productDialog = document.getElementById("product-dialog");
const dialogProductTitle = document.getElementById("dialog-product-title");
const dialogProductDescription = document.getElementById("dialog-product-description");
const dialogProductTags = document.getElementById("dialog-product-tags");
const cardSheet = document.getElementById("card-sheet");
const sessionPopoverToggle = document.getElementById("session-popover-toggle");
const sessionPopover = document.getElementById("session-popover");
const sessionPopoverClose = document.getElementById("session-popover-close");
const sessionStatus = document.getElementById("session-status");
const sessionStarted = document.getElementById("session-started");
const sessionId = document.getElementById("session-id");
const sessionQueue = document.getElementById("session-queue");
const sessionFeedback = document.getElementById("session-feedback");
const sessionNameInput = document.getElementById("session-name-input");
const sessionStart = document.getElementById("session-start");
const sessionStop = document.getElementById("session-stop");
const sessionFlush = document.getElementById("session-flush");
const eventSelectDefault = document.getElementById("event-select-default");
const eventOptions = Array.from(document.querySelectorAll("[data-event-option]"));
const actionFeedback = document.getElementById("action-feedback");
const bankActionLogEl = document.getElementById("bank-action-log");
const sessionSettings = document.querySelector(".session-settings");

document.addEventListener("click", (event) => {
  const screenButton = event.target.closest("[data-screen]");
  if (screenButton) {
    showScreen(screenButton.dataset.screen);
    return;
  }

  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    openProductCategory(categoryButton.dataset.category);
    return;
  }

  const productButton = event.target.closest("[data-product-id]");
  if (productButton) {
    openProductDetail(productButton.dataset.productId);
    return;
  }

  const quickAction = event.target.closest("[data-action]");
  if (quickAction) {
    handleQuickAction(quickAction);
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-flow-form]");
  if (!form) {
    return;
  }

  event.preventDefault();
  const data = new FormData(form);
  if (form.dataset.flowForm === "support-search") {
    const query = String(data.get("query")).trim();
    const items = document.querySelectorAll('[data-view="support"] [data-action^="faq-"]');
    let matches = 0;
    items.forEach((item) => {
      item.hidden = !item.textContent.includes(query);
      if (!item.hidden) matches++;
    });
    showFeedback(matches ? `도움말 ${matches}건을 찾았어요.` : "일치하는 도움말이 없어요. 다른 단어로 검색해 보세요.");
  } else if (form.dataset.flowForm === "exchange") {
    const currency = String(data.get("currency")).slice(0, 3);
    const amount = Number(String(data.get("exchangeAmount")).replaceAll(",", ""));
    const rates = { USD: 1385.40, JPY: 9.42, EUR: 1604.22 };
    showFeedback(Number.isFinite(amount) && amount > 0
      ? `예상 원화 금액은 ${Math.round(amount * rates[currency]).toLocaleString("ko-KR")}원이에요.` : "환전할 금액을 숫자로 입력해 주세요.");
  } else {
    showFeedback("이체 실습을 완료했어요. 실제 금액은 출금되지 않아요.");
  }
});

document.querySelector('[name="query"]').addEventListener("input", (event) => {
  if (!event.target.value.trim()) document.querySelectorAll('[data-action^="faq-"]').forEach(item => { item.hidden = false; });
});

document.getElementById("easy-home").addEventListener("click", (event) => {
  const enabled = document.documentElement.classList.toggle("large-text");
  event.currentTarget.setAttribute("aria-pressed", String(enabled));
});

document.getElementById("notice-button").addEventListener("click", () => {
  showInfo("알림", "새 혜택 안내 · 급여이체 포인트 이벤트 · 체크카드 이용 내역이 도착했어요.");
});
document.getElementById("card-details").addEventListener("click", () => cardSheet.showModal());

function handleQuickAction(button) {
  const action = button.dataset.action;
  const receiver = { "receiver-mom": "엄마", "receiver-rent": "월세", "receiver-saving": "여행통장" }[action];
  if (receiver) {
    const field = document.querySelector('[name="receiver"]');
    field.value = receiver;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    document.querySelector('[name="amount"]').focus();
    return;
  }
  if (action === "home-promo") return openEventDetail("event-salary");
  if (action === "account-order") {
    const list = document.querySelector('[data-view="accounts"] .finance-list');
    list.replaceChildren(...Array.from(list.children).reverse());
    button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
    return;
  }
  if (action === "spending-mode" || action === "asset-analysis") {
    document.getElementById("spending-bars").scrollIntoView({block:"center"});
    return;
  }
  if (action.startsWith("rate-")) {
    const select = document.querySelector('[name="currency"]');
    select.selectedIndex = ["usd", "jpy", "eur"].indexOf(action.slice(5));
    select.dispatchEvent(new Event("change", { bubbles: true }));
    document.querySelector('[name="exchangeAmount"]').focus();
    return;
  }
  const help = {
    "faq-transfer": "이체 한도는 보안 인증 수단과 계좌 유형에 따라 달라져요.",
    "faq-card": "휴대폰 알림 권한과 카드 알림 수신 설정을 확인해 주세요.",
    "faq-login": "등록된 기기에서는 간편 비밀번호로 로그인할 수 있어요.",
    "deposit-consult": "목돈을 한 번에 맡길 때는 예금, 정기적으로 모을 때는 적금을 살펴보세요.",
    "loan-consult": "대출 상품에서 자금 용도와 상환 조건을 비교할 수 있어요.",
    "subscription-consult": "청약상품에서 납입 방법과 가입 대상을 확인해 보세요.",
    "auto-transfer": "등록된 자동이체는 매월 25일 생활비 이체 1건이에요.",
    "card-installment": "분할납부 가능한 결제는 총 2건이에요.",
    "card-limit": "현재 일 이용 한도는 300만 원이에요.",
    "card-benefit": "마트·배달 이용으로 이번 달 8,420포인트를 적립했어요.",
    "attendance": "오늘의 실습 출석을 확인했어요.",
    "travel-card": "여행 카드로 해외 결제와 환전 우대 혜택을 확인할 수 있어요.",
    "won-mobile": "은행 앱에서 확인할 수 있는 알뜰폰 요금제 안내예요.",
    "mobile-plan": "통화와 데이터 사용량에 맞춰 알뜰폰 요금제를 비교하는 서비스예요.",
    "inclusive-finance": "생활 자금과 서민금융 지원에 관한 상담을 안내해요.",
    "chatbot": "자주 묻는 질문에서 이체·카드·인증 관련 도움말을 바로 확인할 수 있어요.",
    "call-center": "전화 상담에서는 계좌, 카드, 상품 이용을 안내해요.",
    "branch-search": "영업점에서 처리할 수 있는 업무는 통장 발급, 상담, 외화 수령이에요.",
    "security-center": "카드 분실 시 이용 정지와 재발급을 신청할 수 있어요.",
    "award-event": "상반기 모바일 서비스 이용 고객을 위한 이벤트 안내예요.",
    "icecream": "대상 상품의 첫 매수 고객에게 쿠폰을 제공하는 혜택이에요.",
    "youth": "용돈을 받거나 사용할 때 내역을 함께 확인할 수 있어요.",
    "family": "자녀 명의 계좌와 저축 목표를 함께 관리하는 서비스예요.",
    "salary": "급여 고객은 급여이체 이벤트에서 적립 조건을 확인할 수 있어요.",
    "retirement": "연금 수령과 생활비 관리에 필요한 서비스를 확인해 보세요.",
    "budget-care": "이번 달 예산의 72%를 사용했어요. 소비 카테고리에서 지출 내역을 확인해 보세요.",
    "invest-care": "실습 포트폴리오에서 투자 자산의 비중은 67.41%예요.",
    "goal-care": "상품몰의 적금 항목에서 목표 기간에 맞는 상품을 비교해 보세요."
  };
  if (action === "account-hide") {
    const list = document.querySelector('[data-view="accounts"]');
    const hidden = list.classList.toggle("conceal-balances");
    button.setAttribute("aria-pressed", String(hidden));
    return;
  }
  const topic = button.querySelector("strong")?.textContent || button.textContent.trim();
  showInfo(topic, help[action] || "이 서비스는 연수용 조회 항목이에요.");
}

function showInfo(title, text) {
  if (cardSheet.open) cardSheet.close();
  document.getElementById("info-title").textContent = title;
  document.getElementById("info-copy").textContent = text;
  document.getElementById("info-dialog").showModal();
}

function showFeedback(message) {
  clearTimeout(feedbackTimer);
  actionFeedback.hidden = false;
  actionFeedback.textContent = message;
  feedbackTimer = setTimeout(() => { actionFeedback.hidden = true; }, 5500);
}

document.getElementById("clear-recent").addEventListener("click", () => {
  recentViewed = [];
  renderRecentProducts();
  showFeedback("최근 본 상품을 비웠어요.");
});

document.getElementById("use-points").addEventListener("click", () => {
  showInfo("내 꿀머니", "사용 가능한 포인트는 9,789P예요.");
});

document.getElementById("toggle-spending").addEventListener("click", () => {
  spendingBars.classList.toggle("expanded");
  const expanded = spendingBars.classList.contains("expanded");
  document.getElementById("toggle-spending").setAttribute("aria-expanded", String(expanded));
  document.getElementById("toggle-spending").textContent = expanded ? "접기" : "상세";
});

document.getElementById("favorite-product").addEventListener("click", () => {
  if (!currentProduct) {
    return;
  }
  if (favorites.has(currentProduct.id)) favorites.delete(currentProduct.id);
  else favorites.add(currentProduct.id);
  updateFavoriteButton();
});

document.getElementById("apply-product").addEventListener("click", () => {
  if (!currentProduct) {
    return;
  }
  productDialog.close();
  showFeedback(`${currentProduct.name} 가입 실습을 완료했어요.`);
});

function updateFavoriteButton() {
  const selected = favorites.has(currentProduct.id);
  const button = document.getElementById("favorite-product");
  button.setAttribute("aria-pressed", String(selected));
  button.textContent = selected ? "관심상품 해제" : "관심상품";
}

sessionPopoverToggle.addEventListener("click", () => {
  if (narrowView.matches) setMobilePanel(true);
  else {
    sessionPopover.scrollIntoView({block:"nearest"});
    sessionPopover.focus({preventScroll:true});
  }
});
sessionPopoverClose.addEventListener("click", () => setMobilePanel(false));
document.getElementById("panel-backdrop").addEventListener("click", () => setMobilePanel(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && sessionPopover.classList.contains("open")) setMobilePanel(false);
});
narrowView.addEventListener("change", () => setMobilePanel(false, false));
function setMobilePanel(open, restoreFocus = true) {
  sessionPopover.classList.toggle("open", open);
  document.getElementById("panel-backdrop").hidden = !open;
  document.querySelectorAll(".global-nav, .app-header, .app-surface").forEach(el => { el.inert = open; });
  if (narrowView.matches) sessionPopoverToggle.setAttribute("aria-expanded", String(open));
  else sessionPopoverToggle.removeAttribute("aria-expanded");
  if (open) {
    sessionPopover.setAttribute("role", "dialog");
    sessionPopover.setAttribute("aria-modal", "true");
  } else {
    sessionPopover.removeAttribute("role");
    sessionPopover.removeAttribute("aria-modal");
  }
  if (open) sessionPopoverClose.focus();
  else if (restoreFocus) sessionPopoverToggle.focus();
}

eventOptions.forEach(input => input.addEventListener("change", applyEventSelection));
eventSelectDefault.addEventListener("click", () => {
  eventOptions.forEach(input => { input.checked = input.defaultChecked; });
  applyEventSelection();
});

const sdk = window.SessionReplaySDK;
sessionStart.addEventListener("click", () => {
  applyEventSelection();
  applySessionName();
  behaviorCount = 0;
  bankActionLogEl.replaceChildren();
  document.getElementById("event-total").textContent = "0건";
  document.getElementById("empty-log").hidden = false;
  sessionFeedback.hidden = true;
  if (sessionPopover.classList.contains("open")) setMobilePanel(false);
  sdk.start(pageDetails(currentScreen));
  refreshSessionPanel();
});
sessionStop.addEventListener("click", () => updateRecording("stopping"));
sessionFlush.addEventListener("click", () => updateRecording("saving"));

async function updateRecording(operation) {
  if (sessionOperation) return;
  sessionOperation = operation;
  sessionFeedback.hidden = true;
  refreshSessionPanel();
  try {
    if (operation === "stopping") await sdk.pause();
    else await sdk.save({sessionName:getSessionName()});
    sessionFeedback.textContent = operation === "stopping" ? "기록을 중지했어요. 세션을 저장해 주세요." : "저장했어요. 뷰어에서 이 세션을 재생할 수 있어요.";
  } catch {
    sessionFeedback.textContent = "서버 전송에 실패했어요. 연결을 확인한 뒤 세션 저장을 다시 눌러 주세요.";
  } finally {
    sessionOperation = "";
    sessionFeedback.hidden = false;
    refreshSessionPanel();
    if (sessionSettings.open) refreshRecentSessionCount();
  }
}

renderProductCategories();
renderEvents();
renderSpending();
applyEventSelection();
showScreen("home");
setMobilePanel(false, false);
sdk?.onBehaviorEvent?.(renderBehaviorEvent);
refreshSessionPanel();
sessionSettings.addEventListener("toggle", () => {
  if (sessionSettings.open) {
    refreshQueueCount();
    refreshRecentSessionCount();
  }
});
window.setInterval(() => {
  if (sessionSettings.open) refreshQueueCount();
}, 1200);

function showScreen(screenName) {
  const previousScreen = currentScreen;
  const previousTitle = screenTitle.textContent;
  currentScreen = screenName;
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.view === screenName);
  });

  const navScreen = { "product-list": "products", "event-detail": "benefits" }[screenName] || screenName;
  document.querySelectorAll("nav [data-screen]").forEach((button) => {
    const selected = button.dataset.screen === navScreen;
    button.classList.toggle("active", selected);
    if (selected) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });

  const titles = {
    home: "김온유님의 금융 홈",
    accounts: "전체 계좌",
    transfer: "빠른 이체",
    products: "상품몰",
    "product-list": `${getCategoryLabel(currentCategory)} 상품`,
    benefits: "혜택몰",
    "event-detail": eventTitle.textContent,
    assets: "자산·소비",
    cards: "카드",
    exchange: "환전",
    support: "고객센터"
  };
  screenTitle.textContent = titles[screenName] || "ON Bank";
  if (previousScreen !== screenName || previousTitle !== screenTitle.textContent) {
    window.SessionReplaySDK?.track("page", pageDetails(screenName));
  }
  actionFeedback.hidden = true;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function pageDetails(screenName) {
  return {
    href: location.href,
    screenName,
    title: screenTitle.textContent,
    activeSelector: `.screen[data-view="${screenName}"]`,
    scrollTop: window.scrollY
  };
}

function openProductCategory(categoryId) {
  currentCategory = categoryId;
  productListTitle.textContent = `${getCategoryLabel(categoryId)} 상품`;
  renderProductList();
  renderRecentProducts();
  showScreen("product-list");

}

function renderProductCategories() {
  productCategoriesEl.innerHTML = "";

  productCategories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.category = category.id;
    button.innerHTML = `
      <b>${escapeHtml(category.icon)}</b>
      <strong>${escapeHtml(category.label)}</strong>
      <span>${escapeHtml(category.description)}</span>
    `;
    productCategoriesEl.appendChild(button);
  });
}

function renderProductList() {
  const list = products[currentCategory] || [];
  productListEl.innerHTML = "";

  list.forEach((product) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "product-card";
    button.dataset.productId = product.id;
    button.innerHTML = `
      <div>
        <span>${escapeHtml(getCategoryLabel(currentCategory))}</span>
        <strong>${escapeHtml(product.name)}</strong>
        <small>${escapeHtml(product.summary)}</small>
      </div>
      <em class="rate-pill">${escapeHtml(product.rate)}</em>
    `;
    productListEl.appendChild(button);
  });
}

function renderRecentProducts() {
  recentProductList.innerHTML = "";
  document.getElementById("recent-count").textContent = `${recentViewed.length}개`;
  const recentProducts = recentViewed.map(findProductById).filter(Boolean);

  if (!recentProducts.length) {
    const empty = document.createElement("p");
    empty.innerHTML = "<strong>최근 본 상품 없음</strong><span>상품을 선택하면 이곳에 표시됩니다.</span>";
    recentProductList.appendChild(empty);
    return;
  }

  recentProducts.forEach((product) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.productId = product.id;
    button.innerHTML = `
      <strong>${escapeHtml(product.name)}</strong>
      <span>${escapeHtml(product.rate)} · ${escapeHtml(product.summary)}</span>
    `;
    recentProductList.appendChild(button);
  });
}

function openProductDetail(productId) {
  const product = findProductById(productId);
  if (!product) {
    return;
  }

  currentProduct = product;
  recentViewed = [product.id, ...recentViewed.filter((id) => id !== product.id)].slice(0, 5);
  renderRecentProducts();

  dialogProductTitle.textContent = product.name;
  dialogProductDescription.textContent = product.summary;
  dialogProductTags.innerHTML = product.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
  productDialog.showModal();
  updateFavoriteButton();
}

function renderEvents() {
  eventListEl.innerHTML = "";

  events.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "event-card";
    button.innerHTML = `
      <div>
        <span>${escapeHtml(item.period)}</span>
        <strong>${escapeHtml(item.title)}</strong>
        <small>${escapeHtml(item.summary)}</small>
      </div>
      <em>상세보기</em>
    `;
    button.addEventListener("click", () => openEventDetail(item.id));
    eventListEl.appendChild(button);
  });
}

function openEventDetail(eventId) {
  const item = events.find((eventItem) => eventItem.id === eventId);
  if (!item) {
    return;
  }

  eventTitle.textContent = item.title;
  eventDetailCard.innerHTML = `
    <div class="event-banner">
      <span>${escapeHtml(item.period)}</span>
      <strong>${escapeHtml(item.title)}</strong>
    </div>
    <p>${escapeHtml(item.summary)}</p>
    <ul>
      ${item.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}
    </ul>
    <button type="button" id="join-event">이벤트 참여</button>
  `;
  eventDetailCard.querySelector("#join-event").addEventListener("click", () => {
    showFeedback("이벤트 참여 실습을 완료했어요.");
  });

  showScreen("event-detail");

}

function renderSpending() {
  spendingBars.innerHTML = "";

  spending.forEach((item) => {
    const row = document.createElement("div");
    row.className = "spending-item";
    row.innerHTML = `
      <div><strong>${escapeHtml(item.label)}</strong><span>${escapeHtml(item.amount)}</span></div>
      <small class="spending-detail">가장 큰 지출 대비 ${Math.round(Number(item.amount.replace(/[^0-9]/g, "")) / 642800 * 100)}%</small>
      <div class="spending-track"><span style="width:${item.percent}%"></span></div>
    `;
    spendingBars.appendChild(row);
  });
}

function findProductById(productId) {
  return Object.values(products).flat().find((product) => product.id === productId);
}

function getCategoryLabel(categoryId) {
  return productCategories.find((category) => category.id === categoryId)?.label || "금융";
}

function getSelectedEventMap() {
  return eventOptions.reduce((acc, input) => {
    acc[input.dataset.eventOption] = input.checked;
    return acc;
  }, {});
}

function applyEventSelection() {
  const sdk = window.SessionReplaySDK;
  if (!sdk || typeof sdk.configure !== "function") {
    return;
  }

  sdk.configure({
    enabledEvents: getSelectedEventMap()
  });
}

function applySessionName() {
  const sdk = window.SessionReplaySDK;
  if (!sdk || typeof sdk.configure !== "function") {
    return;
  }

  sdk.configure({
    sessionName: getSessionName()
  });
}

function getSessionName() {
  return String(sessionNameInput?.value || "").trim().slice(0, 80);
}

function setEventOptionsDisabled(disabled) {
  eventOptions.forEach((input) => {
    input.disabled = disabled;
  });
  eventSelectDefault.disabled = disabled;
}

function describeBehavior(item) {
  if (item.eventType === "pop") return item.action === "open" ? "팝업 열기" : "팝업 닫기";
  if (item.title || item.text?.trim()) return (item.title || item.text).trim().replace(/\s+/g, " ").slice(0, 45);
  if (item.eventType === "input" && item.target) {
    const field = document.querySelector(item.target);
    const fields = { receiver: "받는 분", amount: "보낼 금액", memo: "메모", query: "도움말 검색어", currency: "통화", exchangeAmount: "환전 금액" };
    if (fields[field?.name]) return fields[field.name];
  }
  return eventLabels[item.eventType] || item.eventType;
}

function renderBehaviorEvent(item) {
  const row = document.createElement("li");
  const label = document.createElement("strong");
  const type = document.createElement("code");
  const time = document.createElement("time");
  label.textContent = describeBehavior(item);
  type.textContent = item.eventType;
  type.title = eventLabels[item.eventType] || item.eventType;
  time.textContent = new Date(item.at).toLocaleTimeString("ko-KR", {hour12:false});
  time.dateTime = new Date(item.at).toISOString();
  row.append(type, label, time);
  bankActionLogEl.prepend(row);
  if (bankActionLogEl.children.length > 6) bankActionLogEl.lastElementChild.remove();
  document.getElementById("empty-log").hidden = true;
  document.getElementById("event-total").textContent = `${++behaviorCount}건`;
}

function refreshSessionPanel() {
  const state = sdk?.getRecordingState() || "ready";
  const labels = { ready:"기록 대기", recording:"기록 중", stopped:"기록 중지", saved:"저장 완료", stopping:"중지 중", saving:"저장 중" };
  const status = sessionOperation || state;
  const label = sdk ? labels[status] : "SDK 연결 실패";
  if (sessionStatus.textContent !== label) sessionStatus.textContent = label;
  sessionStatus.dataset.state = status;
  sessionPopoverToggle.classList.toggle("recording", state === "recording");
  document.getElementById("console-label").textContent = state === "recording" ? "행동 로그 · 기록 중" : "행동 로그";
  sessionStart.hidden = state !== "ready" && state !== "saved";
  sessionStart.textContent = state === "saved" ? "새 기록 시작" : "기록 시작";
  sessionStart.disabled = !sdk || Boolean(sessionOperation);
  sessionStop.hidden = state !== "recording" && sessionOperation !== "stopping";
  sessionFlush.hidden = state !== "stopped" || sessionOperation === "stopping";
  sessionStop.disabled = sessionFlush.disabled = Boolean(sessionOperation);
  setEventOptionsDisabled(state === "recording" || state === "stopped" || Boolean(sessionOperation));
  sessionStarted.textContent = sdk?.getStartedAt() ? new Date(sdk.getStartedAt()).toLocaleTimeString("ko-KR") : "—";
  sessionId.textContent = sdk?.getSessionId() || "—";
  refreshQueueCount();
}

function refreshQueueCount() {
  const text = `${sdk?.getQueueSize() || 0}건`;
  if (sessionQueue.textContent !== text) sessionQueue.textContent = text;
}

async function refreshRecentSessionCount() {
  const recent = document.getElementById("session-saved");
  try {
    const response = await fetch("/api/replay/sessions?limit=20");
    if (!response.ok) throw new Error();
    const {sessions} = await response.json();
    recent.textContent = `${sessions.length}개 (최대 20개)`;
  } catch {
    recent.textContent = "조회할 수 없음";
  }
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#039;");
}
