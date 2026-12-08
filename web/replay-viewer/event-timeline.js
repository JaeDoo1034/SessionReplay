import { behaviorLabels as labels, behaviorType, popupAction } from "/src/behavior-events.js";

const PAGE_SIZE = 24;

function timeLabel(ms) {
  const seconds = Math.floor(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}.${String(Math.floor(ms % 1000)).padStart(3, "0")}`;
}

function cell(tag, value, name) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (name) node.className = name;
  return node;
}

export class EventTimeline {
  constructor(seek) {
    this.seek = seek;
    this.list = document.getElementById("event-timeline");
    this.filter = document.getElementById("event-filter");
    this.detail = document.getElementById("event-detail");
    this.filter.addEventListener("change", () => this.applyFilter());
    document.getElementById("log-prev").addEventListener("click", () => this.showPage(this.page - 1));
    document.getElementById("log-next").addEventListener("click", () => this.showPage(this.page + 1));
    this.list.addEventListener("click", async event => {
      const button = event.target.closest("button[data-index]");
      if (!button) return;
      const row = this.filtered[Number(button.dataset.index)];
      this.showDetail(row);
      if (await this.seek(row.time) && this.filtered[Number(button.dataset.index)] === row) {
        this.setPosition(row.time, false, row);
      }
    });
    this.setEvents(null);
  }

  setEvents(events) {
    this.time = 0;
    this.rows = [];
    this.hasSession = Array.isArray(events);
    let screen = "";
    for (const event of events || []) {
      const type = behaviorType(event);
      if (!type) continue;
      const data = event.data;
      if (type === "page") screen = data.title || data.screenName || data.href || "";
      const action = type === "pop" ? popupAction(data) : data.action;
      let summary = data.text || data.target || screen || "";
      if (type === "page") summary = screen;
      if (type === "pop") summary = [action === "open" ? "열기" : action === "close" ? "닫기" : "", data.target].filter(Boolean).join(" · ");
      this.rows.push({
        time: Math.max(0, Number(event.timeOffsetMs) || 0), type, screen, summary, action,
        target: String(data.target || data.activeSelector || ""), sequence: event.sequence ?? event.id
      });
    }
    this.rows.sort((a, b) => a.time - b.time);
    this.filter.replaceChildren(new Option("전체 유형", ""));
    for (const type of new Set(this.rows.map(row => row.type))) {
      this.filter.add(new Option(labels[type] || type, type));
    }
    this.filter.disabled = !this.rows.length;
    this.detail.hidden = true;
    this.detail.open = false;
    this.detail.querySelector("dl").replaceChildren();
    this.applyFilter();
  }

  applyFilter() {
    this.filtered = this.rows.filter(row => !this.filter.value || row.type === this.filter.value);
    this.page = 0;
    this.active = -1;
    this.detail.hidden = true;
    this.detail.open = false;
    this.showPage(0);
    this.setPosition(this.time);
  }

  showPage(page) {
    this.page = page;
    const start = page * PAGE_SIZE;
    const end = Math.min(start + PAGE_SIZE, this.filtered.length);
    const list = document.createDocumentFragment();
    for (let i = start; i < end; i++) {
      const row = this.filtered[i];
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.index = String(i);
      const group = cell("span", "", "log-description");
      group.append(cell("strong", labels[row.type] || row.type), cell("small", row.summary || "대상 정보 없음"));
      button.append(cell("time", timeLabel(row.time)), group, cell("code", row.type));
      item.append(button);
      list.append(item);
    }
    this.list.replaceChildren(list);
    this.list.scrollTop = 0;
    const empty = document.getElementById("log-empty");
    empty.hidden = !!this.filtered.length;
    empty.textContent = this.hasSession ? "이 세션에 수집된 행동 이벤트가 없어요." : "세션을 선택하면 행동이 표시돼요.";
    document.getElementById("log-count").textContent = this.filter.value
      ? `선택 유형 ${this.filtered.length}건 · 전체 ${this.rows.length}건` : `행동 ${this.rows.length}건`;
    const pages = Math.ceil(this.filtered.length / PAGE_SIZE);
    document.getElementById("log-pages").hidden = pages < 2;
    document.getElementById("log-page").textContent = `${page + 1} / ${pages}`;
    document.getElementById("log-prev").disabled = page <= 0;
    document.getElementById("log-next").disabled = page + 1 >= pages;
    this.highlight();
  }

  setPosition(time, follow = false, selected = null) {
    this.time = time;
    let lo = 0;
    let hi = this.filtered.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (this.filtered[mid].time <= time) lo = mid + 1;
      else hi = mid;
    }
    const index = selected ? this.filtered.indexOf(selected) : lo - 1;
    if (index === this.active) return;
    this.active = index;
    if (follow && index >= 0 && Math.floor(index / PAGE_SIZE) !== this.page) {
      this.showPage(Math.floor(index / PAGE_SIZE));
    }
    const active = this.highlight();
    if (active && follow && this.list.clientHeight) {
      const listRect = this.list.getBoundingClientRect();
      const rect = active.getBoundingClientRect();
      if (rect.bottom > listRect.bottom) this.list.scrollTop += rect.bottom - listRect.bottom;
      if (rect.top < listRect.top) this.list.scrollTop -= listRect.top - rect.top;
    }
  }

  highlight() {
    this.list.querySelector("[aria-current]")?.removeAttribute("aria-current");
    const active = this.list.querySelector(`[data-index="${this.active}"]`);
    active?.setAttribute("aria-current", "time");
    return active;
  }

  showDetail(row) {
    const fields = [["재생 시점", timeLabel(row.time)], ["eventType", row.type],
      ["action", row.action], ["화면", row.screen], ["target", row.target], ["기록 순번", row.sequence]];
    this.detail.querySelector("dl").replaceChildren(...fields
      .filter(([, value]) => value != null && value !== "")
      .flatMap(([name, value]) => [cell("dt", name), cell("dd", value)]));
    this.detail.hidden = false;
    this.detail.open = true;
  }
}
