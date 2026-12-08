export const buttonSelector = 'button, [role="button"], input[type="button"], input[type="submit"], input[type="reset"], input[type="image"]';

export const behaviorLabels = Object.freeze({
  page: "페이지 방문", click: "버튼 클릭", scroll: "스크롤", pop: "팝업", input: "입력"
});

const legacyTypes = new Map([
  ["view_state", "page"], ["history_pushstate", "page"], ["history_replacestate", "page"],
  ["hashchange", "page"], ["popstate", "page"], ["pageshow", "page"],
  ["dialog_open", "pop"], ["dialog_close", "pop"], ["change", "input"]
]);

export function behaviorType(event) {
  if (event?.type !== "event") return "";
  const type = event.data?.eventType;
  return Object.hasOwn(behaviorLabels, type) ? type : legacyTypes.get(type) || "";
}

export function popupAction(data) {
  if (data.eventType === "dialog_open") return "open";
  if (data.eventType === "dialog_close") return "close";
  return data.action || (data.open === true ? "open" : data.open === false ? "close" : "");
}
