(function sessionReplaySdkFactory(global) {
  "use strict";

  var POST_RETRY_ATTEMPTS = 3;
  var POST_RETRY_BASE_DELAY_MS = 350;
  var currentScript = document.currentScript;
  var DEFAULT_ENABLED_EVENTS = { page: true, click: true, scroll: true, pop: true, input: true };
  var BUTTON_SELECTOR = 'button, [role="button"], input[type="button"], input[type="submit"], input[type="reset"], input[type="image"]';
  var eventSettings = readData("enabledEvents", "page,click,scroll,pop,input").split(",");
  var defaults = {
    projectId: readData("projectId", "demo-project"),
    userId: readData("userId", ""),
    endpointBase: readData("endpointBase", ""),
    collectIntervalMs: Number(readData("collectIntervalMs", 5000)) || 5000,
    maxBatchSize: Number(readData("maxBatchSize", 80)) || 80,
    maxEvents: Number(readData("maxEvents", 20000)) || 20000,
    sessionName: readData("sessionName", ""),
    maskAllInputs: readData("maskAllInputs", "true") !== "false",
    enabledEvents: normalizeEnabledEvents(eventSettings),
    collectMutations: legacyMutationSetting(eventSettings, true),
    blockSelectors: [".sr-block", "[data-sr-block='true']", "[data-private='true']", "[data-sensitive='true']"],
    maskTextSelectors: [".sr-mask", "[data-sr-mask='true']", "[data-clarity-mask='true']", "[data-rr-mask='true']"]
  };

  var config = merge({}, defaults);
  var behaviorListeners = new Set();
  var state = {
    sessionId: "",
    startedAt: 0,
    isRecording: false,
    hasEnded: false,
    queue: [],
    sequence: 0,
    flushTimer: 0,
    mutationObserver: null,
    listeners: [],
    originalPushState: null,
    originalReplaceState: null,
    originalDialogShow: null,
    originalDialogShowModal: null,
    dialogPatched: false,
    historyPatched: false,
    droppedEventCount: 0,
    redactionStats: {
      maskedInputEvents: 0,
      maskedMutationValues: 0,
      redactedSerializedNodes: 0,
      blockedNodeEvents: 0,
      blockedMutations: 0,
      truncatedMutationHtml: 0
    },
    lastHref: "",
    pendingInputs: new WeakMap(),
    lastByType: { scroll: 0 }
  };

  var api = {
    version: "1.0.0-sdk",
    init: init,
    start: start,
    pause: pause,
    save: save,
    stop: stop,
    flush: flush,
    configure: configure,
    track: track,
    previewCollection: previewCollection,
    onBehaviorEvent: function onBehaviorEvent(listener) {
      behaviorListeners.add(listener);
      return function unsubscribe() { behaviorListeners.delete(listener); };
    },
    setEnabledEvents: function setEnabledEvents(events) {
      return configure({ enabledEvents: events }).enabledEvents;
    },
    getEnabledEvents: function getEnabledEvents() {
      return clone(config.enabledEvents);
    },
    getConfig: function getConfig() {
      return clone(config);
    },
    getSessionId: function getSessionId() {
      return state.sessionId;
    },
    isRecording: function isRecording() {
      return state.isRecording;
    },
    getRecordingState: function getRecordingState() {
      if (state.isRecording) {
        return "recording";
      }
      if (state.sessionId && !state.hasEnded) {
        return "stopped";
      }
      if (state.sessionId && state.hasEnded) {
        return "saved";
      }
      return "ready";
    },
    getStartedAt: function getStartedAt() {
      return state.startedAt;
    },
    getQueueSize: function getQueueSize() {
      return state.queue.length;
    }
  };

  global.SessionReplaySDK = api;

  if (readData("autoStart", "false") === "true") {
    init();
  }

  function init(options) {
    configure(options || {});
    if (!state.isRecording) {
      start();
    }
    return api;
  }

  function configure(options) {
    if (!options) {
      return clone(config);
    }
    config = merge(config, options);
    config.collectMutations = legacyMutationSetting(options.enabledEvents, config.collectMutations);
    config.collectIntervalMs = Math.max(1000, Number(config.collectIntervalMs) || defaults.collectIntervalMs);
    config.maxBatchSize = Math.max(1, Number(config.maxBatchSize) || defaults.maxBatchSize);
    config.maxEvents = Math.max(1000, Number(config.maxEvents) || defaults.maxEvents);
    config.sessionName = normalizeSessionName(config.sessionName);
    config.blockSelectors = toSelectorArray(config.blockSelectors, defaults.blockSelectors);
    config.maskTextSelectors = toSelectorArray(config.maskTextSelectors, defaults.maskTextSelectors);
    config.maskAllInputs = config.maskAllInputs !== false;
    config.enabledEvents = normalizeEnabledEvents(config.enabledEvents);
    if (state.isRecording) {
      syncMutationObserver();
    }
    return clone(config);
  }

  function start(initialPage) {
    if (state.isRecording) {
      return state.sessionId;
    }

    if (!state.sessionId || state.hasEnded) {
      state.sessionId = createId();
      state.startedAt = Date.now();
      state.isRecording = true;
      state.hasEnded = false;
      state.queue = [];
      state.sequence = 0;
      state.droppedEventCount = 0;
      resetRedactionStats();
      state.lastByType.scroll = 0;
      state.pendingInputs = new WeakMap();
      state.lastHref = location.href;
      postJson("/api/replay/sessions/start", buildSessionMeta()).catch(noop);
      record("snapshot", {
        reason: "initial",
        url: location.href,
        viewport: getViewport(),
        iframeSummary: getIframeSummary(),
        html: getSnapshotHtml()
      });
      track("page", merge({ href: location.href, title: document.title }, initialPage));
    }

    state.isRecording = true;
    state.hasEnded = false;
    record("meta", { action: "recording_started" });

    attachListeners();
    patchHistory();
    syncMutationObserver();
    state.flushTimer = global.setInterval(function onFlushTimer() {
      flush().catch(noop);
    }, config.collectIntervalMs);

    return state.sessionId;
  }

  function pause() {
    if (!state.isRecording) {
      return Promise.resolve();
    }

    detachListeners();
    unpatchHistory();
    detachMutationObserver();
    global.clearInterval(state.flushTimer);
    state.flushTimer = 0;
    state.isRecording = false;

    record("meta", {
      action: "recording_stopped_without_save",
      redactionStats: clone(state.redactionStats),
      droppedEventCount: state.droppedEventCount
    });

    return flushAll();
  }

  function save(options) {
    var sessionName = normalizeSessionName(options && options.sessionName);
    if (options && Object.prototype.hasOwnProperty.call(options, "sessionName")) {
      config.sessionName = sessionName;
    }

    var pausePromise = state.isRecording ? pause() : Promise.resolve();

    if (!state.sessionId) {
      return pausePromise.then(function noSession() {
        return { ok: true, skipped: true };
      });
    }

    return pausePromise.then(function afterPause() {
      record("meta", {
        action: "recording_saved",
        redactionStats: clone(state.redactionStats),
        droppedEventCount: state.droppedEventCount
      });
      return flushAll();
    }).then(function afterFlush() {
      return postJson("/api/replay/sessions/end", {
        sessionId: state.sessionId,
        sessionName: config.sessionName,
        endedAt: Date.now(),
        status: "ended",
        redactionStats: state.redactionStats,
        droppedEventCount: state.droppedEventCount
      }).then(function markEnded(response) {
        state.hasEnded = true;
        return response;
      });
    });
  }

  function stop() {
    return save();
  }

  function flush() {
    if (!state.sessionId || !state.queue.length) {
      return Promise.resolve({ inserted: 0 });
    }

    var events = state.queue.splice(0, config.maxBatchSize);
    return postJson("/api/replay/events/batch", {
      sessionId: state.sessionId,
      projectId: config.projectId,
      userId: config.userId,
      sessionName: config.sessionName,
      pageUrl: location.href,
      userAgent: navigator.userAgent,
      viewport: getViewport(),
      startedAt: state.startedAt,
      recordingConfig: {
        privacy: {
          maskAllInputs: config.maskAllInputs,
          blockSelectors: config.blockSelectors,
          maskTextSelectors: config.maskTextSelectors
        },
        limits: {
          maxEvents: config.maxEvents,
          maxBatchSize: config.maxBatchSize,
          collectIntervalMs: config.collectIntervalMs
        },
        collectMutations: config.collectMutations,
        enabledEvents: config.enabledEvents
      },
      redactionStats: state.redactionStats,
      droppedEventCount: state.droppedEventCount,
      events: events
    }).catch(function onFlushFailed(error) {
      state.queue = events.concat(state.queue).slice(0, config.maxEvents);
      throw error;
    });
  }

  function flushAll() {
    if (!state.sessionId || !state.queue.length) {
      return Promise.resolve({ inserted: 0 });
    }

    return flush().then(function flushNext(result) {
      if (state.queue.length) {
        return flushAll().then(function mergeResult(next) {
          return {
            inserted: Number(result.inserted || 0) + Number(next.inserted || 0)
          };
        });
      }
      return result;
    });
  }

  function track(eventType, data) {
    record("event", buildTrackData(eventType, data));
    return api;
  }

  function record(type, data) {
    if (!state.isRecording && type !== "meta") {
      return;
    }

    if (type === "mutation" && !config.collectMutations) {
      return;
    }

    if (type === "event" && !isEventEnabled(data.eventType)) {
      return;
    }

    if (state.queue.length >= config.maxEvents) {
      state.droppedEventCount += 1;
      return;
    }

    var now = Date.now();
    state.queue.push(buildRecord(type, data, ++state.sequence, now, now - state.startedAt));
    if (type === "event" && behaviorListeners.size) {
      // Observe accepted events without passing input values or a mutable queued record.
      var summary = Object.freeze({
        at: now, eventType: data.eventType, action: data.action || "", target: data.target || "",
        title: data.title || "", text: data.eventType === "click" ? data.text : ""
      });
      behaviorListeners.forEach(function notify(listener) {
        try { listener(summary); } catch (_error) { /* A display error must not interrupt collection. */ }
      });
    }

    if (state.queue.length >= config.maxBatchSize) {
      flush().catch(noop);
    }
  }

  function attachListeners() {
    add(document, "click", handleClick, true);
    add(document, "input", handleInputLike, true);
    add(document, "change", handleInputLike, true);
    add(document, "scroll", handleScroll, true);
    add(global, "hashchange", handleNavigation, true);
    add(global, "popstate", handleNavigation, true);
    add(global, "pagehide", handlePageHide, true);
    add(document, "close", handleDialogClose, true);
    patchDialogMethods();
  }

  function detachListeners() {
    state.listeners.forEach(function removeListener(item) {
      item.target.removeEventListener(item.type, item.handler, item.options);
    });
    state.listeners = [];
    unpatchDialogMethods();
  }

  function add(target, type, handler, capture) {
    var options = { capture: Boolean(capture), passive: type === "scroll" };
    target.addEventListener(type, handler, options);
    state.listeners.push({ target: target, type: type, handler: handler, options: options });
  }

  function handleClick(event) {
    if (!isEventEnabled("click")) {
      return;
    }

    if (shouldSkipNode(event.target)) {
      state.redactionStats.blockedNodeEvents += 1;
      return;
    }

    var button = findButton(event.target);
    if (button) record("event", buildClickData(event, button));
  }

  function findButton(target) {
    return target && target.closest ? target.closest(BUTTON_SELECTOR) : null;
  }

  function buildClickData(event, button) {
    var view = event.view || global;
    return {
      eventType: "click",
      target: getNodePath(button),
      x: event.clientX,
      y: event.clientY,
      viewportWidth: view.innerWidth,
      viewportHeight: view.innerHeight,
      button: event.button,
      text: getMaskedText(button)
    };
  }

  function buildTrackData(eventType, data) {
    var aliases = { view_state: "page", change: "input", dialog_open: "pop", dialog_close: "pop" };
    var detail = merge({}, data);
    if (eventType === "dialog_open" || eventType === "dialog_close") detail.action = eventType === "dialog_open" ? "open" : "close";
    if (eventType === "change") detail.action = "change";
    detail.eventType = Object.prototype.hasOwnProperty.call(aliases, eventType) ? aliases[eventType] : eventType;
    return detail;
  }

  function buildRecord(type, data, id, at, timeOffsetMs) {
    return { id: id, type: type, at: at, timeOffsetMs: timeOffsetMs, data: data || {} };
  }

  // Read-only preview: shares builders with handleClick/track/record, but never
  // starts recording, increments sequence, queues events or sends a request.
  function previewCollection(options) {
    options = options || {};
    var eventType = options.eventType || "click";
    var detail = buildTrackData(eventType, options.data);
    if (!isEventEnabled(detail.eventType)) return { collectible: false, reason: "이 세션의 수집 설정에서 해당 이벤트가 비활성화되어 있습니다." };
    if (options.target && shouldSkipNode(options.target)) return { collectible: false, reason: "개인정보 보호 정책으로 수집이 제외된 요소입니다." };
    var button = findButton(options.target);
    if (eventType === "click" && !button) return { collectible: false, reason: "버튼을 선택해 주세요." };
    var data = eventType === "click" ? buildClickData({
      target: options.target, view: options.target && options.target.ownerDocument.defaultView,
      clientX: "<클릭 시 X 좌표>", clientY: "<클릭 시 Y 좌표>", button: 0
    }, button) : detail;
    return { collectible: true, log: buildRecord("event", data, "<수집 시 이벤트 순번>", "<수집 시각: epoch ms>", "<세션 시작 후 경과 ms>") };
  }

  function handleInputLike(event) {
    if (!isEventEnabled("input")) return;
    if (shouldSkipNode(event.target)) {
      state.redactionStats.blockedNodeEvents += 1;
      return;
    }

    var raw = getInputValue(event.target, false);
    var masked = getInputValue(event.target, config.maskAllInputs || isSensitiveNode(event.target) || event.target.type === "password");
    var checked = /^(checkbox|radio)$/.test(event.target.type) ? event.target.checked : undefined;
    var signature = JSON.stringify([masked, checked]);
    if (event.type === "change") {
      var duplicate = state.pendingInputs.get(event.target) === signature;
      state.pendingInputs.delete(event.target);
      if (duplicate) return;
    } else {
      state.pendingInputs.set(event.target, signature);
    }
    if (raw !== masked) {
      state.redactionStats.maskedInputEvents += 1;
    }

    record("event", {
      eventType: "input",
      action: event.type,
      target: getNodePath(event.target),
      checked: checked,
      value: masked
    });
  }

  function handleDialogClose(event) {
    var target = event && event.target;
    if (!isDialogElement(target) || !isEventEnabled("pop")) {
      return;
    }
    recordDialogEvent(target, "dialog_close", {
      modal: false
    });
  }

  function handleScroll(event) {
    if (!isEventEnabled("scroll") || shouldSkipNode(event.target)) {
      return;
    }

    if (shouldDebounce("scroll", 120)) {
      return;
    }

    var target = event.target === document ? document.scrollingElement : event.target;
    record("event", {
      eventType: "scroll",
      target: getNodePath(target),
      scrollTop: target && "scrollTop" in target ? target.scrollTop : global.scrollY,
      scrollLeft: target && "scrollLeft" in target ? target.scrollLeft : global.scrollX
    });
  }

  function handleNavigation() {
    var href = location.href;
    if (href === state.lastHref) return;
    state.lastHref = href;
    track("page", { href: href, title: document.title });
  }

  function handlePageHide() {
    var batch = state.queue.splice(0);
    if (batch.length && navigator.sendBeacon) {
      var payload = JSON.stringify({
        sessionId: state.sessionId,
        projectId: config.projectId,
        userId: config.userId,
        pageUrl: location.href,
        userAgent: navigator.userAgent,
        viewport: getViewport(),
        startedAt: state.startedAt,
        redactionStats: state.redactionStats,
        droppedEventCount: state.droppedEventCount,
        events: batch
      });
      navigator.sendBeacon(resolveEndpoint("/api/replay/events/batch"), new Blob([payload], { type: "application/json" }));
    }

    if (navigator.sendBeacon && state.sessionId) {
      navigator.sendBeacon(resolveEndpoint("/api/replay/sessions/end"), new Blob([JSON.stringify({
        sessionId: state.sessionId,
        endedAt: Date.now(),
        status: "ended",
        redactionStats: state.redactionStats,
        droppedEventCount: state.droppedEventCount
      })], { type: "application/json" }));
    }
  }

  function patchHistory() {
    if (state.historyPatched) {
      return;
    }

    state.originalPushState = history.pushState;
    state.originalReplaceState = history.replaceState;

    history.pushState = function patchedPushState(data, title, url) {
      var result = state.originalPushState.apply(history, arguments);
      handleNavigation();
      return result;
    };

    history.replaceState = function patchedReplaceState(data, title, url) {
      var result = state.originalReplaceState.apply(history, arguments);
      handleNavigation();
      return result;
    };

    state.historyPatched = true;
  }

  function unpatchHistory() {
    if (!state.historyPatched) {
      return;
    }
    history.pushState = state.originalPushState;
    history.replaceState = state.originalReplaceState;
    state.originalPushState = null;
    state.originalReplaceState = null;
    state.historyPatched = false;
  }

  function attachMutationObserver() {
    if (!config.collectMutations || !global.MutationObserver || state.mutationObserver) {
      return;
    }

    state.mutationObserver = new MutationObserver(function onMutations(mutations) {
      mutations.forEach(function eachMutation(mutation) {
        if (shouldSkipNode(mutation.target)) {
          state.redactionStats.blockedMutations += 1;
          return;
        }

        record("mutation", {
          eventType: "mutation_" + mutation.type,
          mutationType: mutation.type,
          target: getNodePath(mutation.target),
          attributeName: mutation.attributeName,
          oldValue: redactIfSensitive(mutation.oldValue, mutation.target),
          newValue: getMutationNewValue(mutation),
          targetInnerHTML: getSafeInnerHTML(mutation.target),
          addedNodes: Array.prototype.slice.call(mutation.addedNodes || []).map(serializeNode),
          removedNodes: Array.prototype.slice.call(mutation.removedNodes || []).map(serializeNode)
        });
      });
    });

    state.mutationObserver.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
      attributeOldValue: true,
      characterDataOldValue: true
    });
  }

  function detachMutationObserver() {
    if (state.mutationObserver) {
      state.mutationObserver.disconnect();
      state.mutationObserver = null;
    }
  }

  function syncMutationObserver() {
    if (config.collectMutations) {
      attachMutationObserver();
    } else {
      detachMutationObserver();
    }
  }

  function patchDialogMethods() {
    var proto = global.HTMLDialogElement && global.HTMLDialogElement.prototype;
    if (!proto || state.dialogPatched) {
      return;
    }

    state.originalDialogShow = typeof proto.show === "function" ? proto.show : null;
    state.originalDialogShowModal = typeof proto.showModal === "function" ? proto.showModal : null;

    if (state.originalDialogShow) {
      proto.show = function patchedDialogShow() {
        var wasOpen = this.open;
        var result = state.originalDialogShow.apply(this, arguments);
        if (!wasOpen) recordDialogEvent(this, "dialog_open", {
          modal: false
        });
        return result;
      };
    }

    if (state.originalDialogShowModal) {
      proto.showModal = function patchedDialogShowModal() {
        var wasOpen = this.open;
        var result = state.originalDialogShowModal.apply(this, arguments);
        if (!wasOpen) recordDialogEvent(this, "dialog_open", {
          modal: true
        });
        return result;
      };
    }

    state.dialogPatched = true;
  }

  function unpatchDialogMethods() {
    var proto = global.HTMLDialogElement && global.HTMLDialogElement.prototype;
    if (!proto || !state.dialogPatched) {
      return;
    }

    if (state.originalDialogShow) {
      proto.show = state.originalDialogShow;
    }
    if (state.originalDialogShowModal) {
      proto.showModal = state.originalDialogShowModal;
    }

    state.originalDialogShow = null;
    state.originalDialogShowModal = null;
    state.dialogPatched = false;
  }

  function recordDialogEvent(dialog, eventType, extra) {
    if (!state.isRecording || !isEventEnabled("pop") || !isDialogElement(dialog)) {
      return;
    }
    if (shouldSkipNode(dialog)) {
      state.redactionStats.blockedNodeEvents += 1;
      return;
    }

    record("event", merge({
      eventType: "pop",
      action: eventType === "dialog_open" ? "open" : "close",
      target: getNodePath(dialog),
      dialogId: dialog.id || "",
      open: Boolean(dialog.open),
      returnValue: dialog.returnValue || "",
      text: getMaskedText(dialog)
    }, extra || {}));
  }

  function isDialogElement(node) {
    return Boolean(global.HTMLDialogElement && node instanceof global.HTMLDialogElement);
  }

  function getSnapshotHtml() {
    var cloneNode = document.documentElement.cloneNode(true);
    sanitizeTree(cloneNode);
    return "<!doctype html>\n" + cloneNode.outerHTML;
  }

  function sanitizeTree(root) {
    Array.prototype.slice.call(root.querySelectorAll("script")).forEach(function removeScript(script) {
      script.remove();
    });

    Array.prototype.slice.call(root.querySelectorAll(config.blockSelectors.join(","))).forEach(function removeBlocked(node) {
      node.setAttribute("data-sr-redacted", "blocked");
      node.textContent = "";
    });

    Array.prototype.slice.call(root.querySelectorAll("input, textarea")).forEach(function maskInput(input) {
      if (config.maskAllInputs) {
        input.setAttribute("value", maskValue(input.value));
        input.textContent = "";
      }
    });

    Array.prototype.slice.call(root.querySelectorAll(config.maskTextSelectors.join(","))).forEach(function maskText(node) {
      node.textContent = maskValue(node.textContent || "");
    });
  }

  function serializeNode(node) {
    if (!node) {
      return null;
    }

    if (node.nodeType === Node.TEXT_NODE) {
      return {
        nodeType: "text",
        textContent: redactIfSensitive(node.textContent, node)
      };
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      if (shouldSkipNode(node)) {
        state.redactionStats.redactedSerializedNodes += 1;
        return {
          nodeType: "element",
          path: getNodePath(node),
          tagName: node.tagName.toLowerCase(),
          outerHTML: "[redacted]"
        };
      }

      var cloneNode = node.cloneNode(true);
      sanitizeTree(cloneNode);
      return {
        nodeType: "element",
        path: getNodePath(node),
        tagName: node.tagName.toLowerCase(),
        outerHTML: cloneNode.outerHTML
      };
    }

    return {
      nodeType: "other"
    };
  }

  function getSafeInnerHTML(target) {
    if (!target || target.nodeType !== Node.ELEMENT_NODE || shouldSkipNode(target)) {
      return null;
    }

    var html = String(target.innerHTML || "");
    if (html.length > 120000) {
      state.redactionStats.truncatedMutationHtml += 1;
      return null;
    }
    return html;
  }

  function getMutationNewValue(mutation) {
    if (mutation.type === "attributes" && mutation.target && mutation.attributeName) {
      return redactIfSensitive(mutation.target.getAttribute(mutation.attributeName), mutation.target);
    }
    if (mutation.type === "characterData") {
      return redactIfSensitive(mutation.target.textContent, mutation.target);
    }
    return null;
  }

  function redactIfSensitive(value, node) {
    if (isSensitiveNode(node)) {
      state.redactionStats.maskedMutationValues += 1;
      return "[redacted]";
    }
    return value;
  }

  function shouldSkipNode(node) {
    var el = node && node.nodeType === Node.ELEMENT_NODE ? node : node && node.parentElement;
    return Boolean(el && matchesAny(el, config.blockSelectors));
  }

  function isSensitiveNode(node) {
    var el = node && node.nodeType === Node.ELEMENT_NODE ? node : node && node.parentElement;
    return Boolean(el && matchesAny(el, config.maskTextSelectors));
  }

  function matchesAny(el, selectors) {
    return selectors.some(function eachSelector(selector) {
      try {
        return el.matches(selector) || Boolean(el.closest(selector));
      } catch (_error) {
        return false;
      }
    });
  }

  function getInputValue(target, masked) {
    if (!target || !("value" in target)) {
      return "";
    }
    return masked ? maskValue(target.value) : target.value;
  }

  function getMaskedText(target) {
    if (!target || !target.textContent) {
      return "";
    }
    var sensitiveChild = config.maskTextSelectors.concat(config.blockSelectors).some(function contains(selector) {
      try { return Boolean(target.querySelector && target.querySelector(selector)); } catch (_error) { return false; }
    });
    return isSensitiveNode(target) || sensitiveChild ? "[redacted]" : String(target.textContent).trim().slice(0, 80);
  }

  function maskValue(value) {
    var text = String(value || "");
    return text ? "*".repeat(Math.min(text.length, 12)) : "";
  }

  function getNodePath(node) {
    var doc = node && node.ownerDocument || document;
    if (!node || node === doc) {
      return "document";
    }
    if (node === doc.documentElement) {
      return "html";
    }
    if (node === doc.body) {
      return "html > body";
    }
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return getNodePath(node.parentElement);
    }
    if (node.id) {
      return "#" + cssEscape(node.id);
    }

    var parts = [];
    var current = node;
    while (current && current.nodeType === Node.ELEMENT_NODE && current !== doc.documentElement) {
      var name = current.tagName.toLowerCase();
      var parent = current.parentElement;
      if (parent) {
        var sameTag = Array.prototype.filter.call(parent.children, function filterChild(child) {
          return child.tagName === current.tagName;
        });
        if (sameTag.length > 1) {
          name += ":nth-of-type(" + (sameTag.indexOf(current) + 1) + ")";
        }
      }
      parts.unshift(name);
      current = parent;
    }
    return "html > " + parts.join(" > ");
  }

  function getIframeSummary() {
    return Array.prototype.slice.call(document.querySelectorAll("iframe")).map(function summarize(frame) {
      return {
        path: getNodePath(frame),
        src: frame.getAttribute("src") || "",
        title: frame.getAttribute("title") || ""
      };
    });
  }

  function getViewport() {
    return {
      width: global.innerWidth,
      height: global.innerHeight
    };
  }

  function buildSessionMeta() {
    return {
      sessionId: state.sessionId,
      projectId: config.projectId,
      userId: config.userId,
      sessionName: config.sessionName,
      pageUrl: location.href,
      userAgent: navigator.userAgent,
      viewport: getViewport(),
      startedAt: state.startedAt,
      status: "recording",
      recordingConfig: {
        privacy: {
          maskAllInputs: config.maskAllInputs,
          blockSelectors: config.blockSelectors,
          maskTextSelectors: config.maskTextSelectors
        },
        collectMutations: config.collectMutations,
        enabledEvents: config.enabledEvents
      }
    };
  }

  function postJson(pathname, body) {
    var payload = JSON.stringify(body);
    return postJsonAttempt(pathname, payload, 1);
  }

  function postJsonAttempt(pathname, payload, attempt) {
    return fetch(resolveEndpoint(pathname), {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: payload,
      keepalive: payload.length < 60000
    }).then(function parseResponse(response) {
      return response.text().then(function parseBody(text) {
        var json = parseJsonResponse(text);
        if (!response.ok) {
          throw createHttpError(response, json, text);
        }
        return json || {};
      });
    }).catch(function onPostFailed(error) {
      if (attempt < POST_RETRY_ATTEMPTS && isTransientPostError(error)) {
        return delay(POST_RETRY_BASE_DELAY_MS * attempt).then(function retryPost() {
          return postJsonAttempt(pathname, payload, attempt + 1);
        });
      }
      throw error;
    });
  }

  function createHttpError(response, json, text) {
    var message = (json && json.error) || text || ("HTTP " + response.status);
    var error = new Error(message);
    error.status = response.status;
    error.retryable = isRetryableStatus(response.status) || isTransientMessage(message);
    return error;
  }

  function isRetryableStatus(status) {
    return status === 408 || status === 429 || status === 500 || status === 502 || status === 503 || status === 504;
  }

  function isTransientPostError(error) {
    if (!error) {
      return false;
    }
    return Boolean(error.retryable) || isTransientMessage(error.message);
  }

  function isTransientMessage(message) {
    var text = String(message || "").toLowerCase();
    return (
      text.indexOf("failed to fetch") >= 0 ||
      text.indexOf("networkerror") >= 0 ||
      text.indexOf("network error") >= 0 ||
      text.indexOf("timeout") >= 0 ||
      text.indexOf("connection terminated") >= 0 ||
      text.indexOf("temporarily unavailable") >= 0
    );
  }

  function parseJsonResponse(text) {
    if (!text) {
      return null;
    }
    try {
      return JSON.parse(text);
    } catch (error) {
      return null;
    }
  }

  function resolveEndpoint(pathname) {
    return String(config.endpointBase || "").replace(/\/$/, "") + pathname;
  }

  function shouldDebounce(type, ms) {
    var now = Date.now();
    if (now - (state.lastByType[type] || 0) < ms) {
      return true;
    }
    state.lastByType[type] = now;
    return false;
  }

  function createId() {
    if (global.crypto && typeof global.crypto.randomUUID === "function") {
      return global.crypto.randomUUID();
    }
    return "sr_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2);
  }

  function delay(ms) {
    return new Promise(function delayResolve(resolve) {
      global.setTimeout(resolve, ms);
    });
  }

  function readData(name, fallback) {
    if (!currentScript || !currentScript.dataset) {
      return fallback;
    }
    return currentScript.dataset[name] === undefined ? fallback : currentScript.dataset[name];
  }

  function normalizeSessionName(value) {
    return String(value || "").trim().slice(0, 80);
  }

  function merge(base, next) {
    var output = clone(base);
    Object.keys(next || {}).forEach(function assign(key) {
      output[key] = next[key];
    });
    return output;
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value || {}));
  }

  function toSelectorArray(value, fallback) {
    if (Array.isArray(value)) {
      return value.filter(Boolean);
    }
    if (typeof value === "string") {
      return value.split(",").map(function trim(item) {
        return item.trim();
      }).filter(Boolean);
    }
    return fallback.slice();
  }

  function legacyMutationSetting(value, fallback) {
    if (Array.isArray(value)) {
      value = value.map(function trim(key) { return String(key).trim(); });
      var legacy = value.some(function oldSetting(key) { return ["mutation", "navigation", "dialog", "change", "submit", "mousemove"].includes(key); });
      if (legacy) return value.includes("mutation");
    } else if (value && value.mutation !== undefined) {
      return Boolean(value.mutation);
    }
    return fallback;
  }

  function normalizeEnabledEvents(value) {
    var flags = clone(DEFAULT_ENABLED_EVENTS);
    if (Array.isArray(value)) {
      var keys = value.map(function trim(name) { return String(name).trim(); });
      Object.keys(flags).forEach(function select(key) { flags[key] = keys.includes(key); });
      if (keys.includes("navigation")) flags.page = true;
      if (keys.includes("dialog")) flags.pop = true;
      if (keys.includes("change")) flags.input = true;
    } else if (value && typeof value === "object") {
      Object.keys(flags).forEach(function assign(key) {
        if (value[key] !== undefined) flags[key] = Boolean(value[key]);
      });
      if (value.page === undefined && value.navigation !== undefined) flags.page = Boolean(value.navigation);
      if (value.pop === undefined && value.dialog !== undefined) flags.pop = Boolean(value.dialog);
      if (value.change !== undefined) flags.input = Boolean(value.input || value.change);
    }
    return flags;
  }

  function isEventEnabled(name) {
    return Object.prototype.hasOwnProperty.call(DEFAULT_ENABLED_EVENTS, name) && Boolean(config.enabledEvents[name]);
  }

  function cssEscape(value) {
    if (global.CSS && typeof global.CSS.escape === "function") {
      return global.CSS.escape(value);
    }
    return String(value).replace(/[^a-zA-Z0-9_-]/g, "\\$&");
  }

  function resetRedactionStats() {
    Object.keys(state.redactionStats).forEach(function reset(key) {
      state.redactionStats[key] = 0;
    });
  }

  function noop() {}
})(window);
