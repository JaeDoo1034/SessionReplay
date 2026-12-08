import { behaviorLabels, behaviorType } from "/src/behavior-events.js";
import { EventTimeline } from "./event-timeline.js";
import { SessionReplayer } from "/src/replayer.js";
import { analyzeBehavior } from "/src/behavior-analyzer.js";

const viewerLayout = document.querySelector(".viewer-layout");
const sessionDrawerToggle = document.getElementById("session-drawer-toggle");
const sessionDrawerClose = document.getElementById("session-drawer-close");
const sessionDrawerBackdrop = document.getElementById("session-drawer-backdrop");
const sessionList = document.getElementById("session-list");
const refreshButton = document.getElementById("refresh-sessions");
const deleteAllSessionsButton = document.getElementById("delete-all-sessions");
const selectedTitle = document.getElementById("selected-title");
const selectedMeta = document.getElementById("selected-meta");
const selectedBadges = document.getElementById("selected-badges");
const statusLine = document.getElementById("viewer-status");
const replayFrame = document.getElementById("replay-frame");
const speedSelect = document.getElementById("speed-select");
const mutationToggle = document.getElementById("mutation-toggle");
const playButton = document.getElementById("play-replay");
const stopButton = document.getElementById("stop-replay");
const localAnalyzeButton = document.getElementById("local-analyze");
const llmAnalyzeButton = document.getElementById("llm-analyze");
const insightTitle = document.getElementById("insight-title");
const insightSummary = document.getElementById("insight-summary");
const insightPrimary = document.getElementById("insight-primary");
const insightConfidence = document.getElementById("insight-confidence");
const metricGrid = document.getElementById("metric-grid");
const customerRanking = document.getElementById("customer-ranking");
const insightEvidence = document.getElementById("insight-evidence");
const insightRecommendations = document.getElementById("insight-recommendations");
const detailTabs = Array.from(document.querySelectorAll(".detail-tab"));
const detailPanel = document.querySelector(".session-detail-panel");
const detailContent = document.getElementById("detail-content");
const llmPromptDialog = document.getElementById("llm-prompt-dialog");
const llmPromptForm = document.getElementById("llm-prompt-form");
const llmPromptClose = document.getElementById("llm-prompt-close");
const llmPromptSkip = document.getElementById("llm-prompt-skip");
const llmAnalysisInstructions = document.getElementById("llm-analysis-instructions");

let selectedSessionId = "";
let loadedPayload = null;
let lastBehaviorAnalysis = null;
let currentDetailTab = "timeline";
let heatmapOverlay = null;
let loadedSessionCount = 0;
let loadedSessions = [];
const sidebar = document.getElementById("session-sidebar");
const searchInput = document.getElementById("session-search");
const moreSessions = document.getElementById("more-sessions");
const sessionPageSize = 100;
let nextSessionOffset = 0;
const placeholder = document.getElementById("player-placeholder");
const tabs = Array.from(document.querySelectorAll(".inspector-tabs [role=tab]"));
const timeline = new EventTimeline(seekTo);
let listRequest = 0;
let selectionRequest = 0;
let seekRequest = 0;
const positionInput = document.getElementById("replay-position");
const timeOutput = document.getElementById("replay-time");
const clock = ms => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, "0")}`;
function updatePosition(ms = 0) {
  positionInput.value = ms;
  timeOutput.textContent = `${clock(ms)} / ${clock(Number(positionInput.max))}`;
  playButton.textContent = replayer.isPlaying ? "일시정지" : "재생";
  playButton.setAttribute("aria-label", playButton.textContent);
  timeline.setPosition(ms, replayer.isPlaying);
  playButton.setAttribute("aria-pressed", String(replayer.isPlaying));
  window.dispatchEvent(new CustomEvent("replay:position", { detail: ms }));
}

const replayer = new SessionReplayer({
  iframe: replayFrame,
  stageEl: replayFrame.parentElement,
  applyMutationEvents: false,
  executePageScripts: false,
  onStatus: setStatus,
  onProgress: updatePosition
});

window.ReplayDetailBridge = {
  getContext: () => ({ payload: loadedPayload, sessionId: selectedSessionId, frame: replayFrame }),
  pause: () => { replayer.pause(); updatePosition(replayer.currentTime); },
  seek: seekTo
};

async function seekTo(ms) {
  if (!loadedPayload || !replayer.getSnapshotEvent()) return false;
  const request = ++seekRequest;
  playButton.disabled = true;
  try {
    const completed = await replayer.seek(ms);
    if (!completed || request !== seekRequest) return false;
    updatePosition(ms);
    setStatus(`${clock(ms)} 위치에서 일시정지`);
    return true;
  } catch (error) {
    if (request === seekRequest) setStatus(`재생 위치 이동 실패 · ${error.message}`);
    return false;
  } finally {
    if (request === seekRequest) playButton.disabled = false;
  }
}

positionInput.addEventListener("change", () => seekTo(Number(positionInput.value)));
speedSelect.addEventListener("change", () => { replayer.speed = Number(speedSelect.value); });

function showTab(tab, focus = false) {
  for (const candidate of tabs) {
    const active = candidate === tab;
    candidate.setAttribute("aria-selected", String(active));
    candidate.tabIndex = active ? 0 : -1;
    document.getElementById(candidate.getAttribute("aria-controls")).hidden = !active;
  }
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => showTab(tab));
  tab.addEventListener("keydown", event => {
    const target = {ArrowRight:(index + 1) % tabs.length, ArrowLeft:(index + tabs.length - 1) % tabs.length, Home:0, End:tabs.length - 1}[event.key];
    if (target === undefined) return;
    event.preventDefault();
    showTab(tabs[target], true);
  });
});

const playerCard = document.querySelector(".replay-card");
const expandButton = document.getElementById("expand-player");
function setExpanded(expanded) {
  playerCard.classList.toggle("expanded", expanded);
  expandButton.setAttribute("aria-pressed", String(expanded));
  expandButton.textContent = expanded ? "축소" : "⛶ 확대";
  for (const el of document.querySelectorAll(".workspace-heading, .viewer-topbar, .inspector, .workflow-overview")) el.inert = expanded;
  if (expanded) expandButton.focus();
}
expandButton.addEventListener("click", () => setExpanded(!playerCard.classList.contains("expanded")));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && playerCard.classList.contains("expanded")) setExpanded(false);
});
replayFrame.addEventListener("load", () => {
  replayFrame.contentDocument?.addEventListener("keydown", event => {
    if (event.key === "Escape" && playerCard.classList.contains("expanded")) {
      setExpanded(false);
      expandButton.focus();
    }
  });
});

window.addEventListener("replay:cohort-result", event => {
  const { result, llm } = event.detail;
  const summary = result.summary;
  renderMetrics(summary.metrics);
  renderLlmInsight(llm);
  insightTitle.textContent = result.criteria.mode === "session" ? "선택한 세션 행동 분석" : "조건별 고객 행동 분석";
  const card = document.getElementById("cohort-result");
  card.hidden = false;
  card.replaceChildren();
  const text = document.createElement("p");
  const conditions = result.criteria.conditions || [];
  const criteriaLabel = result.criteria.mode === "session" ? "세션 전체 행동" : conditions.map(row => `${row.screenLabel || row.pagePath}${row.buttons.length ? ` → ${row.buttons.map(button => button.label).join(", ")} 클릭` : " 방문"}`).join(" / ");
  text.textContent = `${result.criteria.scope === "all" ? "전체 세션" : "현재 세션"} · ${criteriaLabel} · ${summary.scannedSessions}개 중 ${summary.matchedSessions}개 세션 · 분석 대상 로그 ${summary.matchedEvents}건`;
  card.append(text);
  const note = document.createElement("small");
  note.textContent = "조건에 맞는 세션 전체의 행동을 분석했습니다. 세션 수는 고유 고객 수와 다를 수 있습니다.";
  card.append(note);
  lastBehaviorAnalysis = null;
  showTab(document.getElementById("tab-result"));
});
window.addEventListener("replay:single-mode", () => { if (loadedPayload) runLocalAnalysis(); });

ensureHeatmapOverlay();

sessionDrawerToggle.addEventListener("click", () => {
  setSessionDrawerOpen(!viewerLayout.classList.contains("session-drawer-open"));
});
sessionDrawerClose.addEventListener("click", () => setSessionDrawerOpen(false));
sessionDrawerBackdrop.addEventListener("click", () => setSessionDrawerOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && viewerLayout.classList.contains("session-drawer-open")) {
    setSessionDrawerOpen(false);
  }
});
refreshButton.addEventListener("click", () => loadSessions());
deleteAllSessionsButton.addEventListener("click", deleteAllSessions);

mutationToggle.addEventListener("click", () => {
  const enabled = replayer.setApplyMutationEvents(!replayer.applyMutationEvents);

  mutationToggle.setAttribute("aria-pressed", String(enabled));
  if (loadedPayload) seekTo(replayer.currentTime);
});

playButton.addEventListener("click", () => {
  if (!loadedPayload) {
    setStatus("재생할 payload가 없습니다.");
    return;
  }
  try {
    if (replayer.isPlaying) {
      replayer.pause();
    } else if (replayer.currentIndex > 0 && replayer.currentIndex < replayer.timeline.length) {
      replayer.speed = Number(speedSelect.value || 1);
      replayer.resume();
    } else {
      replayer.load(loadedPayload);
      replayer.play({ speed: Number(speedSelect.value || 1) });
    }
    updatePosition(replayer.currentTime);
    stopButton.disabled = false;
  } catch (error) {
    setStatus(`Replay failed: ${error.message}`);
  }
});

stopButton.addEventListener("click", () => {
  seekTo(0);
});

detailTabs.forEach((button) => {
  button.addEventListener("click", () => {
    currentDetailTab = button.dataset.detailTab;
    renderDetailTab();
  });
});

localAnalyzeButton.addEventListener("click", () => {
  if (!loadedPayload) {
    setInsightMessage("세션을 먼저 선택하세요.");
    return;
  }
  runLocalAnalysis();
});

llmAnalyzeButton.addEventListener("click", () => {
  if (!loadedPayload) {
    setInsightMessage("세션을 먼저 선택하세요.");
    return;
  }

  if (!lastBehaviorAnalysis) {
    runLocalAnalysis();
  }

  llmPromptDialog.showModal();
});

llmPromptForm.addEventListener("submit", (event) => {
  event.preventDefault();
  runLlmAnalysis(llmAnalysisInstructions.value);
});

llmPromptClose.addEventListener("click", () => {
  llmPromptDialog.close();
});

llmPromptSkip.addEventListener("click", () => {
  llmAnalysisInstructions.value = "";
  runLlmAnalysis("");
});

async function runLlmAnalysis(analysisInstructions = "") {
  if (!loadedPayload || !lastBehaviorAnalysis) {
    setInsightMessage("세션을 먼저 선택하세요.");
    return;
  }

  llmPromptDialog.close();
  const analysisSessionId = selectedSessionId;
  llmAnalyzeButton.disabled = true;
  setInsightMessage("LLM이 고객 행동 유형을 분석하는 중...");

  try {
    const response = await fetch("/api/llm-analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        summary: lastBehaviorAnalysis.summary,
        prompt: lastBehaviorAnalysis.prompt,
        analysisInstructions
      })
    });
    const json = await response.json();
    if (!response.ok) {
      throw new Error(json.error || "LLM 분석 API 호출 실패");
    }

    if (analysisSessionId !== selectedSessionId) return;
    renderLlmInsight(json);
    setStatus("LLM 고객 행동 유형 분석을 완료했습니다.");
  } catch (error) {
    if (analysisSessionId === selectedSessionId) setInsightMessage(`LLM 분석 실패 · ${error.message}`);
  } finally {
    llmAnalyzeButton.disabled = !loadedPayload;
  }
}

loadSessions();

searchInput.addEventListener("input", renderSessionList);
document.getElementById("retry-sessions").addEventListener("click", () => loadSessions());
moreSessions.addEventListener("click", () => loadSessions(true));

function showPlaceholder(title, text, { record = false, retry = false } = {}) {
  placeholder.hidden = false;
  document.getElementById("placeholder-title").textContent = title;
  document.getElementById("placeholder-text").textContent = text;
  document.getElementById("record-link").hidden = !record;
  document.getElementById("retry-sessions").hidden = !retry;
}

async function loadSessions(extending = false) {
  const request = ++listRequest;
  refreshButton.disabled = moreSessions.disabled = true;
  setStatus("세션 목록을 불러오는 중…");
  try {
    const offset = extending ? nextSessionOffset : 0;
    const response = await fetch(`/api/replay/sessions?limit=${sessionPageSize + 1}&offset=${offset}`);
    const json = await response.json();
    if (request !== listRequest) return;
    if (!response.ok) throw new Error(json.error || "세션 목록 조회 실패");
    const rows = Array.isArray(json.sessions) ? json.sessions : [];
    const page = rows.slice(0, sessionPageSize);
    const known = new Set(extending ? loadedSessions.map(session => session.id) : []);
    loadedSessions = extending ? loadedSessions.concat(page.filter(session => !known.has(session.id))) : page;
    nextSessionOffset = offset + page.length;
    moreSessions.hidden = rows.length <= sessionPageSize;
    loadedSessionCount = loadedSessions.length;
    deleteAllSessionsButton.disabled = !loadedSessionCount;
    renderSessionList();
    if (!loadedSessionCount) {
      resetSelectedSession();
      showPlaceholder("아직 저장된 세션이 없어요", "실습 화면에서 기록을 시작하고 저장하면 여기에서 재생할 수 있어요.", {record:true, retry:true});
      setStatus("저장된 세션 없음");
    } else if (!loadedPayload || (moreSessions.hidden && !loadedSessions.some(session => session.id === selectedSessionId))) {
      await selectSession(loadedSessions.find(session => session.id === selectedSessionId) || loadedSessions[0]);
    } else {
      setStatus(`세션 목록 갱신 완료 · ${loadedSessionCount}개`);
    }
  } catch (error) {
    if (request !== listRequest) return;
    if (!loadedPayload) showPlaceholder("세션을 불러오지 못했어요", "저장소 연결을 확인한 뒤 다시 시도해 주세요.", {retry:true});
    document.getElementById("library-count").textContent = "목록 조회 실패";
    setStatus(`세션 목록 조회 실패 · ${error.message}`);
  } finally {
    if (request === listRequest) refreshButton.disabled = moreSessions.disabled = false;
  }
}

function renderSessionList() {
  const term = searchInput.value.trim().toLocaleLowerCase();
  const matches = loadedSessions.filter(session =>
    [getSessionDisplayName(session), session.id, session.pageUrl].some(value => String(value || "").toLocaleLowerCase().includes(term)));
  document.getElementById("library-count").textContent = term ? `불러온 세션 ${loadedSessions.length}개 중 ${matches.length}개 일치` : `최근 세션 ${matches.length}개`;
  sessionList.replaceChildren();
  if (!matches.length) {
    sessionList.textContent = term ? "검색어와 일치하는 세션이 없어요." : "아직 저장된 세션이 없어요.";
    return;
  }
  for (const session of matches) {
    const item = document.createElement("article");
    item.className = "session-item";
    item.dataset.sessionId = session.id;
    const active = session.id === selectedSessionId;
    item.classList.toggle("active", active);
    const displayName = getSessionDisplayName(session);
    item.innerHTML = `
      <button type="button" class="session-select" aria-current="${active}">
        <strong>${escapeHtml(displayName)}</strong>
        <span>${escapeHtml(formatStart(session.startedAt))} · ${escapeHtml(shortSessionId(session.id))}</span>
        <span class="session-badges"><b>${escapeHtml(formatSessionStatus(session.status))}</b><b>전체 기록 ${escapeHtml(session.eventCount ?? 0)}건</b></span>
      </button>
      <button type="button" class="session-delete" aria-label="${escapeHtml(displayName)} 삭제">삭제</button>`;
    item.querySelector(".session-select").addEventListener("click", () => selectSession(session));
    item.querySelector(".session-delete").addEventListener("click", () => deleteSession(session));
    sessionList.appendChild(item);
  }
}

function formatStart(startedAt) {
  const date = new Date(startedAt);
  return Number.isNaN(date.getTime()) ? "시작 시간 미상" : date.toLocaleString("ko-KR", {year:"numeric", month:"short", day:"numeric", hour:"2-digit", minute:"2-digit"});
}

function setPlayerEnabled(enabled) {
  for (const el of [playButton, stopButton, speedSelect, positionInput, mutationToggle, expandButton]) el.disabled = !enabled;
}

async function selectSession(session) {
  resetSelectedSession();
  const request = selectionRequest;
  selectedSessionId = session.id;
  selectedTitle.textContent = getSessionDisplayName(session);
  selectedMeta.textContent = `${formatStart(session.startedAt)} · ${formatSessionStatus(session.status)}`;
  document.querySelectorAll(".session-item").forEach(item => {
    const active = item.dataset.sessionId === session.id;
    item.classList.toggle("active", active);
    item.querySelector(".session-select").setAttribute("aria-current", String(active));
  });
  setSessionDrawerOpen(false);
  showTab(document.getElementById("tab-log"));
  showPlaceholder("녹화 화면을 불러오는 중", "선택한 세션의 기록을 읽고 있어요.");
  setStatus("세션 기록을 불러오는 중…");
  try {
    const response = await fetch(`/api/replay/sessions/${encodeURIComponent(session.id)}/payload`);
    const json = await response.json();
    if (request !== selectionRequest) return;
    if (!response.ok || !Array.isArray(json.payload?.events)) throw new Error(json.error || "기록을 읽을 수 없습니다.");
    loadedPayload = json.payload;
    replayer.load(loadedPayload);
    const events = loadedPayload.events;
    const duration = events.reduce((last, event) => Math.max(last, Number(event.timeOffsetMs) || 0), 0);
    positionInput.max = Math.max(1, duration);
    timeline.setEvents(events);
    updatePosition(0);
    localAnalyzeButton.disabled = llmAnalyzeButton.disabled = false;
    runLocalAnalysis();
    renderSelectedBadges(session, loadedPayload);
    const notify = () => window.dispatchEvent(new CustomEvent("replay:session", {detail:{payload:loadedPayload,sessionId:selectedSessionId}}));
    if (!replayer.getSnapshotEvent()) {
      notify();
      showPlaceholder("재생할 초기 화면이 없어요", "수집된 행동은 행동 로그에서 확인할 수 있어요.");
      setStatus("화면 스냅샷 없음");
      return;
    }
    replayer.preview(() => {
      if (request !== selectionRequest) return;
      placeholder.hidden = true;
      setPlayerEnabled(true);
      notify();
      setStatus("재생 준비 완료");
    });
  } catch (error) {
    if (request !== selectionRequest) return;
    showPlaceholder("기록을 불러오지 못했어요", "같은 세션을 다시 불러오거나 목록에서 다른 세션을 선택하세요.", {retry:true});
    setStatus(`세션 기록 조회 실패 · ${error.message}`);
  }
}

function setSessionDrawerOpen(open) {
  const wasOpen = !sidebar.inert;
  viewerLayout.classList.toggle("session-drawer-open", open);
  viewerLayout.classList.toggle("session-drawer-closed", !open);
  sidebar.inert = !open;
  document.querySelector(".replay-workspace").inert = open;
  document.querySelector(".viewer-topbar").inert = open;
  sessionDrawerToggle.setAttribute("aria-expanded", String(open));
  sessionDrawerBackdrop.hidden = !open;
  if (open) searchInput.focus();
  else if (wasOpen) sessionDrawerToggle.focus();
}

async function deleteSession(session) {
  const ok = window.confirm(`이 세션을 삭제할까요?\n\n${getSessionDisplayName(session)}\n${session.id}`);
  if (!ok) {
    return;
  }

  setStatus("세션 삭제 중...");

  try {
    const response = await fetch(`/api/replay/sessions/${encodeURIComponent(session.id)}`, {
      method: "DELETE"
    });
    const json = await response.json();
    if (!response.ok) {
      throw new Error(json.error || "세션 삭제 실패");
    }

    if (selectedSessionId === session.id) {
      resetSelectedSession();
      replayer.stop();
    }

    setStatus("세션을 삭제했습니다.");
    await loadSessions();
  } catch (error) {
    setStatus(`세션 삭제 실패: ${error.message}`);
  }
}

async function deleteAllSessions() {
  if (!loadedSessionCount) {
    setStatus("삭제할 세션이 없습니다.");
    return;
  }

  const ok = window.confirm("검색 범위와 관계없이 저장소의 모든 세션을 삭제할까요?\n\n이 작업은 되돌릴 수 없습니다.");
  if (!ok) {
    return;
  }

  setStatus("전체 세션 삭제 중...");
  deleteAllSessionsButton.disabled = true;

  try {
    const json = await requestDeleteAllSessions();

    resetSelectedSession();
    replayer.stop();
    setStatus(`전체 세션을 삭제했습니다. deleted=${json.deletedCount || 0}`);
    await loadSessions();
  } catch (error) {
    setStatus(`전체 세션 삭제 실패: ${error.message}`);
    deleteAllSessionsButton.disabled = loadedSessionCount === 0;
  }
}

async function requestDeleteAllSessions() {
  const primary = await fetchJson("/api/replay/sessions/delete-all", { method: "POST" });
  if (primary.ok) {
    return primary.json;
  }

  const fallback = await fetchJson("/api/replay/sessions", { method: "DELETE" });
  if (fallback.ok) {
    return fallback.json;
  }

  const individual = await deleteLoadedSessionsOneByOne();
  if (individual.deletedCount > 0) {
    return individual;
  }

  throw new Error(primary.error || fallback.error || individual.error || "전체 세션 삭제 실패");
}

async function deleteLoadedSessionsOneByOne() {
  let deletedCount = 0;
  let lastError = "";

  for (const session of loadedSessions) {
    const sessionId = session && session.id;
    if (!sessionId) {
      continue;
    }

    const result = await fetchJson(`/api/replay/sessions/${encodeURIComponent(sessionId)}`, {
      method: "DELETE"
    });
    if (result.ok) {
      deletedCount += 1;
    } else {
      lastError = result.error;
    }
  }

  return {
    ok: deletedCount > 0,
    deleted: deletedCount > 0,
    deletedCount,
    error: lastError
  };
}

async function fetchJson(url, options = {}) {
  try {
    const response = await fetch(url, options);
    const text = await response.text();
    let json = {};
    try {
      json = text ? JSON.parse(text) : {};
    } catch {
      json = { raw: text };
    }

    return {
      ok: response.ok,
      status: response.status,
      json,
      error: json.error || `HTTP ${response.status}`
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      json: {},
      error: error.message || "request failed"
    };
  }
}

function resetSelectedSession() {
  replayer.stop();
  selectionRequest++;
  seekRequest++;
  replayer.payload = null;
  replayer.timeline = [];
  replayFrame.srcdoc = "";
  timeline.setEvents(null);
  setPlayerEnabled(false);
  positionInput.max = 1;
  updatePosition(0);
  selectedSessionId = "";
  loadedPayload = null;
  lastBehaviorAnalysis = null;
  window.dispatchEvent(new CustomEvent("replay:session", { detail: { payload: null, sessionId: "" } }));
  document.getElementById("cohort-result").hidden = true;
  playButton.disabled = true;
  stopButton.disabled = true;
  localAnalyzeButton.disabled = true;
  llmAnalyzeButton.disabled = true;
  selectedTitle.textContent = "세션 리플레이";
  selectedMeta.textContent = "기록한 화면과 고객 행동을 함께 확인하세요.";
  selectedBadges.innerHTML = "";
  if (detailContent) {
    detailContent.textContent = "세션을 선택하면 주요 이벤트와 지표가 표시됩니다.";
  }
  hideHeatmapOverlay();
  resetInsight();
}

function runLocalAnalysis() {
  document.getElementById("cohort-result").hidden = true;
  try {
    lastBehaviorAnalysis = analyzeBehavior(loadedPayload);
    const summary = lastBehaviorAnalysis.summary;
    insightTitle.textContent = "현재 세션 행동 요약";
    insightSummary.textContent = [
      `총 ${summary.totalEvents}개 이벤트`,
      `${summary.durationSec}초`,
      `판단 근거: ${summary.customerType.reasonCodes.map(formatReasonCode).join(", ")}`
    ].join(" · ");
    insightPrimary.textContent = summary.customerType.primaryLabelKo || summary.customerType.primaryType || "neutral";
    insightConfidence.textContent = `${Math.round((summary.customerType.confidence || 0) * 100)}%`;
    renderMetrics(summary.metrics || {});
    renderCustomerTypeDefinition({
      name: "정밀 분석 전",
      description: "현재 세션의 행동을 간단히 요약했습니다. 분석 조건 탭에서 화면과 버튼을 선택해 해당 고객군을 분석할 수 있어요.",
      traits: (summary.customerType?.candidates || []).slice(0, 3).map((item) => `${item.labelKo} ${Math.round(item.score * 100)}%`)
    });
    renderList(insightEvidence, [
      `로컬 참고 후보: ${(summary.customerType?.candidates || []).slice(0, 3).map((item) => `${item.labelKo} ${Math.round(item.score * 100)}%`).join(", ")}`,
      `상호작용 이벤트 ${summary.interactionEvents}개, DOM 변경 ${summary.mutationEvents}개`,
      `고유 타겟 ${summary.uniqueTargets}개, 최대 스크롤 ${summary.maxScrollTop}px`,
      `주요 행동 버튼 클릭 ${summary.actionClicks}회, 빠른 반복 클릭 ${summary.rapidClickBursts}회, 같은 위치 반복 클릭 ${summary.repeatedClickTargets}개`
    ]);
    renderList(insightRecommendations, buildLocalCustomerDefinition(summary));
  } catch (error) {
    lastBehaviorAnalysis = null;
    setInsightMessage(`로컬 분석 실패: ${error.message}`);
  }
}

function renderLlmInsight(json) {
  const korean = json.customerResultKo?.final_result_ko || json.customerResultKo?.previous_result_ko;
  const english = json.result || {};
  const result = korean || english;

  insightTitle.textContent = "LLM이 정의한 고객 유형";
  insightSummary.textContent = json.customerSummaryKo || result.customer_type_description || "LLM이 세션 행동을 기반으로 고객 유형을 정의했습니다.";
  insightPrimary.textContent = result.customer_type_name || result.primary_type || "unknown";
  insightConfidence.textContent = typeof result.confidence === "number"
    ? `${Math.round(result.confidence * 100)}%`
    : "-";
  renderCustomerTypeDefinition({
    name: result.customer_type_name || result.primary_type || "unknown",
    description: result.customer_type_description || json.customerSummaryKo || "",
    traits: result.secondary_traits || result.secondary_types || []
  });
  renderList(insightRecommendations, result.why_this_type || [result.customer_type_description].filter(Boolean));
  renderList(insightEvidence, result.evidence || []);
}

function buildLocalCustomerDefinition(summary) {
  const items = [];
  if (summary.behaviorSignals.shortBounce) {
    items.push("짧은 시간 안에 소수 행동만 수행한 고객입니다.");
  }
  if (summary.behaviorSignals.formIntent && !summary.behaviorSignals.completion) {
    items.push("입력 의도는 있으나 전환 완료 전 멈춘 고객입니다.");
  }
  if (summary.behaviorSignals.frustration) {
    items.push("반복 클릭 또는 빠른 클릭 burst로 마찰 신호가 감지된 고객입니다.");
  }
  if (!items.length) {
    items.push("로컬 지표만으로는 강한 이상 신호가 없는 고객입니다.");
  }
  return items;
}

function resetInsight() {
  insightTitle.textContent = "고객 행동 유형 분석";
  insightSummary.textContent = "세션을 선택하면 행동 요약을 만들고, LLM으로 고객 유형을 해석할 수 있습니다.";
  insightPrimary.textContent = "-";
  insightConfidence.textContent = "-";
  renderMetrics({});
  renderCustomerTypeDefinition(null);
  renderList(insightEvidence, []);
  renderList(insightRecommendations, []);
}

function setInsightMessage(message) {
  insightSummary.textContent = message;
}

function renderList(target, items) {
  target.innerHTML = "";
  const values = Array.isArray(items) ? items.filter(Boolean) : [];
  if (!values.length) {
    const li = document.createElement("li");
    li.textContent = "-";
    target.appendChild(li);
    return;
  }

  values.slice(0, 5).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = String(item);
    target.appendChild(li);
  });
}

function renderMetrics(metrics) {
  const labels = [
    ["engagementScore", "관심도"],
    ["explorationScore", "탐색 적극성"],
    ["goalIntentScore", "이체·가입 등 실행 의지"],
    ["frictionScore", "불편 신호"],
    ["formIntentScore", "입력 진행도"],
    ["conversionScore", "완료 가능성"]
  ];

  metricGrid.innerHTML = "";

  labels.forEach(([key, label]) => {
    const value = Number(metrics[key] || 0);
    const item = document.createElement("div");
    item.className = "metric-pill";
    item.innerHTML = `
      <b>${label}</b>
      <em>${Math.round(value * 100)}%</em>
      <div class="metric-bar"><span style="width:${Math.round(value * 100)}%"></span></div>
    `;
    metricGrid.appendChild(item);
  });
}

function renderSelectedBadges(session, payload) {
  const events = Array.isArray(payload?.events) ? payload.events : [];
  const actions = events.filter(behaviorType);
  const duration = events.reduce((max, event) => Math.max(max, Number(event.timeOffsetMs) || 0), 0);
  const badges = [
    ["재생 시간", clock(duration), "time"],
    ["행동 이벤트", actions.length + "건", "events"],
    ["버튼 클릭", actions.filter(e => e.data?.eventType === "click").length + "회", "click"],
    ["페이지 방문", actions.filter(e => behaviorType(e) === "page").length + "회", "page"]
  ];
  selectedBadges.innerHTML = badges.map(([label, value, kind]) =>
    `<div><i class="stat-icon stat-${kind}" aria-hidden="true"></i><dt>${label}</dt><dd>${value}</dd></div>`).join("");

}

function renderDetailTab() {
  if (!detailContent || !detailPanel) {
    hideHeatmapOverlay();
    return;
  }

  detailTabs.forEach((button) => {
    button.classList.toggle("active", button.dataset.detailTab === currentDetailTab);
  });
  detailPanel.classList.toggle("heatmap-open", currentDetailTab === "heatmap");

  if (!loadedPayload) {
    detailContent.textContent = "세션을 선택하면 주요 이벤트와 지표가 표시됩니다.";
    hideHeatmapOverlay();
    return;
  }

  if (currentDetailTab === "timeline") {
    hideHeatmapOverlay();
    renderTimelineTab();
    return;
  }
  if (currentDetailTab === "events") {
    hideHeatmapOverlay();
    renderEventsTab();
    return;
  }
  if (currentDetailTab === "heatmap") {
    renderHeatmapTab();
    syncHeatmapOverlay();
    return;
  }
  hideHeatmapOverlay();
  renderMetricsTab();
}

function renderTimelineTab() {
  const keyEvents = loadedPayload.events
    .filter(behaviorType)
    .slice(0, 12);

  detailContent.innerHTML = `
    <ol class="timeline-list">
      ${keyEvents.map((event) => `
        <li>
          <span>${formatDuration(event.timeOffsetMs || 0)}</span>
          <strong>${escapeHtml(formatEventType(behaviorType(event) || event.type))}</strong>
          <em>${escapeHtml(event.data?.target || event.data?.reason || "")}</em>
        </li>
      `).join("")}
    </ol>
  `;
}

function renderEventsTab() {
  const counts = lastBehaviorAnalysis?.summary?.byEventType || {};
  const rows = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  detailContent.innerHTML = `
    <div class="event-count-grid">
      ${rows.length ? rows.map(([type, count]) => `
        <div><strong>${escapeHtml(formatEventType(type))}</strong><span>${count}</span></div>
      `).join("") : "<div><strong>이벤트 없음</strong><span>0</span></div>"}
    </div>
  `;
}

function renderMetricsTab() {
  const summary = lastBehaviorAnalysis?.summary;
  if (!summary) {
    detailContent.textContent = "분석 지표가 없습니다.";
    return;
  }

  detailContent.innerHTML = `
    <div class="metric-summary-grid">
      <div><span>방문한 화면 요소</span><strong>${summary.uniqueTargets}</strong></div>
      <div><span>가장 깊게 본 위치</span><strong>${summary.maxScrollTop}px</strong></div>
      <div><span>빠른 반복 클릭</span><strong>${summary.rapidClickBursts}</strong></div>
      <div><span>판단 근거</span><strong>${escapeHtml(summary.customerType.reasonCodes.map(formatReasonCode).join(", "))}</strong></div>
    </div>
  `;
}

function renderHeatmapTab() {
  const clicks = getClickEvents();
  const rankedTargets = getRankedClickTargets(clicks);

  detailContent.innerHTML = `
    <div class="heatmap-layout">
      <aside class="heatmap-rank">
        <h3>가장 많은 클릭순</h3>
        <p>${rankedTargets.length}개 요소</p>
        <ol>
          ${rankedTargets.length ? rankedTargets.slice(0, 8).map((item, index) => `
            <li>
              <b>${index + 1}</b>
              <div>
                <strong>${escapeHtml(item.target)}</strong>
                <span>${item.count} 클릭 (${item.percent}%)</span>
              </div>
            </li>
          `).join("") : "<li><div><strong>클릭 데이터 없음</strong><span>세션에 click 이벤트가 없습니다.</span></div></li>"}
        </ol>
      </aside>
      <section class="heatmap-replay-guide">
        <div class="heatmap-toolbar">
          <div class="heatmap-device-toggle">
            <span>PC</span><span>태블릿</span><span>모바일</span>
          </div>
          <div class="heatmap-mode-toggle">
            <span>클릭</span><span>스크롤</span><span>영역</span>
          </div>
        </div>
        <div class="heatmap-replay-note">
          <strong>Replay 화면 위에 클릭 히트맵을 함께 표시합니다.</strong>
          <p>아래 세션 리플레이 영역을 그대로 사용하므로, Play를 누르면 실제 재생 화면과 heat spot을 같은 좌표계에서 확인할 수 있습니다.</p>
        </div>
        <div class="heatmap-legend">
          <span>가장 인기 있는 항목</span>
          <b></b>
          <span>가장 인기 없는 항목</span>
        </div>
      </section>
    </div>
  `;
}

function getClickEvents() {
  return loadedPayload.events
    .filter((event) => event.type === "event" && event.data?.eventType === "click")
    .filter((event) => Number.isFinite(Number(event.data?.x)) && Number.isFinite(Number(event.data?.y)));
}

function getRankedClickTargets(clicks) {
  const counts = new Map();
  clicks.forEach((event) => {
    const target = event.data?.target || "unknown";
    counts.set(target, (counts.get(target) || 0) + 1);
  });

  return Array.from(counts.entries())
    .map(([target, count]) => ({
      target,
      count,
      percent: clicks.length ? Math.round((count / clicks.length) * 1000) / 10 : 0
    }))
    .sort((a, b) => b.count - a.count);
}

function getHeatmapViewport(clicks) {
  const snapshot = loadedPayload?.events?.find((event) => event.type === "snapshot" && event.data?.viewport);
  if (snapshot) {
    return {
      width: Math.max(1, Number(snapshot.data.viewport.width) || 1440),
      height: Math.max(1, Number(snapshot.data.viewport.height) || 900)
    };
  }

  const first = clicks.find((event) => event.data?.viewportWidth && event.data?.viewportHeight);
  return {
    width: Math.max(1, Number(first?.data?.viewportWidth) || 1440),
    height: Math.max(1, Number(first?.data?.viewportHeight) || 900)
  };
}

function ensureHeatmapOverlay() {
  if (!replayer.canvasEl) {
    return null;
  }

  const existing = replayer.canvasEl.querySelector(".replay-heatmap-overlay");
  if (existing) {
    heatmapOverlay = existing;
    return heatmapOverlay;
  }

  heatmapOverlay = document.createElement("div");
  heatmapOverlay.className = "replay-heatmap-overlay";
  heatmapOverlay.hidden = true;
  replayer.canvasEl.appendChild(heatmapOverlay);
  return heatmapOverlay;
}

function hideHeatmapOverlay() {
  const overlay = ensureHeatmapOverlay();
  if (!overlay) {
    return;
  }

  overlay.hidden = true;
  overlay.innerHTML = "";
}

function syncHeatmapOverlay() {
  const overlay = ensureHeatmapOverlay();
  if (!overlay) {
    return;
  }

  if (currentDetailTab !== "heatmap" || !loadedPayload) {
    hideHeatmapOverlay();
    return;
  }

  const clicks = getClickEvents();
  const viewport = getHeatmapViewport(clicks);
  const transform = replayFrame.style.transform || "scale(1)";

  overlay.hidden = false;
  overlay.innerHTML = "";
  overlay.style.width = `${viewport.width}px`;
  overlay.style.height = `${viewport.height}px`;
  overlay.style.transformOrigin = "top left";
  overlay.style.transform = transform;

  if (!clicks.length) {
    const empty = document.createElement("div");
    empty.className = "replay-heatmap-empty";
    empty.textContent = "클릭 데이터 없음";
    overlay.appendChild(empty);
    return;
  }

  clicks.forEach((event, index) => {
    overlay.appendChild(createReplayHeatDot(event, index, viewport));
  });
}

function createReplayHeatDot(event, index, viewport) {
  const x = Math.max(0, Math.min(viewport.width, Number(event.data.x) || 0));
  const y = Math.max(0, Math.min(viewport.height, Number(event.data.y) || 0));
  const size = Math.max(34, 74 - index * 3);
  const dot = document.createElement("span");
  dot.className = "heat-dot replay-heat-dot";
  dot.style.left = `${x}px`;
  dot.style.top = `${y}px`;
  dot.style.width = `${size}px`;
  dot.style.height = `${size}px`;
  dot.innerHTML = `<i>${index + 1}</i>`;
  return dot;
}

function renderCustomerTypeDefinition(definition) {
  customerRanking.innerHTML = "";
  if (!definition) {
    const card = document.createElement("div");
    card.className = "customer-type-card";
    card.innerHTML = "<strong>-</strong><p>LLM 분석 후 이 영역에 고객 유형 정의가 표시됩니다.</p>";
    customerRanking.appendChild(card);
    return;
  }

  const traits = Array.isArray(definition.traits) ? definition.traits.filter(Boolean) : [];
  const card = document.createElement("div");
  card.className = "customer-type-card";
  card.innerHTML = `
    <strong>${escapeHtml(definition.name || "-")}</strong>
    <p>${escapeHtml(definition.description || "고객 유형 설명이 아직 없습니다.")}</p>
    ${traits.length ? `<span>${traits.map((item) => escapeHtml(item)).join(" · ")}</span>` : ""}
  `;
  customerRanking.appendChild(card);
}

function getSessionDisplayName(session) {
  const name = String(session?.sessionName || "").trim();
  if (name) {
    return name;
  }
  return `세션 ${shortSessionId(session?.id || "")}`;
}

function shortSessionId(sessionId) {
  const value = String(sessionId || "");
  if (!value) {
    return "-";
  }
  return value.length > 13 ? `${value.slice(0, 8)}...${value.slice(-4)}` : value;
}

function formatDuration(ms) {
  const num = Math.max(0, Number(ms) || 0);
  if (num < 1000) {
    return `${Math.round(num)}ms`;
  }
  if (num < 60000) {
    return `${(num / 1000).toFixed(1)}s`;
  }
  return `${Math.floor(num / 60000)}m ${Math.round((num % 60000) / 1000)}s`;
}

function formatSessionStatus(status) {
  const map = {
    recording: "기록 중",
    ended: "저장 완료",
    stopped: "중지됨"
  };
  return map[status] || status || "-";
}

function formatEventType(type) {
  const map = {
    snapshot: "초기 화면 저장",
    meta: "기록 상태 변경",
    click: "클릭",
    input: "입력",
    change: "입력 변경",
    submit: "제출",
    scroll: "스크롤",
    view_state: "화면 이동",
    navigation_intent: "페이지 이동 시도",
    dialog_open: "팝업 열림",
    dialog_close: "팝업 닫힘",
    mousemove: "마우스 이동",
    mutation_childList: "화면 요소 변경",
    mutation_attributes: "화면 속성 변경",
    mutation_characterData: "화면 문구 변경"
  };
  return behaviorLabels[type] || map[type] || type || "-";
}

function formatReasonCode(code) {
  const map = {
    goal_intent_high: "실행 의지 높음",
    exploration_high: "탐색 활동 많음",
    friction_detected: "불편 신호 있음",
    bounce_risk_high: "이탈 가능성 높음",
    goal_completed: "완료 행동 있음",
    form_started_without_submit: "입력 후 미완료",
    transfer_flow: "이체 화면 이용",
    product_flow: "상품 화면 이용",
    exchange_flow: "환전 화면 이용",
    support_flow: "고객센터 이용",
    benefit_flow: "혜택/이벤트 이용",
    card_flow: "카드 화면 이용",
    asset_flow: "자산·소비 화면 이용",
    neutral_behavior: "특이 신호 적음"
  };
  return map[code] || code || "-";
}

function setStatus(message) {
  if (message.startsWith("Replay started.")) message = "재생 중";
  else if (message === "Replay completed.") message = "재생 완료";
  else if (message === "Replay stopped.") message = "재생 중지";
  else if (message.startsWith("Replay loaded.") || message.startsWith("Snapshot ready.")) message = "녹화 화면 준비 중";
  statusLine.textContent = message;
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#039;");
}
