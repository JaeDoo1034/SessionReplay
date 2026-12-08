const jd = 'button, [role="button"], input[type="button"], input[type="submit"], input[type="reset"], input[type="image"]', k0 = Object.freeze({
  page: "페이지 방문",
  click: "버튼 클릭",
  scroll: "스크롤",
  pop: "팝업",
  input: "입력"
}), N0 = /* @__PURE__ */ new Map([
  ["view_state", "page"],
  ["history_pushstate", "page"],
  ["history_replacestate", "page"],
  ["hashchange", "page"],
  ["popstate", "page"],
  ["pageshow", "page"],
  ["dialog_open", "pop"],
  ["dialog_close", "pop"],
  ["change", "input"]
]);
function lo(t) {
  var i;
  if ((t == null ? void 0 : t.type) !== "event") return "";
  const r = (i = t.data) == null ? void 0 : i.eventType;
  return Object.hasOwn(k0, r) ? r : N0.get(r) || "";
}
function sh(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var wa = { exports: {} }, Le = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var bd;
function C0() {
  if (bd) return Le;
  bd = 1;
  var t = Symbol.for("react.element"), r = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), l = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), c = Symbol.for("react.provider"), f = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), v = Symbol.iterator;
  function m(_) {
    return _ === null || typeof _ != "object" ? null : (_ = v && _[v] || _["@@iterator"], typeof _ == "function" ? _ : null);
  }
  var x = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, k = Object.assign, E = {};
  function N(_, F, K) {
    this.props = _, this.context = F, this.refs = E, this.updater = K || x;
  }
  N.prototype.isReactComponent = {}, N.prototype.setState = function(_, F) {
    if (typeof _ != "object" && typeof _ != "function" && _ != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, _, F, "setState");
  }, N.prototype.forceUpdate = function(_) {
    this.updater.enqueueForceUpdate(this, _, "forceUpdate");
  };
  function M() {
  }
  M.prototype = N.prototype;
  function R(_, F, K) {
    this.props = _, this.context = F, this.refs = E, this.updater = K || x;
  }
  var S = R.prototype = new M();
  S.constructor = R, k(S, N.prototype), S.isPureReactComponent = !0;
  var P = Array.isArray, A = Object.prototype.hasOwnProperty, b = { current: null }, B = { key: !0, ref: !0, __self: !0, __source: !0 };
  function V(_, F, K) {
    var X, ue = {}, ce = null, fe = null;
    if (F != null) for (X in F.ref !== void 0 && (fe = F.ref), F.key !== void 0 && (ce = "" + F.key), F) A.call(F, X) && !B.hasOwnProperty(X) && (ue[X] = F[X]);
    var se = arguments.length - 2;
    if (se === 1) ue.children = K;
    else if (1 < se) {
      for (var de = Array(se), Ne = 0; Ne < se; Ne++) de[Ne] = arguments[Ne + 2];
      ue.children = de;
    }
    if (_ && _.defaultProps) for (X in se = _.defaultProps, se) ue[X] === void 0 && (ue[X] = se[X]);
    return { $$typeof: t, type: _, key: ce, ref: fe, props: ue, _owner: b.current };
  }
  function ee(_, F) {
    return { $$typeof: t, type: _.type, key: F, ref: _.ref, props: _.props, _owner: _._owner };
  }
  function oe(_) {
    return typeof _ == "object" && _ !== null && _.$$typeof === t;
  }
  function Z(_) {
    var F = { "=": "=0", ":": "=2" };
    return "$" + _.replace(/[=:]/g, function(K) {
      return F[K];
    });
  }
  var te = /\/+/g;
  function J(_, F) {
    return typeof _ == "object" && _ !== null && _.key != null ? Z("" + _.key) : F.toString(36);
  }
  function C(_, F, K, X, ue) {
    var ce = typeof _;
    (ce === "undefined" || ce === "boolean") && (_ = null);
    var fe = !1;
    if (_ === null) fe = !0;
    else switch (ce) {
      case "string":
      case "number":
        fe = !0;
        break;
      case "object":
        switch (_.$$typeof) {
          case t:
          case r:
            fe = !0;
        }
    }
    if (fe) return fe = _, ue = ue(fe), _ = X === "" ? "." + J(fe, 0) : X, P(ue) ? (K = "", _ != null && (K = _.replace(te, "$&/") + "/"), C(ue, F, K, "", function(Ne) {
      return Ne;
    })) : ue != null && (oe(ue) && (ue = ee(ue, K + (!ue.key || fe && fe.key === ue.key ? "" : ("" + ue.key).replace(te, "$&/") + "/") + _)), F.push(ue)), 1;
    if (fe = 0, X = X === "" ? "." : X + ":", P(_)) for (var se = 0; se < _.length; se++) {
      ce = _[se];
      var de = X + J(ce, se);
      fe += C(ce, F, K, de, ue);
    }
    else if (de = m(_), typeof de == "function") for (_ = de.call(_), se = 0; !(ce = _.next()).done; ) ce = ce.value, de = X + J(ce, se++), fe += C(ce, F, K, de, ue);
    else if (ce === "object") throw F = String(_), Error("Objects are not valid as a React child (found: " + (F === "[object Object]" ? "object with keys {" + Object.keys(_).join(", ") + "}" : F) + "). If you meant to render a collection of children, use an array instead.");
    return fe;
  }
  function H(_, F, K) {
    if (_ == null) return _;
    var X = [], ue = 0;
    return C(_, X, "", "", function(ce) {
      return F.call(K, ce, ue++);
    }), X;
  }
  function D(_) {
    if (_._status === -1) {
      var F = _._result;
      F = F(), F.then(function(K) {
        (_._status === 0 || _._status === -1) && (_._status = 1, _._result = K);
      }, function(K) {
        (_._status === 0 || _._status === -1) && (_._status = 2, _._result = K);
      }), _._status === -1 && (_._status = 0, _._result = F);
    }
    if (_._status === 1) return _._result.default;
    throw _._result;
  }
  var j = { current: null }, z = { transition: null }, L = { ReactCurrentDispatcher: j, ReactCurrentBatchConfig: z, ReactCurrentOwner: b };
  function O() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Le.Children = { map: H, forEach: function(_, F, K) {
    H(_, function() {
      F.apply(this, arguments);
    }, K);
  }, count: function(_) {
    var F = 0;
    return H(_, function() {
      F++;
    }), F;
  }, toArray: function(_) {
    return H(_, function(F) {
      return F;
    }) || [];
  }, only: function(_) {
    if (!oe(_)) throw Error("React.Children.only expected to receive a single React element child.");
    return _;
  } }, Le.Component = N, Le.Fragment = i, Le.Profiler = u, Le.PureComponent = R, Le.StrictMode = l, Le.Suspense = h, Le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = L, Le.act = O, Le.cloneElement = function(_, F, K) {
    if (_ == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + _ + ".");
    var X = k({}, _.props), ue = _.key, ce = _.ref, fe = _._owner;
    if (F != null) {
      if (F.ref !== void 0 && (ce = F.ref, fe = b.current), F.key !== void 0 && (ue = "" + F.key), _.type && _.type.defaultProps) var se = _.type.defaultProps;
      for (de in F) A.call(F, de) && !B.hasOwnProperty(de) && (X[de] = F[de] === void 0 && se !== void 0 ? se[de] : F[de]);
    }
    var de = arguments.length - 2;
    if (de === 1) X.children = K;
    else if (1 < de) {
      se = Array(de);
      for (var Ne = 0; Ne < de; Ne++) se[Ne] = arguments[Ne + 2];
      X.children = se;
    }
    return { $$typeof: t, type: _.type, key: ue, ref: ce, props: X, _owner: fe };
  }, Le.createContext = function(_) {
    return _ = { $$typeof: f, _currentValue: _, _currentValue2: _, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, _.Provider = { $$typeof: c, _context: _ }, _.Consumer = _;
  }, Le.createElement = V, Le.createFactory = function(_) {
    var F = V.bind(null, _);
    return F.type = _, F;
  }, Le.createRef = function() {
    return { current: null };
  }, Le.forwardRef = function(_) {
    return { $$typeof: p, render: _ };
  }, Le.isValidElement = oe, Le.lazy = function(_) {
    return { $$typeof: g, _payload: { _status: -1, _result: _ }, _init: D };
  }, Le.memo = function(_, F) {
    return { $$typeof: y, type: _, compare: F === void 0 ? null : F };
  }, Le.startTransition = function(_) {
    var F = z.transition;
    z.transition = {};
    try {
      _();
    } finally {
      z.transition = F;
    }
  }, Le.unstable_act = O, Le.useCallback = function(_, F) {
    return j.current.useCallback(_, F);
  }, Le.useContext = function(_) {
    return j.current.useContext(_);
  }, Le.useDebugValue = function() {
  }, Le.useDeferredValue = function(_) {
    return j.current.useDeferredValue(_);
  }, Le.useEffect = function(_, F) {
    return j.current.useEffect(_, F);
  }, Le.useId = function() {
    return j.current.useId();
  }, Le.useImperativeHandle = function(_, F, K) {
    return j.current.useImperativeHandle(_, F, K);
  }, Le.useInsertionEffect = function(_, F) {
    return j.current.useInsertionEffect(_, F);
  }, Le.useLayoutEffect = function(_, F) {
    return j.current.useLayoutEffect(_, F);
  }, Le.useMemo = function(_, F) {
    return j.current.useMemo(_, F);
  }, Le.useReducer = function(_, F, K) {
    return j.current.useReducer(_, F, K);
  }, Le.useRef = function(_) {
    return j.current.useRef(_);
  }, Le.useState = function(_) {
    return j.current.useState(_);
  }, Le.useSyncExternalStore = function(_, F, K) {
    return j.current.useSyncExternalStore(_, F, K);
  }, Le.useTransition = function() {
    return j.current.useTransition();
  }, Le.version = "18.3.1", Le;
}
var Hd;
function ki() {
  return Hd || (Hd = 1, wa.exports = C0()), wa.exports;
}
var G = ki();
const W = /* @__PURE__ */ sh(G);
var Bs = {}, xa = { exports: {} }, Mt = {}, Sa = { exports: {} }, Ea = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bd;
function M0() {
  return Bd || (Bd = 1, (function(t) {
    function r(z, L) {
      var O = z.length;
      z.push(L);
      e: for (; 0 < O; ) {
        var _ = O - 1 >>> 1, F = z[_];
        if (0 < u(F, L)) z[_] = L, z[O] = F, O = _;
        else break e;
      }
    }
    function i(z) {
      return z.length === 0 ? null : z[0];
    }
    function l(z) {
      if (z.length === 0) return null;
      var L = z[0], O = z.pop();
      if (O !== L) {
        z[0] = O;
        e: for (var _ = 0, F = z.length, K = F >>> 1; _ < K; ) {
          var X = 2 * (_ + 1) - 1, ue = z[X], ce = X + 1, fe = z[ce];
          if (0 > u(ue, O)) ce < F && 0 > u(fe, ue) ? (z[_] = fe, z[ce] = O, _ = ce) : (z[_] = ue, z[X] = O, _ = X);
          else if (ce < F && 0 > u(fe, O)) z[_] = fe, z[ce] = O, _ = ce;
          else break e;
        }
      }
      return L;
    }
    function u(z, L) {
      var O = z.sortIndex - L.sortIndex;
      return O !== 0 ? O : z.id - L.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var c = performance;
      t.unstable_now = function() {
        return c.now();
      };
    } else {
      var f = Date, p = f.now();
      t.unstable_now = function() {
        return f.now() - p;
      };
    }
    var h = [], y = [], g = 1, v = null, m = 3, x = !1, k = !1, E = !1, N = typeof setTimeout == "function" ? setTimeout : null, M = typeof clearTimeout == "function" ? clearTimeout : null, R = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function S(z) {
      for (var L = i(y); L !== null; ) {
        if (L.callback === null) l(y);
        else if (L.startTime <= z) l(y), L.sortIndex = L.expirationTime, r(h, L);
        else break;
        L = i(y);
      }
    }
    function P(z) {
      if (E = !1, S(z), !k) if (i(h) !== null) k = !0, D(A);
      else {
        var L = i(y);
        L !== null && j(P, L.startTime - z);
      }
    }
    function A(z, L) {
      k = !1, E && (E = !1, M(V), V = -1), x = !0;
      var O = m;
      try {
        for (S(L), v = i(h); v !== null && (!(v.expirationTime > L) || z && !Z()); ) {
          var _ = v.callback;
          if (typeof _ == "function") {
            v.callback = null, m = v.priorityLevel;
            var F = _(v.expirationTime <= L);
            L = t.unstable_now(), typeof F == "function" ? v.callback = F : v === i(h) && l(h), S(L);
          } else l(h);
          v = i(h);
        }
        if (v !== null) var K = !0;
        else {
          var X = i(y);
          X !== null && j(P, X.startTime - L), K = !1;
        }
        return K;
      } finally {
        v = null, m = O, x = !1;
      }
    }
    var b = !1, B = null, V = -1, ee = 5, oe = -1;
    function Z() {
      return !(t.unstable_now() - oe < ee);
    }
    function te() {
      if (B !== null) {
        var z = t.unstable_now();
        oe = z;
        var L = !0;
        try {
          L = B(!0, z);
        } finally {
          L ? J() : (b = !1, B = null);
        }
      } else b = !1;
    }
    var J;
    if (typeof R == "function") J = function() {
      R(te);
    };
    else if (typeof MessageChannel < "u") {
      var C = new MessageChannel(), H = C.port2;
      C.port1.onmessage = te, J = function() {
        H.postMessage(null);
      };
    } else J = function() {
      N(te, 0);
    };
    function D(z) {
      B = z, b || (b = !0, J());
    }
    function j(z, L) {
      V = N(function() {
        z(t.unstable_now());
      }, L);
    }
    t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, t.unstable_continueExecution = function() {
      k || x || (k = !0, D(A));
    }, t.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ee = 0 < z ? Math.floor(1e3 / z) : 5;
    }, t.unstable_getCurrentPriorityLevel = function() {
      return m;
    }, t.unstable_getFirstCallbackNode = function() {
      return i(h);
    }, t.unstable_next = function(z) {
      switch (m) {
        case 1:
        case 2:
        case 3:
          var L = 3;
          break;
        default:
          L = m;
      }
      var O = m;
      m = L;
      try {
        return z();
      } finally {
        m = O;
      }
    }, t.unstable_pauseExecution = function() {
    }, t.unstable_requestPaint = function() {
    }, t.unstable_runWithPriority = function(z, L) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var O = m;
      m = z;
      try {
        return L();
      } finally {
        m = O;
      }
    }, t.unstable_scheduleCallback = function(z, L, O) {
      var _ = t.unstable_now();
      switch (typeof O == "object" && O !== null ? (O = O.delay, O = typeof O == "number" && 0 < O ? _ + O : _) : O = _, z) {
        case 1:
          var F = -1;
          break;
        case 2:
          F = 250;
          break;
        case 5:
          F = 1073741823;
          break;
        case 4:
          F = 1e4;
          break;
        default:
          F = 5e3;
      }
      return F = O + F, z = { id: g++, callback: L, priorityLevel: z, startTime: O, expirationTime: F, sortIndex: -1 }, O > _ ? (z.sortIndex = O, r(y, z), i(h) === null && z === i(y) && (E ? (M(V), V = -1) : E = !0, j(P, O - _))) : (z.sortIndex = F, r(h, z), k || x || (k = !0, D(A))), z;
    }, t.unstable_shouldYield = Z, t.unstable_wrapCallback = function(z) {
      var L = m;
      return function() {
        var O = m;
        m = L;
        try {
          return z.apply(this, arguments);
        } finally {
          m = O;
        }
      };
    };
  })(Ea)), Ea;
}
var Vd;
function P0() {
  return Vd || (Vd = 1, Sa.exports = M0()), Sa.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ud;
function T0() {
  if (Ud) return Mt;
  Ud = 1;
  var t = ki(), r = P0();
  function i(e) {
    for (var n = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, o = 1; o < arguments.length; o++) n += "&args[]=" + encodeURIComponent(arguments[o]);
    return "Minified React error #" + e + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var l = /* @__PURE__ */ new Set(), u = {};
  function c(e, n) {
    f(e, n), f(e + "Capture", n);
  }
  function f(e, n) {
    for (u[e] = n, e = 0; e < n.length; e++) l.add(n[e]);
  }
  var p = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), h = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, g = {}, v = {};
  function m(e) {
    return h.call(v, e) ? !0 : h.call(g, e) ? !1 : y.test(e) ? v[e] = !0 : (g[e] = !0, !1);
  }
  function x(e, n, o, s) {
    if (o !== null && o.type === 0) return !1;
    switch (typeof n) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return s ? !1 : o !== null ? !o.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function k(e, n, o, s) {
    if (n === null || typeof n > "u" || x(e, n, o, s)) return !0;
    if (s) return !1;
    if (o !== null) switch (o.type) {
      case 3:
        return !n;
      case 4:
        return n === !1;
      case 5:
        return isNaN(n);
      case 6:
        return isNaN(n) || 1 > n;
    }
    return !1;
  }
  function E(e, n, o, s, a, d, w) {
    this.acceptsBooleans = n === 2 || n === 3 || n === 4, this.attributeName = s, this.attributeNamespace = a, this.mustUseProperty = o, this.propertyName = e, this.type = n, this.sanitizeURL = d, this.removeEmptyString = w;
  }
  var N = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    N[e] = new E(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var n = e[0];
    N[n] = new E(n, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    N[e] = new E(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    N[e] = new E(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    N[e] = new E(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    N[e] = new E(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    N[e] = new E(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    N[e] = new E(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    N[e] = new E(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var M = /[\-:]([a-z])/g;
  function R(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var n = e.replace(
      M,
      R
    );
    N[n] = new E(n, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var n = e.replace(M, R);
    N[n] = new E(n, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var n = e.replace(M, R);
    N[n] = new E(n, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    N[e] = new E(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), N.xlinkHref = new E("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    N[e] = new E(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function S(e, n, o, s) {
    var a = N.hasOwnProperty(n) ? N[n] : null;
    (a !== null ? a.type !== 0 : s || !(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (k(n, o, a, s) && (o = null), s || a === null ? m(n) && (o === null ? e.removeAttribute(n) : e.setAttribute(n, "" + o)) : a.mustUseProperty ? e[a.propertyName] = o === null ? a.type === 3 ? !1 : "" : o : (n = a.attributeName, s = a.attributeNamespace, o === null ? e.removeAttribute(n) : (a = a.type, o = a === 3 || a === 4 && o === !0 ? "" : "" + o, s ? e.setAttributeNS(s, n, o) : e.setAttribute(n, o))));
  }
  var P = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, A = Symbol.for("react.element"), b = Symbol.for("react.portal"), B = Symbol.for("react.fragment"), V = Symbol.for("react.strict_mode"), ee = Symbol.for("react.profiler"), oe = Symbol.for("react.provider"), Z = Symbol.for("react.context"), te = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), C = Symbol.for("react.suspense_list"), H = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), j = Symbol.for("react.offscreen"), z = Symbol.iterator;
  function L(e) {
    return e === null || typeof e != "object" ? null : (e = z && e[z] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var O = Object.assign, _;
  function F(e) {
    if (_ === void 0) try {
      throw Error();
    } catch (o) {
      var n = o.stack.trim().match(/\n( *(at )?)/);
      _ = n && n[1] || "";
    }
    return `
` + _ + e;
  }
  var K = !1;
  function X(e, n) {
    if (!e || K) return "";
    K = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (n) if (n = function() {
        throw Error();
      }, Object.defineProperty(n.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(n, []);
        } catch (Q) {
          var s = Q;
        }
        Reflect.construct(e, [], n);
      } else {
        try {
          n.call();
        } catch (Q) {
          s = Q;
        }
        e.call(n.prototype);
      }
      else {
        try {
          throw Error();
        } catch (Q) {
          s = Q;
        }
        e();
      }
    } catch (Q) {
      if (Q && s && typeof Q.stack == "string") {
        for (var a = Q.stack.split(`
`), d = s.stack.split(`
`), w = a.length - 1, T = d.length - 1; 1 <= w && 0 <= T && a[w] !== d[T]; ) T--;
        for (; 1 <= w && 0 <= T; w--, T--) if (a[w] !== d[T]) {
          if (w !== 1 || T !== 1)
            do
              if (w--, T--, 0 > T || a[w] !== d[T]) {
                var I = `
` + a[w].replace(" at new ", " at ");
                return e.displayName && I.includes("<anonymous>") && (I = I.replace("<anonymous>", e.displayName)), I;
              }
            while (1 <= w && 0 <= T);
          break;
        }
      }
    } finally {
      K = !1, Error.prepareStackTrace = o;
    }
    return (e = e ? e.displayName || e.name : "") ? F(e) : "";
  }
  function ue(e) {
    switch (e.tag) {
      case 5:
        return F(e.type);
      case 16:
        return F("Lazy");
      case 13:
        return F("Suspense");
      case 19:
        return F("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = X(e.type, !1), e;
      case 11:
        return e = X(e.type.render, !1), e;
      case 1:
        return e = X(e.type, !0), e;
      default:
        return "";
    }
  }
  function ce(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case B:
        return "Fragment";
      case b:
        return "Portal";
      case ee:
        return "Profiler";
      case V:
        return "StrictMode";
      case J:
        return "Suspense";
      case C:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Z:
        return (e.displayName || "Context") + ".Consumer";
      case oe:
        return (e._context.displayName || "Context") + ".Provider";
      case te:
        var n = e.render;
        return e = e.displayName, e || (e = n.displayName || n.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case H:
        return n = e.displayName || null, n !== null ? n : ce(e.type) || "Memo";
      case D:
        n = e._payload, e = e._init;
        try {
          return ce(e(n));
        } catch {
        }
    }
    return null;
  }
  function fe(e) {
    var n = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (n.displayName || "Context") + ".Consumer";
      case 10:
        return (n._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = n.render, e = e.displayName || e.name || "", n.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return n;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return ce(n);
      case 8:
        return n === V ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof n == "function") return n.displayName || n.name || null;
        if (typeof n == "string") return n;
    }
    return null;
  }
  function se(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function de(e) {
    var n = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function Ne(e) {
    var n = de(e) ? "checked" : "value", o = Object.getOwnPropertyDescriptor(e.constructor.prototype, n), s = "" + e[n];
    if (!e.hasOwnProperty(n) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var a = o.get, d = o.set;
      return Object.defineProperty(e, n, { configurable: !0, get: function() {
        return a.call(this);
      }, set: function(w) {
        s = "" + w, d.call(this, w);
      } }), Object.defineProperty(e, n, { enumerable: o.enumerable }), { getValue: function() {
        return s;
      }, setValue: function(w) {
        s = "" + w;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[n];
      } };
    }
  }
  function Pe(e) {
    e._valueTracker || (e._valueTracker = Ne(e));
  }
  function xe(e) {
    if (!e) return !1;
    var n = e._valueTracker;
    if (!n) return !0;
    var o = n.getValue(), s = "";
    return e && (s = de(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== o ? (n.setValue(e), !0) : !1;
  }
  function ke(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Se(e, n) {
    var o = n.checked;
    return O({}, n, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: o ?? e._wrapperState.initialChecked });
  }
  function ze(e, n) {
    var o = n.defaultValue == null ? "" : n.defaultValue, s = n.checked != null ? n.checked : n.defaultChecked;
    o = se(n.value != null ? n.value : o), e._wrapperState = { initialChecked: s, initialValue: o, controlled: n.type === "checkbox" || n.type === "radio" ? n.checked != null : n.value != null };
  }
  function Fe(e, n) {
    n = n.checked, n != null && S(e, "checked", n, !1);
  }
  function vt(e, n) {
    Fe(e, n);
    var o = se(n.value), s = n.type;
    if (o != null) s === "number" ? (o === 0 && e.value === "" || e.value != o) && (e.value = "" + o) : e.value !== "" + o && (e.value = "" + o);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    n.hasOwnProperty("value") ? bt(e, n.type, o) : n.hasOwnProperty("defaultValue") && bt(e, n.type, se(n.defaultValue)), n.checked == null && n.defaultChecked != null && (e.defaultChecked = !!n.defaultChecked);
  }
  function Kt(e, n, o) {
    if (n.hasOwnProperty("value") || n.hasOwnProperty("defaultValue")) {
      var s = n.type;
      if (!(s !== "submit" && s !== "reset" || n.value !== void 0 && n.value !== null)) return;
      n = "" + e._wrapperState.initialValue, o || n === e.value || (e.value = n), e.defaultValue = n;
    }
    o = e.name, o !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, o !== "" && (e.name = o);
  }
  function bt(e, n, o) {
    (n !== "number" || ke(e.ownerDocument) !== e) && (o == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + o && (e.defaultValue = "" + o));
  }
  var Tt = Array.isArray;
  function St(e, n, o, s) {
    if (e = e.options, n) {
      n = {};
      for (var a = 0; a < o.length; a++) n["$" + o[a]] = !0;
      for (o = 0; o < e.length; o++) a = n.hasOwnProperty("$" + e[o].value), e[o].selected !== a && (e[o].selected = a), a && s && (e[o].defaultSelected = !0);
    } else {
      for (o = "" + se(o), n = null, a = 0; a < e.length; a++) {
        if (e[a].value === o) {
          e[a].selected = !0, s && (e[a].defaultSelected = !0);
          return;
        }
        n !== null || e[a].disabled || (n = e[a]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function ne(e, n) {
    if (n.dangerouslySetInnerHTML != null) throw Error(i(91));
    return O({}, n, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function pe(e, n) {
    var o = n.value;
    if (o == null) {
      if (o = n.children, n = n.defaultValue, o != null) {
        if (n != null) throw Error(i(92));
        if (Tt(o)) {
          if (1 < o.length) throw Error(i(93));
          o = o[0];
        }
        n = o;
      }
      n == null && (n = ""), o = n;
    }
    e._wrapperState = { initialValue: se(o) };
  }
  function Me(e, n) {
    var o = se(n.value), s = se(n.defaultValue);
    o != null && (o = "" + o, o !== e.value && (e.value = o), n.defaultValue == null && e.defaultValue !== o && (e.defaultValue = o)), s != null && (e.defaultValue = "" + s);
  }
  function Te(e) {
    var n = e.textContent;
    n === e._wrapperState.initialValue && n !== "" && n !== null && (e.value = n);
  }
  function $e(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Oe(e, n) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? $e(n) : e === "http://www.w3.org/2000/svg" && n === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var st, Lt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(n, o, s, a) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(n, o, s, a);
      });
    } : e;
  })(function(e, n) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = n;
    else {
      for (st = st || document.createElement("div"), st.innerHTML = "<svg>" + n.valueOf().toString() + "</svg>", n = st.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; n.firstChild; ) e.appendChild(n.firstChild);
    }
  });
  function nt(e, n) {
    if (n) {
      var o = e.firstChild;
      if (o && o === e.lastChild && o.nodeType === 3) {
        o.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var be = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, Je = ["Webkit", "ms", "Moz", "O"];
  Object.keys(be).forEach(function(e) {
    Je.forEach(function(n) {
      n = n + e.charAt(0).toUpperCase() + e.substring(1), be[n] = be[e];
    });
  });
  function un(e, n, o) {
    return n == null || typeof n == "boolean" || n === "" ? "" : o || typeof n != "number" || n === 0 || be.hasOwnProperty(e) && be[e] ? ("" + n).trim() : n + "px";
  }
  function It(e, n) {
    e = e.style;
    for (var o in n) if (n.hasOwnProperty(o)) {
      var s = o.indexOf("--") === 0, a = un(o, n[o], s);
      o === "float" && (o = "cssFloat"), s ? e.setProperty(o, a) : e[o] = a;
    }
  }
  var rt = O({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Qt(e, n) {
    if (n) {
      if (rt[e] && (n.children != null || n.dangerouslySetInnerHTML != null)) throw Error(i(137, e));
      if (n.dangerouslySetInnerHTML != null) {
        if (n.children != null) throw Error(i(60));
        if (typeof n.dangerouslySetInnerHTML != "object" || !("__html" in n.dangerouslySetInnerHTML)) throw Error(i(61));
      }
      if (n.style != null && typeof n.style != "object") throw Error(i(62));
    }
  }
  function ft(e, n) {
    if (e.indexOf("-") === -1) return typeof n.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Rn = null;
  function ir(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var An = null, Gt = null, lt = null;
  function zt(e) {
    if (e = Wo(e)) {
      if (typeof An != "function") throw Error(i(280));
      var n = e.stateNode;
      n && (n = rs(n), An(e.stateNode, e.type, n));
    }
  }
  function Ir(e) {
    Gt ? lt ? lt.push(e) : lt = [e] : Gt = e;
  }
  function So() {
    if (Gt) {
      var e = Gt, n = lt;
      if (lt = Gt = null, zt(e), n) for (e = 0; e < n.length; e++) zt(n[e]);
    }
  }
  function Ii(e, n) {
    return e(n);
  }
  function zi() {
  }
  var Eo = !1;
  function Ri(e, n, o) {
    if (Eo) return e(n, o);
    Eo = !0;
    try {
      return Ii(e, n, o);
    } finally {
      Eo = !1, (Gt !== null || lt !== null) && (zi(), So());
    }
  }
  function sr(e, n) {
    var o = e.stateNode;
    if (o === null) return null;
    var s = rs(o);
    if (s === null) return null;
    o = s[n];
    e: switch (n) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (s = !s.disabled) || (e = e.type, s = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !s;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (o && typeof o != "function") throw Error(i(231, n, typeof o));
    return o;
  }
  var _o = !1;
  if (p) try {
    var lr = {};
    Object.defineProperty(lr, "passive", { get: function() {
      _o = !0;
    } }), window.addEventListener("test", lr, lr), window.removeEventListener("test", lr, lr);
  } catch {
    _o = !1;
  }
  function Pl(e, n, o, s, a, d, w, T, I) {
    var Q = Array.prototype.slice.call(arguments, 3);
    try {
      n.apply(o, Q);
    } catch (ie) {
      this.onError(ie);
    }
  }
  var ur = !1, zr = null, Rr = !1, ko = null, Tl = { onError: function(e) {
    ur = !0, zr = e;
  } };
  function Ll(e, n, o, s, a, d, w, T, I) {
    ur = !1, zr = null, Pl.apply(Tl, arguments);
  }
  function Il(e, n, o, s, a, d, w, T, I) {
    if (Ll.apply(this, arguments), ur) {
      if (ur) {
        var Q = zr;
        ur = !1, zr = null;
      } else throw Error(i(198));
      Rr || (Rr = !0, ko = Q);
    }
  }
  function an(e) {
    var n = e, o = e;
    if (e.alternate) for (; n.return; ) n = n.return;
    else {
      e = n;
      do
        n = e, (n.flags & 4098) !== 0 && (o = n.return), e = n.return;
      while (e);
    }
    return n.tag === 3 ? o : null;
  }
  function No(e) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (n === null && (e = e.alternate, e !== null && (n = e.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function Co(e) {
    if (an(e) !== e) throw Error(i(188));
  }
  function zl(e) {
    var n = e.alternate;
    if (!n) {
      if (n = an(e), n === null) throw Error(i(188));
      return n !== e ? null : e;
    }
    for (var o = e, s = n; ; ) {
      var a = o.return;
      if (a === null) break;
      var d = a.alternate;
      if (d === null) {
        if (s = a.return, s !== null) {
          o = s;
          continue;
        }
        break;
      }
      if (a.child === d.child) {
        for (d = a.child; d; ) {
          if (d === o) return Co(a), e;
          if (d === s) return Co(a), n;
          d = d.sibling;
        }
        throw Error(i(188));
      }
      if (o.return !== s.return) o = a, s = d;
      else {
        for (var w = !1, T = a.child; T; ) {
          if (T === o) {
            w = !0, o = a, s = d;
            break;
          }
          if (T === s) {
            w = !0, s = a, o = d;
            break;
          }
          T = T.sibling;
        }
        if (!w) {
          for (T = d.child; T; ) {
            if (T === o) {
              w = !0, o = d, s = a;
              break;
            }
            if (T === s) {
              w = !0, s = d, o = a;
              break;
            }
            T = T.sibling;
          }
          if (!w) throw Error(i(189));
        }
      }
      if (o.alternate !== s) throw Error(i(190));
    }
    if (o.tag !== 3) throw Error(i(188));
    return o.stateNode.current === o ? e : n;
  }
  function Ai(e) {
    return e = zl(e), e !== null ? $i(e) : null;
  }
  function $i(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var n = $i(e);
      if (n !== null) return n;
      e = e.sibling;
    }
    return null;
  }
  var Di = r.unstable_scheduleCallback, Oi = r.unstable_cancelCallback, Rl = r.unstable_shouldYield, Fi = r.unstable_requestPaint, Ye = r.unstable_now, Al = r.unstable_getCurrentPriorityLevel, Mo = r.unstable_ImmediatePriority, ji = r.unstable_UserBlockingPriority, Ar = r.unstable_NormalPriority, $l = r.unstable_LowPriority, bi = r.unstable_IdlePriority, ar = null, Ht = null;
  function Dl(e) {
    if (Ht && typeof Ht.onCommitFiberRoot == "function") try {
      Ht.onCommitFiberRoot(ar, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Rt = Math.clz32 ? Math.clz32 : jl, Ol = Math.log, Fl = Math.LN2;
  function jl(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ol(e) / Fl | 0) | 0;
  }
  var $r = 64, Dr = 4194304;
  function cn(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Or(e, n) {
    var o = e.pendingLanes;
    if (o === 0) return 0;
    var s = 0, a = e.suspendedLanes, d = e.pingedLanes, w = o & 268435455;
    if (w !== 0) {
      var T = w & ~a;
      T !== 0 ? s = cn(T) : (d &= w, d !== 0 && (s = cn(d)));
    } else w = o & ~a, w !== 0 ? s = cn(w) : d !== 0 && (s = cn(d));
    if (s === 0) return 0;
    if (n !== 0 && n !== s && (n & a) === 0 && (a = s & -s, d = n & -n, a >= d || a === 16 && (d & 4194240) !== 0)) return n;
    if ((s & 4) !== 0 && (s |= o & 16), n = e.entangledLanes, n !== 0) for (e = e.entanglements, n &= s; 0 < n; ) o = 31 - Rt(n), a = 1 << o, s |= e[o], n &= ~a;
    return s;
  }
  function bl(e, n) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return n + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return n + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Hl(e, n) {
    for (var o = e.suspendedLanes, s = e.pingedLanes, a = e.expirationTimes, d = e.pendingLanes; 0 < d; ) {
      var w = 31 - Rt(d), T = 1 << w, I = a[w];
      I === -1 ? ((T & o) === 0 || (T & s) !== 0) && (a[w] = bl(T, n)) : I <= n && (e.expiredLanes |= T), d &= ~T;
    }
  }
  function cr(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Hi() {
    var e = $r;
    return $r <<= 1, ($r & 4194240) === 0 && ($r = 64), e;
  }
  function Po(e) {
    for (var n = [], o = 0; 31 > o; o++) n.push(e);
    return n;
  }
  function $n(e, n, o) {
    e.pendingLanes |= n, n !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, n = 31 - Rt(n), e[n] = o;
  }
  function Wm(e, n) {
    var o = e.pendingLanes & ~n;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= n, e.mutableReadLanes &= n, e.entangledLanes &= n, n = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < o; ) {
      var a = 31 - Rt(o), d = 1 << a;
      n[a] = 0, s[a] = -1, e[a] = -1, o &= ~d;
    }
  }
  function Bl(e, n) {
    var o = e.entangledLanes |= n;
    for (e = e.entanglements; o; ) {
      var s = 31 - Rt(o), a = 1 << s;
      a & n | e[s] & n && (e[s] |= n), o &= ~a;
    }
  }
  var De = 0;
  function gc(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var yc, Vl, vc, wc, xc, Ul = !1, Bi = [], Dn = null, On = null, Fn = null, To = /* @__PURE__ */ new Map(), Lo = /* @__PURE__ */ new Map(), jn = [], Ym = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Sc(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        Dn = null;
        break;
      case "dragenter":
      case "dragleave":
        On = null;
        break;
      case "mouseover":
      case "mouseout":
        Fn = null;
        break;
      case "pointerover":
      case "pointerout":
        To.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Lo.delete(n.pointerId);
    }
  }
  function Io(e, n, o, s, a, d) {
    return e === null || e.nativeEvent !== d ? (e = { blockedOn: n, domEventName: o, eventSystemFlags: s, nativeEvent: d, targetContainers: [a] }, n !== null && (n = Wo(n), n !== null && Vl(n)), e) : (e.eventSystemFlags |= s, n = e.targetContainers, a !== null && n.indexOf(a) === -1 && n.push(a), e);
  }
  function Xm(e, n, o, s, a) {
    switch (n) {
      case "focusin":
        return Dn = Io(Dn, e, n, o, s, a), !0;
      case "dragenter":
        return On = Io(On, e, n, o, s, a), !0;
      case "mouseover":
        return Fn = Io(Fn, e, n, o, s, a), !0;
      case "pointerover":
        var d = a.pointerId;
        return To.set(d, Io(To.get(d) || null, e, n, o, s, a)), !0;
      case "gotpointercapture":
        return d = a.pointerId, Lo.set(d, Io(Lo.get(d) || null, e, n, o, s, a)), !0;
    }
    return !1;
  }
  function Ec(e) {
    var n = fr(e.target);
    if (n !== null) {
      var o = an(n);
      if (o !== null) {
        if (n = o.tag, n === 13) {
          if (n = No(o), n !== null) {
            e.blockedOn = n, xc(e.priority, function() {
              vc(o);
            });
            return;
          }
        } else if (n === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Vi(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var o = Yl(e.domEventName, e.eventSystemFlags, n[0], e.nativeEvent);
      if (o === null) {
        o = e.nativeEvent;
        var s = new o.constructor(o.type, o);
        Rn = s, o.target.dispatchEvent(s), Rn = null;
      } else return n = Wo(o), n !== null && Vl(n), e.blockedOn = o, !1;
      n.shift();
    }
    return !0;
  }
  function _c(e, n, o) {
    Vi(e) && o.delete(n);
  }
  function Km() {
    Ul = !1, Dn !== null && Vi(Dn) && (Dn = null), On !== null && Vi(On) && (On = null), Fn !== null && Vi(Fn) && (Fn = null), To.forEach(_c), Lo.forEach(_c);
  }
  function zo(e, n) {
    e.blockedOn === n && (e.blockedOn = null, Ul || (Ul = !0, r.unstable_scheduleCallback(r.unstable_NormalPriority, Km)));
  }
  function Ro(e) {
    function n(a) {
      return zo(a, e);
    }
    if (0 < Bi.length) {
      zo(Bi[0], e);
      for (var o = 1; o < Bi.length; o++) {
        var s = Bi[o];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (Dn !== null && zo(Dn, e), On !== null && zo(On, e), Fn !== null && zo(Fn, e), To.forEach(n), Lo.forEach(n), o = 0; o < jn.length; o++) s = jn[o], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < jn.length && (o = jn[0], o.blockedOn === null); ) Ec(o), o.blockedOn === null && jn.shift();
  }
  var Fr = P.ReactCurrentBatchConfig, Ui = !0;
  function Qm(e, n, o, s) {
    var a = De, d = Fr.transition;
    Fr.transition = null;
    try {
      De = 1, Wl(e, n, o, s);
    } finally {
      De = a, Fr.transition = d;
    }
  }
  function Gm(e, n, o, s) {
    var a = De, d = Fr.transition;
    Fr.transition = null;
    try {
      De = 4, Wl(e, n, o, s);
    } finally {
      De = a, Fr.transition = d;
    }
  }
  function Wl(e, n, o, s) {
    if (Ui) {
      var a = Yl(e, n, o, s);
      if (a === null) au(e, n, s, Wi, o), Sc(e, s);
      else if (Xm(a, e, n, o, s)) s.stopPropagation();
      else if (Sc(e, s), n & 4 && -1 < Ym.indexOf(e)) {
        for (; a !== null; ) {
          var d = Wo(a);
          if (d !== null && yc(d), d = Yl(e, n, o, s), d === null && au(e, n, s, Wi, o), d === a) break;
          a = d;
        }
        a !== null && s.stopPropagation();
      } else au(e, n, s, null, o);
    }
  }
  var Wi = null;
  function Yl(e, n, o, s) {
    if (Wi = null, e = ir(s), e = fr(e), e !== null) if (n = an(e), n === null) e = null;
    else if (o = n.tag, o === 13) {
      if (e = No(n), e !== null) return e;
      e = null;
    } else if (o === 3) {
      if (n.stateNode.current.memoizedState.isDehydrated) return n.tag === 3 ? n.stateNode.containerInfo : null;
      e = null;
    } else n !== e && (e = null);
    return Wi = e, null;
  }
  function kc(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Al()) {
          case Mo:
            return 1;
          case ji:
            return 4;
          case Ar:
          case $l:
            return 16;
          case bi:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var bn = null, Xl = null, Yi = null;
  function Nc() {
    if (Yi) return Yi;
    var e, n = Xl, o = n.length, s, a = "value" in bn ? bn.value : bn.textContent, d = a.length;
    for (e = 0; e < o && n[e] === a[e]; e++) ;
    var w = o - e;
    for (s = 1; s <= w && n[o - s] === a[d - s]; s++) ;
    return Yi = a.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Xi(e) {
    var n = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && n === 13 && (e = 13)) : e = n, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ki() {
    return !0;
  }
  function Cc() {
    return !1;
  }
  function At(e) {
    function n(o, s, a, d, w) {
      this._reactName = o, this._targetInst = a, this.type = s, this.nativeEvent = d, this.target = w, this.currentTarget = null;
      for (var T in e) e.hasOwnProperty(T) && (o = e[T], this[T] = o ? o(d) : d[T]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? Ki : Cc, this.isPropagationStopped = Cc, this;
    }
    return O(n.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var o = this.nativeEvent;
      o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = Ki);
    }, stopPropagation: function() {
      var o = this.nativeEvent;
      o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = Ki);
    }, persist: function() {
    }, isPersistent: Ki }), n;
  }
  var jr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Kl = At(jr), Ao = O({}, jr, { view: 0, detail: 0 }), qm = At(Ao), Ql, Gl, $o, Qi = O({}, Ao, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Zl, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== $o && ($o && e.type === "mousemove" ? (Ql = e.screenX - $o.screenX, Gl = e.screenY - $o.screenY) : Gl = Ql = 0, $o = e), Ql);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Gl;
  } }), Mc = At(Qi), Zm = O({}, Qi, { dataTransfer: 0 }), Jm = At(Zm), eg = O({}, Ao, { relatedTarget: 0 }), ql = At(eg), tg = O({}, jr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), ng = At(tg), rg = O({}, jr, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), og = At(rg), ig = O({}, jr, { data: 0 }), Pc = At(ig), sg = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, lg = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, ug = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function ag(e) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(e) : (e = ug[e]) ? !!n[e] : !1;
  }
  function Zl() {
    return ag;
  }
  var cg = O({}, Ao, { key: function(e) {
    if (e.key) {
      var n = sg[e.key] || e.key;
      if (n !== "Unidentified") return n;
    }
    return e.type === "keypress" ? (e = Xi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? lg[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Zl, charCode: function(e) {
    return e.type === "keypress" ? Xi(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Xi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), fg = At(cg), dg = O({}, Qi, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Tc = At(dg), pg = O({}, Ao, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Zl }), hg = At(pg), mg = O({}, jr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), gg = At(mg), yg = O({}, Qi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), vg = At(yg), wg = [9, 13, 27, 32], Jl = p && "CompositionEvent" in window, Do = null;
  p && "documentMode" in document && (Do = document.documentMode);
  var xg = p && "TextEvent" in window && !Do, Lc = p && (!Jl || Do && 8 < Do && 11 >= Do), Ic = " ", zc = !1;
  function Rc(e, n) {
    switch (e) {
      case "keyup":
        return wg.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ac(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var br = !1;
  function Sg(e, n) {
    switch (e) {
      case "compositionend":
        return Ac(n);
      case "keypress":
        return n.which !== 32 ? null : (zc = !0, Ic);
      case "textInput":
        return e = n.data, e === Ic && zc ? null : e;
      default:
        return null;
    }
  }
  function Eg(e, n) {
    if (br) return e === "compositionend" || !Jl && Rc(e, n) ? (e = Nc(), Yi = Xl = bn = null, br = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
          if (n.char && 1 < n.char.length) return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return Lc && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var _g = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function $c(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!_g[e.type] : n === "textarea";
  }
  function Dc(e, n, o, s) {
    Ir(s), n = es(n, "onChange"), 0 < n.length && (o = new Kl("onChange", "change", null, o, s), e.push({ event: o, listeners: n }));
  }
  var Oo = null, Fo = null;
  function kg(e) {
    ef(e, 0);
  }
  function Gi(e) {
    var n = Wr(e);
    if (xe(n)) return e;
  }
  function Ng(e, n) {
    if (e === "change") return n;
  }
  var Oc = !1;
  if (p) {
    var eu;
    if (p) {
      var tu = "oninput" in document;
      if (!tu) {
        var Fc = document.createElement("div");
        Fc.setAttribute("oninput", "return;"), tu = typeof Fc.oninput == "function";
      }
      eu = tu;
    } else eu = !1;
    Oc = eu && (!document.documentMode || 9 < document.documentMode);
  }
  function jc() {
    Oo && (Oo.detachEvent("onpropertychange", bc), Fo = Oo = null);
  }
  function bc(e) {
    if (e.propertyName === "value" && Gi(Fo)) {
      var n = [];
      Dc(n, Fo, e, ir(e)), Ri(kg, n);
    }
  }
  function Cg(e, n, o) {
    e === "focusin" ? (jc(), Oo = n, Fo = o, Oo.attachEvent("onpropertychange", bc)) : e === "focusout" && jc();
  }
  function Mg(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Gi(Fo);
  }
  function Pg(e, n) {
    if (e === "click") return Gi(n);
  }
  function Tg(e, n) {
    if (e === "input" || e === "change") return Gi(n);
  }
  function Lg(e, n) {
    return e === n && (e !== 0 || 1 / e === 1 / n) || e !== e && n !== n;
  }
  var qt = typeof Object.is == "function" ? Object.is : Lg;
  function jo(e, n) {
    if (qt(e, n)) return !0;
    if (typeof e != "object" || e === null || typeof n != "object" || n === null) return !1;
    var o = Object.keys(e), s = Object.keys(n);
    if (o.length !== s.length) return !1;
    for (s = 0; s < o.length; s++) {
      var a = o[s];
      if (!h.call(n, a) || !qt(e[a], n[a])) return !1;
    }
    return !0;
  }
  function Hc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Bc(e, n) {
    var o = Hc(e);
    e = 0;
    for (var s; o; ) {
      if (o.nodeType === 3) {
        if (s = e + o.textContent.length, e <= n && s >= n) return { node: o, offset: n - e };
        e = s;
      }
      e: {
        for (; o; ) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break e;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = Hc(o);
    }
  }
  function Vc(e, n) {
    return e && n ? e === n ? !0 : e && e.nodeType === 3 ? !1 : n && n.nodeType === 3 ? Vc(e, n.parentNode) : "contains" in e ? e.contains(n) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function Uc() {
    for (var e = window, n = ke(); n instanceof e.HTMLIFrameElement; ) {
      try {
        var o = typeof n.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) e = n.contentWindow;
      else break;
      n = ke(e.document);
    }
    return n;
  }
  function nu(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n && (n === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || n === "textarea" || e.contentEditable === "true");
  }
  function Ig(e) {
    var n = Uc(), o = e.focusedElem, s = e.selectionRange;
    if (n !== o && o && o.ownerDocument && Vc(o.ownerDocument.documentElement, o)) {
      if (s !== null && nu(o)) {
        if (n = s.start, e = s.end, e === void 0 && (e = n), "selectionStart" in o) o.selectionStart = n, o.selectionEnd = Math.min(e, o.value.length);
        else if (e = (n = o.ownerDocument || document) && n.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var a = o.textContent.length, d = Math.min(s.start, a);
          s = s.end === void 0 ? d : Math.min(s.end, a), !e.extend && d > s && (a = s, s = d, d = a), a = Bc(o, d);
          var w = Bc(
            o,
            s
          );
          a && w && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== w.node || e.focusOffset !== w.offset) && (n = n.createRange(), n.setStart(a.node, a.offset), e.removeAllRanges(), d > s ? (e.addRange(n), e.extend(w.node, w.offset)) : (n.setEnd(w.node, w.offset), e.addRange(n)));
        }
      }
      for (n = [], e = o; e = e.parentNode; ) e.nodeType === 1 && n.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof o.focus == "function" && o.focus(), o = 0; o < n.length; o++) e = n[o], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var zg = p && "documentMode" in document && 11 >= document.documentMode, Hr = null, ru = null, bo = null, ou = !1;
  function Wc(e, n, o) {
    var s = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    ou || Hr == null || Hr !== ke(s) || (s = Hr, "selectionStart" in s && nu(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), bo && jo(bo, s) || (bo = s, s = es(ru, "onSelect"), 0 < s.length && (n = new Kl("onSelect", "select", null, n, o), e.push({ event: n, listeners: s }), n.target = Hr)));
  }
  function qi(e, n) {
    var o = {};
    return o[e.toLowerCase()] = n.toLowerCase(), o["Webkit" + e] = "webkit" + n, o["Moz" + e] = "moz" + n, o;
  }
  var Br = { animationend: qi("Animation", "AnimationEnd"), animationiteration: qi("Animation", "AnimationIteration"), animationstart: qi("Animation", "AnimationStart"), transitionend: qi("Transition", "TransitionEnd") }, iu = {}, Yc = {};
  p && (Yc = document.createElement("div").style, "AnimationEvent" in window || (delete Br.animationend.animation, delete Br.animationiteration.animation, delete Br.animationstart.animation), "TransitionEvent" in window || delete Br.transitionend.transition);
  function Zi(e) {
    if (iu[e]) return iu[e];
    if (!Br[e]) return e;
    var n = Br[e], o;
    for (o in n) if (n.hasOwnProperty(o) && o in Yc) return iu[e] = n[o];
    return e;
  }
  var Xc = Zi("animationend"), Kc = Zi("animationiteration"), Qc = Zi("animationstart"), Gc = Zi("transitionend"), qc = /* @__PURE__ */ new Map(), Zc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Hn(e, n) {
    qc.set(e, n), c(n, [e]);
  }
  for (var su = 0; su < Zc.length; su++) {
    var lu = Zc[su], Rg = lu.toLowerCase(), Ag = lu[0].toUpperCase() + lu.slice(1);
    Hn(Rg, "on" + Ag);
  }
  Hn(Xc, "onAnimationEnd"), Hn(Kc, "onAnimationIteration"), Hn(Qc, "onAnimationStart"), Hn("dblclick", "onDoubleClick"), Hn("focusin", "onFocus"), Hn("focusout", "onBlur"), Hn(Gc, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), c("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), c("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), c("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), c("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), c("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), c("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Ho = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), $g = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ho));
  function Jc(e, n, o) {
    var s = e.type || "unknown-event";
    e.currentTarget = o, Il(s, n, void 0, e), e.currentTarget = null;
  }
  function ef(e, n) {
    n = (n & 4) !== 0;
    for (var o = 0; o < e.length; o++) {
      var s = e[o], a = s.event;
      s = s.listeners;
      e: {
        var d = void 0;
        if (n) for (var w = s.length - 1; 0 <= w; w--) {
          var T = s[w], I = T.instance, Q = T.currentTarget;
          if (T = T.listener, I !== d && a.isPropagationStopped()) break e;
          Jc(a, T, Q), d = I;
        }
        else for (w = 0; w < s.length; w++) {
          if (T = s[w], I = T.instance, Q = T.currentTarget, T = T.listener, I !== d && a.isPropagationStopped()) break e;
          Jc(a, T, Q), d = I;
        }
      }
    }
    if (Rr) throw e = ko, Rr = !1, ko = null, e;
  }
  function He(e, n) {
    var o = n[mu];
    o === void 0 && (o = n[mu] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    o.has(s) || (tf(n, e, 2, !1), o.add(s));
  }
  function uu(e, n, o) {
    var s = 0;
    n && (s |= 4), tf(o, e, s, n);
  }
  var Ji = "_reactListening" + Math.random().toString(36).slice(2);
  function Bo(e) {
    if (!e[Ji]) {
      e[Ji] = !0, l.forEach(function(o) {
        o !== "selectionchange" && ($g.has(o) || uu(o, !1, e), uu(o, !0, e));
      });
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[Ji] || (n[Ji] = !0, uu("selectionchange", !1, n));
    }
  }
  function tf(e, n, o, s) {
    switch (kc(n)) {
      case 1:
        var a = Qm;
        break;
      case 4:
        a = Gm;
        break;
      default:
        a = Wl;
    }
    o = a.bind(null, n, o, e), a = void 0, !_o || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (a = !0), s ? a !== void 0 ? e.addEventListener(n, o, { capture: !0, passive: a }) : e.addEventListener(n, o, !0) : a !== void 0 ? e.addEventListener(n, o, { passive: a }) : e.addEventListener(n, o, !1);
  }
  function au(e, n, o, s, a) {
    var d = s;
    if ((n & 1) === 0 && (n & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var w = s.tag;
      if (w === 3 || w === 4) {
        var T = s.stateNode.containerInfo;
        if (T === a || T.nodeType === 8 && T.parentNode === a) break;
        if (w === 4) for (w = s.return; w !== null; ) {
          var I = w.tag;
          if ((I === 3 || I === 4) && (I = w.stateNode.containerInfo, I === a || I.nodeType === 8 && I.parentNode === a)) return;
          w = w.return;
        }
        for (; T !== null; ) {
          if (w = fr(T), w === null) return;
          if (I = w.tag, I === 5 || I === 6) {
            s = d = w;
            continue e;
          }
          T = T.parentNode;
        }
      }
      s = s.return;
    }
    Ri(function() {
      var Q = d, ie = ir(o), le = [];
      e: {
        var re = qc.get(e);
        if (re !== void 0) {
          var he = Kl, ge = e;
          switch (e) {
            case "keypress":
              if (Xi(o) === 0) break e;
            case "keydown":
            case "keyup":
              he = fg;
              break;
            case "focusin":
              ge = "focus", he = ql;
              break;
            case "focusout":
              ge = "blur", he = ql;
              break;
            case "beforeblur":
            case "afterblur":
              he = ql;
              break;
            case "click":
              if (o.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              he = Mc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              he = Jm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              he = hg;
              break;
            case Xc:
            case Kc:
            case Qc:
              he = ng;
              break;
            case Gc:
              he = gg;
              break;
            case "scroll":
              he = qm;
              break;
            case "wheel":
              he = vg;
              break;
            case "copy":
            case "cut":
            case "paste":
              he = og;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              he = Tc;
          }
          var ye = (n & 4) !== 0, qe = !ye && e === "scroll", U = ye ? re !== null ? re + "Capture" : null : re;
          ye = [];
          for (var $ = Q, Y; $ !== null; ) {
            Y = $;
            var ae = Y.stateNode;
            if (Y.tag === 5 && ae !== null && (Y = ae, U !== null && (ae = sr($, U), ae != null && ye.push(Vo($, ae, Y)))), qe) break;
            $ = $.return;
          }
          0 < ye.length && (re = new he(re, ge, null, o, ie), le.push({ event: re, listeners: ye }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (re = e === "mouseover" || e === "pointerover", he = e === "mouseout" || e === "pointerout", re && o !== Rn && (ge = o.relatedTarget || o.fromElement) && (fr(ge) || ge[xn])) break e;
          if ((he || re) && (re = ie.window === ie ? ie : (re = ie.ownerDocument) ? re.defaultView || re.parentWindow : window, he ? (ge = o.relatedTarget || o.toElement, he = Q, ge = ge ? fr(ge) : null, ge !== null && (qe = an(ge), ge !== qe || ge.tag !== 5 && ge.tag !== 6) && (ge = null)) : (he = null, ge = Q), he !== ge)) {
            if (ye = Mc, ae = "onMouseLeave", U = "onMouseEnter", $ = "mouse", (e === "pointerout" || e === "pointerover") && (ye = Tc, ae = "onPointerLeave", U = "onPointerEnter", $ = "pointer"), qe = he == null ? re : Wr(he), Y = ge == null ? re : Wr(ge), re = new ye(ae, $ + "leave", he, o, ie), re.target = qe, re.relatedTarget = Y, ae = null, fr(ie) === Q && (ye = new ye(U, $ + "enter", ge, o, ie), ye.target = Y, ye.relatedTarget = qe, ae = ye), qe = ae, he && ge) t: {
              for (ye = he, U = ge, $ = 0, Y = ye; Y; Y = Vr(Y)) $++;
              for (Y = 0, ae = U; ae; ae = Vr(ae)) Y++;
              for (; 0 < $ - Y; ) ye = Vr(ye), $--;
              for (; 0 < Y - $; ) U = Vr(U), Y--;
              for (; $--; ) {
                if (ye === U || U !== null && ye === U.alternate) break t;
                ye = Vr(ye), U = Vr(U);
              }
              ye = null;
            }
            else ye = null;
            he !== null && nf(le, re, he, ye, !1), ge !== null && qe !== null && nf(le, qe, ge, ye, !0);
          }
        }
        e: {
          if (re = Q ? Wr(Q) : window, he = re.nodeName && re.nodeName.toLowerCase(), he === "select" || he === "input" && re.type === "file") var ve = Ng;
          else if ($c(re)) if (Oc) ve = Tg;
          else {
            ve = Mg;
            var Ee = Cg;
          }
          else (he = re.nodeName) && he.toLowerCase() === "input" && (re.type === "checkbox" || re.type === "radio") && (ve = Pg);
          if (ve && (ve = ve(e, Q))) {
            Dc(le, ve, o, ie);
            break e;
          }
          Ee && Ee(e, re, Q), e === "focusout" && (Ee = re._wrapperState) && Ee.controlled && re.type === "number" && bt(re, "number", re.value);
        }
        switch (Ee = Q ? Wr(Q) : window, e) {
          case "focusin":
            ($c(Ee) || Ee.contentEditable === "true") && (Hr = Ee, ru = Q, bo = null);
            break;
          case "focusout":
            bo = ru = Hr = null;
            break;
          case "mousedown":
            ou = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ou = !1, Wc(le, o, ie);
            break;
          case "selectionchange":
            if (zg) break;
          case "keydown":
          case "keyup":
            Wc(le, o, ie);
        }
        var _e;
        if (Jl) e: {
          switch (e) {
            case "compositionstart":
              var Ce = "onCompositionStart";
              break e;
            case "compositionend":
              Ce = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Ce = "onCompositionUpdate";
              break e;
          }
          Ce = void 0;
        }
        else br ? Rc(e, o) && (Ce = "onCompositionEnd") : e === "keydown" && o.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (Lc && o.locale !== "ko" && (br || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && br && (_e = Nc()) : (bn = ie, Xl = "value" in bn ? bn.value : bn.textContent, br = !0)), Ee = es(Q, Ce), 0 < Ee.length && (Ce = new Pc(Ce, e, null, o, ie), le.push({ event: Ce, listeners: Ee }), _e ? Ce.data = _e : (_e = Ac(o), _e !== null && (Ce.data = _e)))), (_e = xg ? Sg(e, o) : Eg(e, o)) && (Q = es(Q, "onBeforeInput"), 0 < Q.length && (ie = new Pc("onBeforeInput", "beforeinput", null, o, ie), le.push({ event: ie, listeners: Q }), ie.data = _e));
      }
      ef(le, n);
    });
  }
  function Vo(e, n, o) {
    return { instance: e, listener: n, currentTarget: o };
  }
  function es(e, n) {
    for (var o = n + "Capture", s = []; e !== null; ) {
      var a = e, d = a.stateNode;
      a.tag === 5 && d !== null && (a = d, d = sr(e, o), d != null && s.unshift(Vo(e, d, a)), d = sr(e, n), d != null && s.push(Vo(e, d, a))), e = e.return;
    }
    return s;
  }
  function Vr(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function nf(e, n, o, s, a) {
    for (var d = n._reactName, w = []; o !== null && o !== s; ) {
      var T = o, I = T.alternate, Q = T.stateNode;
      if (I !== null && I === s) break;
      T.tag === 5 && Q !== null && (T = Q, a ? (I = sr(o, d), I != null && w.unshift(Vo(o, I, T))) : a || (I = sr(o, d), I != null && w.push(Vo(o, I, T)))), o = o.return;
    }
    w.length !== 0 && e.push({ event: n, listeners: w });
  }
  var Dg = /\r\n?/g, Og = /\u0000|\uFFFD/g;
  function rf(e) {
    return (typeof e == "string" ? e : "" + e).replace(Dg, `
`).replace(Og, "");
  }
  function ts(e, n, o) {
    if (n = rf(n), rf(e) !== n && o) throw Error(i(425));
  }
  function ns() {
  }
  var cu = null, fu = null;
  function du(e, n) {
    return e === "textarea" || e === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var pu = typeof setTimeout == "function" ? setTimeout : void 0, Fg = typeof clearTimeout == "function" ? clearTimeout : void 0, of = typeof Promise == "function" ? Promise : void 0, jg = typeof queueMicrotask == "function" ? queueMicrotask : typeof of < "u" ? function(e) {
    return of.resolve(null).then(e).catch(bg);
  } : pu;
  function bg(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function hu(e, n) {
    var o = n, s = 0;
    do {
      var a = o.nextSibling;
      if (e.removeChild(o), a && a.nodeType === 8) if (o = a.data, o === "/$") {
        if (s === 0) {
          e.removeChild(a), Ro(n);
          return;
        }
        s--;
      } else o !== "$" && o !== "$?" && o !== "$!" || s++;
      o = a;
    } while (o);
    Ro(n);
  }
  function Bn(e) {
    for (; e != null; e = e.nextSibling) {
      var n = e.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (n = e.data, n === "$" || n === "$!" || n === "$?") break;
        if (n === "/$") return null;
      }
    }
    return e;
  }
  function sf(e) {
    e = e.previousSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var o = e.data;
        if (o === "$" || o === "$!" || o === "$?") {
          if (n === 0) return e;
          n--;
        } else o === "/$" && n++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Ur = Math.random().toString(36).slice(2), fn = "__reactFiber$" + Ur, Uo = "__reactProps$" + Ur, xn = "__reactContainer$" + Ur, mu = "__reactEvents$" + Ur, Hg = "__reactListeners$" + Ur, Bg = "__reactHandles$" + Ur;
  function fr(e) {
    var n = e[fn];
    if (n) return n;
    for (var o = e.parentNode; o; ) {
      if (n = o[xn] || o[fn]) {
        if (o = n.alternate, n.child !== null || o !== null && o.child !== null) for (e = sf(e); e !== null; ) {
          if (o = e[fn]) return o;
          e = sf(e);
        }
        return n;
      }
      e = o, o = e.parentNode;
    }
    return null;
  }
  function Wo(e) {
    return e = e[fn] || e[xn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Wr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(i(33));
  }
  function rs(e) {
    return e[Uo] || null;
  }
  var gu = [], Yr = -1;
  function Vn(e) {
    return { current: e };
  }
  function Be(e) {
    0 > Yr || (e.current = gu[Yr], gu[Yr] = null, Yr--);
  }
  function je(e, n) {
    Yr++, gu[Yr] = e.current, e.current = n;
  }
  var Un = {}, ht = Vn(Un), Et = Vn(!1), dr = Un;
  function Xr(e, n) {
    var o = e.type.contextTypes;
    if (!o) return Un;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === n) return s.__reactInternalMemoizedMaskedChildContext;
    var a = {}, d;
    for (d in o) a[d] = n[d];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = n, e.__reactInternalMemoizedMaskedChildContext = a), a;
  }
  function _t(e) {
    return e = e.childContextTypes, e != null;
  }
  function os() {
    Be(Et), Be(ht);
  }
  function lf(e, n, o) {
    if (ht.current !== Un) throw Error(i(168));
    je(ht, n), je(Et, o);
  }
  function uf(e, n, o) {
    var s = e.stateNode;
    if (n = n.childContextTypes, typeof s.getChildContext != "function") return o;
    s = s.getChildContext();
    for (var a in s) if (!(a in n)) throw Error(i(108, fe(e) || "Unknown", a));
    return O({}, o, s);
  }
  function is(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Un, dr = ht.current, je(ht, e), je(Et, Et.current), !0;
  }
  function af(e, n, o) {
    var s = e.stateNode;
    if (!s) throw Error(i(169));
    o ? (e = uf(e, n, dr), s.__reactInternalMemoizedMergedChildContext = e, Be(Et), Be(ht), je(ht, e)) : Be(Et), je(Et, o);
  }
  var Sn = null, ss = !1, yu = !1;
  function cf(e) {
    Sn === null ? Sn = [e] : Sn.push(e);
  }
  function Vg(e) {
    ss = !0, cf(e);
  }
  function Wn() {
    if (!yu && Sn !== null) {
      yu = !0;
      var e = 0, n = De;
      try {
        var o = Sn;
        for (De = 1; e < o.length; e++) {
          var s = o[e];
          do
            s = s(!0);
          while (s !== null);
        }
        Sn = null, ss = !1;
      } catch (a) {
        throw Sn !== null && (Sn = Sn.slice(e + 1)), Di(Mo, Wn), a;
      } finally {
        De = n, yu = !1;
      }
    }
    return null;
  }
  var Kr = [], Qr = 0, ls = null, us = 0, Bt = [], Vt = 0, pr = null, En = 1, _n = "";
  function hr(e, n) {
    Kr[Qr++] = us, Kr[Qr++] = ls, ls = e, us = n;
  }
  function ff(e, n, o) {
    Bt[Vt++] = En, Bt[Vt++] = _n, Bt[Vt++] = pr, pr = e;
    var s = En;
    e = _n;
    var a = 32 - Rt(s) - 1;
    s &= ~(1 << a), o += 1;
    var d = 32 - Rt(n) + a;
    if (30 < d) {
      var w = a - a % 5;
      d = (s & (1 << w) - 1).toString(32), s >>= w, a -= w, En = 1 << 32 - Rt(n) + a | o << a | s, _n = d + e;
    } else En = 1 << d | o << a | s, _n = e;
  }
  function vu(e) {
    e.return !== null && (hr(e, 1), ff(e, 1, 0));
  }
  function wu(e) {
    for (; e === ls; ) ls = Kr[--Qr], Kr[Qr] = null, us = Kr[--Qr], Kr[Qr] = null;
    for (; e === pr; ) pr = Bt[--Vt], Bt[Vt] = null, _n = Bt[--Vt], Bt[Vt] = null, En = Bt[--Vt], Bt[Vt] = null;
  }
  var $t = null, Dt = null, Ve = !1, Zt = null;
  function df(e, n) {
    var o = Xt(5, null, null, 0);
    o.elementType = "DELETED", o.stateNode = n, o.return = e, n = e.deletions, n === null ? (e.deletions = [o], e.flags |= 16) : n.push(o);
  }
  function pf(e, n) {
    switch (e.tag) {
      case 5:
        var o = e.type;
        return n = n.nodeType !== 1 || o.toLowerCase() !== n.nodeName.toLowerCase() ? null : n, n !== null ? (e.stateNode = n, $t = e, Dt = Bn(n.firstChild), !0) : !1;
      case 6:
        return n = e.pendingProps === "" || n.nodeType !== 3 ? null : n, n !== null ? (e.stateNode = n, $t = e, Dt = null, !0) : !1;
      case 13:
        return n = n.nodeType !== 8 ? null : n, n !== null ? (o = pr !== null ? { id: En, overflow: _n } : null, e.memoizedState = { dehydrated: n, treeContext: o, retryLane: 1073741824 }, o = Xt(18, null, null, 0), o.stateNode = n, o.return = e, e.child = o, $t = e, Dt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function xu(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Su(e) {
    if (Ve) {
      var n = Dt;
      if (n) {
        var o = n;
        if (!pf(e, n)) {
          if (xu(e)) throw Error(i(418));
          n = Bn(o.nextSibling);
          var s = $t;
          n && pf(e, n) ? df(s, o) : (e.flags = e.flags & -4097 | 2, Ve = !1, $t = e);
        }
      } else {
        if (xu(e)) throw Error(i(418));
        e.flags = e.flags & -4097 | 2, Ve = !1, $t = e;
      }
    }
  }
  function hf(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    $t = e;
  }
  function as(e) {
    if (e !== $t) return !1;
    if (!Ve) return hf(e), Ve = !0, !1;
    var n;
    if ((n = e.tag !== 3) && !(n = e.tag !== 5) && (n = e.type, n = n !== "head" && n !== "body" && !du(e.type, e.memoizedProps)), n && (n = Dt)) {
      if (xu(e)) throw mf(), Error(i(418));
      for (; n; ) df(e, n), n = Bn(n.nextSibling);
    }
    if (hf(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(i(317));
      e: {
        for (e = e.nextSibling, n = 0; e; ) {
          if (e.nodeType === 8) {
            var o = e.data;
            if (o === "/$") {
              if (n === 0) {
                Dt = Bn(e.nextSibling);
                break e;
              }
              n--;
            } else o !== "$" && o !== "$!" && o !== "$?" || n++;
          }
          e = e.nextSibling;
        }
        Dt = null;
      }
    } else Dt = $t ? Bn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function mf() {
    for (var e = Dt; e; ) e = Bn(e.nextSibling);
  }
  function Gr() {
    Dt = $t = null, Ve = !1;
  }
  function Eu(e) {
    Zt === null ? Zt = [e] : Zt.push(e);
  }
  var Ug = P.ReactCurrentBatchConfig;
  function Yo(e, n, o) {
    if (e = o.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (o._owner) {
        if (o = o._owner, o) {
          if (o.tag !== 1) throw Error(i(309));
          var s = o.stateNode;
        }
        if (!s) throw Error(i(147, e));
        var a = s, d = "" + e;
        return n !== null && n.ref !== null && typeof n.ref == "function" && n.ref._stringRef === d ? n.ref : (n = function(w) {
          var T = a.refs;
          w === null ? delete T[d] : T[d] = w;
        }, n._stringRef = d, n);
      }
      if (typeof e != "string") throw Error(i(284));
      if (!o._owner) throw Error(i(290, e));
    }
    return e;
  }
  function cs(e, n) {
    throw e = Object.prototype.toString.call(n), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e));
  }
  function gf(e) {
    var n = e._init;
    return n(e._payload);
  }
  function yf(e) {
    function n(U, $) {
      if (e) {
        var Y = U.deletions;
        Y === null ? (U.deletions = [$], U.flags |= 16) : Y.push($);
      }
    }
    function o(U, $) {
      if (!e) return null;
      for (; $ !== null; ) n(U, $), $ = $.sibling;
      return null;
    }
    function s(U, $) {
      for (U = /* @__PURE__ */ new Map(); $ !== null; ) $.key !== null ? U.set($.key, $) : U.set($.index, $), $ = $.sibling;
      return U;
    }
    function a(U, $) {
      return U = Jn(U, $), U.index = 0, U.sibling = null, U;
    }
    function d(U, $, Y) {
      return U.index = Y, e ? (Y = U.alternate, Y !== null ? (Y = Y.index, Y < $ ? (U.flags |= 2, $) : Y) : (U.flags |= 2, $)) : (U.flags |= 1048576, $);
    }
    function w(U) {
      return e && U.alternate === null && (U.flags |= 2), U;
    }
    function T(U, $, Y, ae) {
      return $ === null || $.tag !== 6 ? ($ = pa(Y, U.mode, ae), $.return = U, $) : ($ = a($, Y), $.return = U, $);
    }
    function I(U, $, Y, ae) {
      var ve = Y.type;
      return ve === B ? ie(U, $, Y.props.children, ae, Y.key) : $ !== null && ($.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === D && gf(ve) === $.type) ? (ae = a($, Y.props), ae.ref = Yo(U, $, Y), ae.return = U, ae) : (ae = As(Y.type, Y.key, Y.props, null, U.mode, ae), ae.ref = Yo(U, $, Y), ae.return = U, ae);
    }
    function Q(U, $, Y, ae) {
      return $ === null || $.tag !== 4 || $.stateNode.containerInfo !== Y.containerInfo || $.stateNode.implementation !== Y.implementation ? ($ = ha(Y, U.mode, ae), $.return = U, $) : ($ = a($, Y.children || []), $.return = U, $);
    }
    function ie(U, $, Y, ae, ve) {
      return $ === null || $.tag !== 7 ? ($ = Er(Y, U.mode, ae, ve), $.return = U, $) : ($ = a($, Y), $.return = U, $);
    }
    function le(U, $, Y) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return $ = pa("" + $, U.mode, Y), $.return = U, $;
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case A:
            return Y = As($.type, $.key, $.props, null, U.mode, Y), Y.ref = Yo(U, null, $), Y.return = U, Y;
          case b:
            return $ = ha($, U.mode, Y), $.return = U, $;
          case D:
            var ae = $._init;
            return le(U, ae($._payload), Y);
        }
        if (Tt($) || L($)) return $ = Er($, U.mode, Y, null), $.return = U, $;
        cs(U, $);
      }
      return null;
    }
    function re(U, $, Y, ae) {
      var ve = $ !== null ? $.key : null;
      if (typeof Y == "string" && Y !== "" || typeof Y == "number") return ve !== null ? null : T(U, $, "" + Y, ae);
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case A:
            return Y.key === ve ? I(U, $, Y, ae) : null;
          case b:
            return Y.key === ve ? Q(U, $, Y, ae) : null;
          case D:
            return ve = Y._init, re(
              U,
              $,
              ve(Y._payload),
              ae
            );
        }
        if (Tt(Y) || L(Y)) return ve !== null ? null : ie(U, $, Y, ae, null);
        cs(U, Y);
      }
      return null;
    }
    function he(U, $, Y, ae, ve) {
      if (typeof ae == "string" && ae !== "" || typeof ae == "number") return U = U.get(Y) || null, T($, U, "" + ae, ve);
      if (typeof ae == "object" && ae !== null) {
        switch (ae.$$typeof) {
          case A:
            return U = U.get(ae.key === null ? Y : ae.key) || null, I($, U, ae, ve);
          case b:
            return U = U.get(ae.key === null ? Y : ae.key) || null, Q($, U, ae, ve);
          case D:
            var Ee = ae._init;
            return he(U, $, Y, Ee(ae._payload), ve);
        }
        if (Tt(ae) || L(ae)) return U = U.get(Y) || null, ie($, U, ae, ve, null);
        cs($, ae);
      }
      return null;
    }
    function ge(U, $, Y, ae) {
      for (var ve = null, Ee = null, _e = $, Ce = $ = 0, ct = null; _e !== null && Ce < Y.length; Ce++) {
        _e.index > Ce ? (ct = _e, _e = null) : ct = _e.sibling;
        var Ae = re(U, _e, Y[Ce], ae);
        if (Ae === null) {
          _e === null && (_e = ct);
          break;
        }
        e && _e && Ae.alternate === null && n(U, _e), $ = d(Ae, $, Ce), Ee === null ? ve = Ae : Ee.sibling = Ae, Ee = Ae, _e = ct;
      }
      if (Ce === Y.length) return o(U, _e), Ve && hr(U, Ce), ve;
      if (_e === null) {
        for (; Ce < Y.length; Ce++) _e = le(U, Y[Ce], ae), _e !== null && ($ = d(_e, $, Ce), Ee === null ? ve = _e : Ee.sibling = _e, Ee = _e);
        return Ve && hr(U, Ce), ve;
      }
      for (_e = s(U, _e); Ce < Y.length; Ce++) ct = he(_e, U, Ce, Y[Ce], ae), ct !== null && (e && ct.alternate !== null && _e.delete(ct.key === null ? Ce : ct.key), $ = d(ct, $, Ce), Ee === null ? ve = ct : Ee.sibling = ct, Ee = ct);
      return e && _e.forEach(function(er) {
        return n(U, er);
      }), Ve && hr(U, Ce), ve;
    }
    function ye(U, $, Y, ae) {
      var ve = L(Y);
      if (typeof ve != "function") throw Error(i(150));
      if (Y = ve.call(Y), Y == null) throw Error(i(151));
      for (var Ee = ve = null, _e = $, Ce = $ = 0, ct = null, Ae = Y.next(); _e !== null && !Ae.done; Ce++, Ae = Y.next()) {
        _e.index > Ce ? (ct = _e, _e = null) : ct = _e.sibling;
        var er = re(U, _e, Ae.value, ae);
        if (er === null) {
          _e === null && (_e = ct);
          break;
        }
        e && _e && er.alternate === null && n(U, _e), $ = d(er, $, Ce), Ee === null ? ve = er : Ee.sibling = er, Ee = er, _e = ct;
      }
      if (Ae.done) return o(
        U,
        _e
      ), Ve && hr(U, Ce), ve;
      if (_e === null) {
        for (; !Ae.done; Ce++, Ae = Y.next()) Ae = le(U, Ae.value, ae), Ae !== null && ($ = d(Ae, $, Ce), Ee === null ? ve = Ae : Ee.sibling = Ae, Ee = Ae);
        return Ve && hr(U, Ce), ve;
      }
      for (_e = s(U, _e); !Ae.done; Ce++, Ae = Y.next()) Ae = he(_e, U, Ce, Ae.value, ae), Ae !== null && (e && Ae.alternate !== null && _e.delete(Ae.key === null ? Ce : Ae.key), $ = d(Ae, $, Ce), Ee === null ? ve = Ae : Ee.sibling = Ae, Ee = Ae);
      return e && _e.forEach(function(_0) {
        return n(U, _0);
      }), Ve && hr(U, Ce), ve;
    }
    function qe(U, $, Y, ae) {
      if (typeof Y == "object" && Y !== null && Y.type === B && Y.key === null && (Y = Y.props.children), typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case A:
            e: {
              for (var ve = Y.key, Ee = $; Ee !== null; ) {
                if (Ee.key === ve) {
                  if (ve = Y.type, ve === B) {
                    if (Ee.tag === 7) {
                      o(U, Ee.sibling), $ = a(Ee, Y.props.children), $.return = U, U = $;
                      break e;
                    }
                  } else if (Ee.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === D && gf(ve) === Ee.type) {
                    o(U, Ee.sibling), $ = a(Ee, Y.props), $.ref = Yo(U, Ee, Y), $.return = U, U = $;
                    break e;
                  }
                  o(U, Ee);
                  break;
                } else n(U, Ee);
                Ee = Ee.sibling;
              }
              Y.type === B ? ($ = Er(Y.props.children, U.mode, ae, Y.key), $.return = U, U = $) : (ae = As(Y.type, Y.key, Y.props, null, U.mode, ae), ae.ref = Yo(U, $, Y), ae.return = U, U = ae);
            }
            return w(U);
          case b:
            e: {
              for (Ee = Y.key; $ !== null; ) {
                if ($.key === Ee) if ($.tag === 4 && $.stateNode.containerInfo === Y.containerInfo && $.stateNode.implementation === Y.implementation) {
                  o(U, $.sibling), $ = a($, Y.children || []), $.return = U, U = $;
                  break e;
                } else {
                  o(U, $);
                  break;
                }
                else n(U, $);
                $ = $.sibling;
              }
              $ = ha(Y, U.mode, ae), $.return = U, U = $;
            }
            return w(U);
          case D:
            return Ee = Y._init, qe(U, $, Ee(Y._payload), ae);
        }
        if (Tt(Y)) return ge(U, $, Y, ae);
        if (L(Y)) return ye(U, $, Y, ae);
        cs(U, Y);
      }
      return typeof Y == "string" && Y !== "" || typeof Y == "number" ? (Y = "" + Y, $ !== null && $.tag === 6 ? (o(U, $.sibling), $ = a($, Y), $.return = U, U = $) : (o(U, $), $ = pa(Y, U.mode, ae), $.return = U, U = $), w(U)) : o(U, $);
    }
    return qe;
  }
  var qr = yf(!0), vf = yf(!1), fs = Vn(null), ds = null, Zr = null, _u = null;
  function ku() {
    _u = Zr = ds = null;
  }
  function Nu(e) {
    var n = fs.current;
    Be(fs), e._currentValue = n;
  }
  function Cu(e, n, o) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & n) !== n ? (e.childLanes |= n, s !== null && (s.childLanes |= n)) : s !== null && (s.childLanes & n) !== n && (s.childLanes |= n), e === o) break;
      e = e.return;
    }
  }
  function Jr(e, n) {
    ds = e, _u = Zr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & n) !== 0 && (kt = !0), e.firstContext = null);
  }
  function Ut(e) {
    var n = e._currentValue;
    if (_u !== e) if (e = { context: e, memoizedValue: n, next: null }, Zr === null) {
      if (ds === null) throw Error(i(308));
      Zr = e, ds.dependencies = { lanes: 0, firstContext: e };
    } else Zr = Zr.next = e;
    return n;
  }
  var mr = null;
  function Mu(e) {
    mr === null ? mr = [e] : mr.push(e);
  }
  function wf(e, n, o, s) {
    var a = n.interleaved;
    return a === null ? (o.next = o, Mu(n)) : (o.next = a.next, a.next = o), n.interleaved = o, kn(e, s);
  }
  function kn(e, n) {
    e.lanes |= n;
    var o = e.alternate;
    for (o !== null && (o.lanes |= n), o = e, e = e.return; e !== null; ) e.childLanes |= n, o = e.alternate, o !== null && (o.childLanes |= n), o = e, e = e.return;
    return o.tag === 3 ? o.stateNode : null;
  }
  var Yn = !1;
  function Pu(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function xf(e, n) {
    e = e.updateQueue, n.updateQueue === e && (n.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Nn(e, n) {
    return { eventTime: e, lane: n, tag: 0, payload: null, callback: null, next: null };
  }
  function Xn(e, n, o) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (Re & 2) !== 0) {
      var a = s.pending;
      return a === null ? n.next = n : (n.next = a.next, a.next = n), s.pending = n, kn(e, o);
    }
    return a = s.interleaved, a === null ? (n.next = n, Mu(s)) : (n.next = a.next, a.next = n), s.interleaved = n, kn(e, o);
  }
  function ps(e, n, o) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (o & 4194240) !== 0)) {
      var s = n.lanes;
      s &= e.pendingLanes, o |= s, n.lanes = o, Bl(e, o);
    }
  }
  function Sf(e, n) {
    var o = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, o === s)) {
      var a = null, d = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var w = { eventTime: o.eventTime, lane: o.lane, tag: o.tag, payload: o.payload, callback: o.callback, next: null };
          d === null ? a = d = w : d = d.next = w, o = o.next;
        } while (o !== null);
        d === null ? a = d = n : d = d.next = n;
      } else a = d = n;
      o = { baseState: s.baseState, firstBaseUpdate: a, lastBaseUpdate: d, shared: s.shared, effects: s.effects }, e.updateQueue = o;
      return;
    }
    e = o.lastBaseUpdate, e === null ? o.firstBaseUpdate = n : e.next = n, o.lastBaseUpdate = n;
  }
  function hs(e, n, o, s) {
    var a = e.updateQueue;
    Yn = !1;
    var d = a.firstBaseUpdate, w = a.lastBaseUpdate, T = a.shared.pending;
    if (T !== null) {
      a.shared.pending = null;
      var I = T, Q = I.next;
      I.next = null, w === null ? d = Q : w.next = Q, w = I;
      var ie = e.alternate;
      ie !== null && (ie = ie.updateQueue, T = ie.lastBaseUpdate, T !== w && (T === null ? ie.firstBaseUpdate = Q : T.next = Q, ie.lastBaseUpdate = I));
    }
    if (d !== null) {
      var le = a.baseState;
      w = 0, ie = Q = I = null, T = d;
      do {
        var re = T.lane, he = T.eventTime;
        if ((s & re) === re) {
          ie !== null && (ie = ie.next = {
            eventTime: he,
            lane: 0,
            tag: T.tag,
            payload: T.payload,
            callback: T.callback,
            next: null
          });
          e: {
            var ge = e, ye = T;
            switch (re = n, he = o, ye.tag) {
              case 1:
                if (ge = ye.payload, typeof ge == "function") {
                  le = ge.call(he, le, re);
                  break e;
                }
                le = ge;
                break e;
              case 3:
                ge.flags = ge.flags & -65537 | 128;
              case 0:
                if (ge = ye.payload, re = typeof ge == "function" ? ge.call(he, le, re) : ge, re == null) break e;
                le = O({}, le, re);
                break e;
              case 2:
                Yn = !0;
            }
          }
          T.callback !== null && T.lane !== 0 && (e.flags |= 64, re = a.effects, re === null ? a.effects = [T] : re.push(T));
        } else he = { eventTime: he, lane: re, tag: T.tag, payload: T.payload, callback: T.callback, next: null }, ie === null ? (Q = ie = he, I = le) : ie = ie.next = he, w |= re;
        if (T = T.next, T === null) {
          if (T = a.shared.pending, T === null) break;
          re = T, T = re.next, re.next = null, a.lastBaseUpdate = re, a.shared.pending = null;
        }
      } while (!0);
      if (ie === null && (I = le), a.baseState = I, a.firstBaseUpdate = Q, a.lastBaseUpdate = ie, n = a.shared.interleaved, n !== null) {
        a = n;
        do
          w |= a.lane, a = a.next;
        while (a !== n);
      } else d === null && (a.shared.lanes = 0);
      vr |= w, e.lanes = w, e.memoizedState = le;
    }
  }
  function Ef(e, n, o) {
    if (e = n.effects, n.effects = null, e !== null) for (n = 0; n < e.length; n++) {
      var s = e[n], a = s.callback;
      if (a !== null) {
        if (s.callback = null, s = o, typeof a != "function") throw Error(i(191, a));
        a.call(s);
      }
    }
  }
  var Xo = {}, dn = Vn(Xo), Ko = Vn(Xo), Qo = Vn(Xo);
  function gr(e) {
    if (e === Xo) throw Error(i(174));
    return e;
  }
  function Tu(e, n) {
    switch (je(Qo, n), je(Ko, e), je(dn, Xo), e = n.nodeType, e) {
      case 9:
      case 11:
        n = (n = n.documentElement) ? n.namespaceURI : Oe(null, "");
        break;
      default:
        e = e === 8 ? n.parentNode : n, n = e.namespaceURI || null, e = e.tagName, n = Oe(n, e);
    }
    Be(dn), je(dn, n);
  }
  function eo() {
    Be(dn), Be(Ko), Be(Qo);
  }
  function _f(e) {
    gr(Qo.current);
    var n = gr(dn.current), o = Oe(n, e.type);
    n !== o && (je(Ko, e), je(dn, o));
  }
  function Lu(e) {
    Ko.current === e && (Be(dn), Be(Ko));
  }
  var Xe = Vn(0);
  function ms(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var o = n.memoizedState;
        if (o !== null && (o = o.dehydrated, o === null || o.data === "$?" || o.data === "$!")) return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== void 0) {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === e) return null;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
    return null;
  }
  var Iu = [];
  function zu() {
    for (var e = 0; e < Iu.length; e++) Iu[e]._workInProgressVersionPrimary = null;
    Iu.length = 0;
  }
  var gs = P.ReactCurrentDispatcher, Ru = P.ReactCurrentBatchConfig, yr = 0, Ke = null, ot = null, ut = null, ys = !1, Go = !1, qo = 0, Wg = 0;
  function mt() {
    throw Error(i(321));
  }
  function Au(e, n) {
    if (n === null) return !1;
    for (var o = 0; o < n.length && o < e.length; o++) if (!qt(e[o], n[o])) return !1;
    return !0;
  }
  function $u(e, n, o, s, a, d) {
    if (yr = d, Ke = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, gs.current = e === null || e.memoizedState === null ? Qg : Gg, e = o(s, a), Go) {
      d = 0;
      do {
        if (Go = !1, qo = 0, 25 <= d) throw Error(i(301));
        d += 1, ut = ot = null, n.updateQueue = null, gs.current = qg, e = o(s, a);
      } while (Go);
    }
    if (gs.current = xs, n = ot !== null && ot.next !== null, yr = 0, ut = ot = Ke = null, ys = !1, n) throw Error(i(300));
    return e;
  }
  function Du() {
    var e = qo !== 0;
    return qo = 0, e;
  }
  function pn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return ut === null ? Ke.memoizedState = ut = e : ut = ut.next = e, ut;
  }
  function Wt() {
    if (ot === null) {
      var e = Ke.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = ot.next;
    var n = ut === null ? Ke.memoizedState : ut.next;
    if (n !== null) ut = n, ot = e;
    else {
      if (e === null) throw Error(i(310));
      ot = e, e = { memoizedState: ot.memoizedState, baseState: ot.baseState, baseQueue: ot.baseQueue, queue: ot.queue, next: null }, ut === null ? Ke.memoizedState = ut = e : ut = ut.next = e;
    }
    return ut;
  }
  function Zo(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function Ou(e) {
    var n = Wt(), o = n.queue;
    if (o === null) throw Error(i(311));
    o.lastRenderedReducer = e;
    var s = ot, a = s.baseQueue, d = o.pending;
    if (d !== null) {
      if (a !== null) {
        var w = a.next;
        a.next = d.next, d.next = w;
      }
      s.baseQueue = a = d, o.pending = null;
    }
    if (a !== null) {
      d = a.next, s = s.baseState;
      var T = w = null, I = null, Q = d;
      do {
        var ie = Q.lane;
        if ((yr & ie) === ie) I !== null && (I = I.next = { lane: 0, action: Q.action, hasEagerState: Q.hasEagerState, eagerState: Q.eagerState, next: null }), s = Q.hasEagerState ? Q.eagerState : e(s, Q.action);
        else {
          var le = {
            lane: ie,
            action: Q.action,
            hasEagerState: Q.hasEagerState,
            eagerState: Q.eagerState,
            next: null
          };
          I === null ? (T = I = le, w = s) : I = I.next = le, Ke.lanes |= ie, vr |= ie;
        }
        Q = Q.next;
      } while (Q !== null && Q !== d);
      I === null ? w = s : I.next = T, qt(s, n.memoizedState) || (kt = !0), n.memoizedState = s, n.baseState = w, n.baseQueue = I, o.lastRenderedState = s;
    }
    if (e = o.interleaved, e !== null) {
      a = e;
      do
        d = a.lane, Ke.lanes |= d, vr |= d, a = a.next;
      while (a !== e);
    } else a === null && (o.lanes = 0);
    return [n.memoizedState, o.dispatch];
  }
  function Fu(e) {
    var n = Wt(), o = n.queue;
    if (o === null) throw Error(i(311));
    o.lastRenderedReducer = e;
    var s = o.dispatch, a = o.pending, d = n.memoizedState;
    if (a !== null) {
      o.pending = null;
      var w = a = a.next;
      do
        d = e(d, w.action), w = w.next;
      while (w !== a);
      qt(d, n.memoizedState) || (kt = !0), n.memoizedState = d, n.baseQueue === null && (n.baseState = d), o.lastRenderedState = d;
    }
    return [d, s];
  }
  function kf() {
  }
  function Nf(e, n) {
    var o = Ke, s = Wt(), a = n(), d = !qt(s.memoizedState, a);
    if (d && (s.memoizedState = a, kt = !0), s = s.queue, ju(Pf.bind(null, o, s, e), [e]), s.getSnapshot !== n || d || ut !== null && ut.memoizedState.tag & 1) {
      if (o.flags |= 2048, Jo(9, Mf.bind(null, o, s, a, n), void 0, null), at === null) throw Error(i(349));
      (yr & 30) !== 0 || Cf(o, n, a);
    }
    return a;
  }
  function Cf(e, n, o) {
    e.flags |= 16384, e = { getSnapshot: n, value: o }, n = Ke.updateQueue, n === null ? (n = { lastEffect: null, stores: null }, Ke.updateQueue = n, n.stores = [e]) : (o = n.stores, o === null ? n.stores = [e] : o.push(e));
  }
  function Mf(e, n, o, s) {
    n.value = o, n.getSnapshot = s, Tf(n) && Lf(e);
  }
  function Pf(e, n, o) {
    return o(function() {
      Tf(n) && Lf(e);
    });
  }
  function Tf(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var o = n();
      return !qt(e, o);
    } catch {
      return !0;
    }
  }
  function Lf(e) {
    var n = kn(e, 1);
    n !== null && nn(n, e, 1, -1);
  }
  function If(e) {
    var n = pn();
    return typeof e == "function" && (e = e()), n.memoizedState = n.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Zo, lastRenderedState: e }, n.queue = e, e = e.dispatch = Kg.bind(null, Ke, e), [n.memoizedState, e];
  }
  function Jo(e, n, o, s) {
    return e = { tag: e, create: n, destroy: o, deps: s, next: null }, n = Ke.updateQueue, n === null ? (n = { lastEffect: null, stores: null }, Ke.updateQueue = n, n.lastEffect = e.next = e) : (o = n.lastEffect, o === null ? n.lastEffect = e.next = e : (s = o.next, o.next = e, e.next = s, n.lastEffect = e)), e;
  }
  function zf() {
    return Wt().memoizedState;
  }
  function vs(e, n, o, s) {
    var a = pn();
    Ke.flags |= e, a.memoizedState = Jo(1 | n, o, void 0, s === void 0 ? null : s);
  }
  function ws(e, n, o, s) {
    var a = Wt();
    s = s === void 0 ? null : s;
    var d = void 0;
    if (ot !== null) {
      var w = ot.memoizedState;
      if (d = w.destroy, s !== null && Au(s, w.deps)) {
        a.memoizedState = Jo(n, o, d, s);
        return;
      }
    }
    Ke.flags |= e, a.memoizedState = Jo(1 | n, o, d, s);
  }
  function Rf(e, n) {
    return vs(8390656, 8, e, n);
  }
  function ju(e, n) {
    return ws(2048, 8, e, n);
  }
  function Af(e, n) {
    return ws(4, 2, e, n);
  }
  function $f(e, n) {
    return ws(4, 4, e, n);
  }
  function Df(e, n) {
    if (typeof n == "function") return e = e(), n(e), function() {
      n(null);
    };
    if (n != null) return e = e(), n.current = e, function() {
      n.current = null;
    };
  }
  function Of(e, n, o) {
    return o = o != null ? o.concat([e]) : null, ws(4, 4, Df.bind(null, n, e), o);
  }
  function bu() {
  }
  function Ff(e, n) {
    var o = Wt();
    n = n === void 0 ? null : n;
    var s = o.memoizedState;
    return s !== null && n !== null && Au(n, s[1]) ? s[0] : (o.memoizedState = [e, n], e);
  }
  function jf(e, n) {
    var o = Wt();
    n = n === void 0 ? null : n;
    var s = o.memoizedState;
    return s !== null && n !== null && Au(n, s[1]) ? s[0] : (e = e(), o.memoizedState = [e, n], e);
  }
  function bf(e, n, o) {
    return (yr & 21) === 0 ? (e.baseState && (e.baseState = !1, kt = !0), e.memoizedState = o) : (qt(o, n) || (o = Hi(), Ke.lanes |= o, vr |= o, e.baseState = !0), n);
  }
  function Yg(e, n) {
    var o = De;
    De = o !== 0 && 4 > o ? o : 4, e(!0);
    var s = Ru.transition;
    Ru.transition = {};
    try {
      e(!1), n();
    } finally {
      De = o, Ru.transition = s;
    }
  }
  function Hf() {
    return Wt().memoizedState;
  }
  function Xg(e, n, o) {
    var s = qn(e);
    if (o = { lane: s, action: o, hasEagerState: !1, eagerState: null, next: null }, Bf(e)) Vf(n, o);
    else if (o = wf(e, n, o, s), o !== null) {
      var a = xt();
      nn(o, e, s, a), Uf(o, n, s);
    }
  }
  function Kg(e, n, o) {
    var s = qn(e), a = { lane: s, action: o, hasEagerState: !1, eagerState: null, next: null };
    if (Bf(e)) Vf(n, a);
    else {
      var d = e.alternate;
      if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = n.lastRenderedReducer, d !== null)) try {
        var w = n.lastRenderedState, T = d(w, o);
        if (a.hasEagerState = !0, a.eagerState = T, qt(T, w)) {
          var I = n.interleaved;
          I === null ? (a.next = a, Mu(n)) : (a.next = I.next, I.next = a), n.interleaved = a;
          return;
        }
      } catch {
      } finally {
      }
      o = wf(e, n, a, s), o !== null && (a = xt(), nn(o, e, s, a), Uf(o, n, s));
    }
  }
  function Bf(e) {
    var n = e.alternate;
    return e === Ke || n !== null && n === Ke;
  }
  function Vf(e, n) {
    Go = ys = !0;
    var o = e.pending;
    o === null ? n.next = n : (n.next = o.next, o.next = n), e.pending = n;
  }
  function Uf(e, n, o) {
    if ((o & 4194240) !== 0) {
      var s = n.lanes;
      s &= e.pendingLanes, o |= s, n.lanes = o, Bl(e, o);
    }
  }
  var xs = { readContext: Ut, useCallback: mt, useContext: mt, useEffect: mt, useImperativeHandle: mt, useInsertionEffect: mt, useLayoutEffect: mt, useMemo: mt, useReducer: mt, useRef: mt, useState: mt, useDebugValue: mt, useDeferredValue: mt, useTransition: mt, useMutableSource: mt, useSyncExternalStore: mt, useId: mt, unstable_isNewReconciler: !1 }, Qg = { readContext: Ut, useCallback: function(e, n) {
    return pn().memoizedState = [e, n === void 0 ? null : n], e;
  }, useContext: Ut, useEffect: Rf, useImperativeHandle: function(e, n, o) {
    return o = o != null ? o.concat([e]) : null, vs(
      4194308,
      4,
      Df.bind(null, n, e),
      o
    );
  }, useLayoutEffect: function(e, n) {
    return vs(4194308, 4, e, n);
  }, useInsertionEffect: function(e, n) {
    return vs(4, 2, e, n);
  }, useMemo: function(e, n) {
    var o = pn();
    return n = n === void 0 ? null : n, e = e(), o.memoizedState = [e, n], e;
  }, useReducer: function(e, n, o) {
    var s = pn();
    return n = o !== void 0 ? o(n) : n, s.memoizedState = s.baseState = n, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: n }, s.queue = e, e = e.dispatch = Xg.bind(null, Ke, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var n = pn();
    return e = { current: e }, n.memoizedState = e;
  }, useState: If, useDebugValue: bu, useDeferredValue: function(e) {
    return pn().memoizedState = e;
  }, useTransition: function() {
    var e = If(!1), n = e[0];
    return e = Yg.bind(null, e[1]), pn().memoizedState = e, [n, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, n, o) {
    var s = Ke, a = pn();
    if (Ve) {
      if (o === void 0) throw Error(i(407));
      o = o();
    } else {
      if (o = n(), at === null) throw Error(i(349));
      (yr & 30) !== 0 || Cf(s, n, o);
    }
    a.memoizedState = o;
    var d = { value: o, getSnapshot: n };
    return a.queue = d, Rf(Pf.bind(
      null,
      s,
      d,
      e
    ), [e]), s.flags |= 2048, Jo(9, Mf.bind(null, s, d, o, n), void 0, null), o;
  }, useId: function() {
    var e = pn(), n = at.identifierPrefix;
    if (Ve) {
      var o = _n, s = En;
      o = (s & ~(1 << 32 - Rt(s) - 1)).toString(32) + o, n = ":" + n + "R" + o, o = qo++, 0 < o && (n += "H" + o.toString(32)), n += ":";
    } else o = Wg++, n = ":" + n + "r" + o.toString(32) + ":";
    return e.memoizedState = n;
  }, unstable_isNewReconciler: !1 }, Gg = {
    readContext: Ut,
    useCallback: Ff,
    useContext: Ut,
    useEffect: ju,
    useImperativeHandle: Of,
    useInsertionEffect: Af,
    useLayoutEffect: $f,
    useMemo: jf,
    useReducer: Ou,
    useRef: zf,
    useState: function() {
      return Ou(Zo);
    },
    useDebugValue: bu,
    useDeferredValue: function(e) {
      var n = Wt();
      return bf(n, ot.memoizedState, e);
    },
    useTransition: function() {
      var e = Ou(Zo)[0], n = Wt().memoizedState;
      return [e, n];
    },
    useMutableSource: kf,
    useSyncExternalStore: Nf,
    useId: Hf,
    unstable_isNewReconciler: !1
  }, qg = { readContext: Ut, useCallback: Ff, useContext: Ut, useEffect: ju, useImperativeHandle: Of, useInsertionEffect: Af, useLayoutEffect: $f, useMemo: jf, useReducer: Fu, useRef: zf, useState: function() {
    return Fu(Zo);
  }, useDebugValue: bu, useDeferredValue: function(e) {
    var n = Wt();
    return ot === null ? n.memoizedState = e : bf(n, ot.memoizedState, e);
  }, useTransition: function() {
    var e = Fu(Zo)[0], n = Wt().memoizedState;
    return [e, n];
  }, useMutableSource: kf, useSyncExternalStore: Nf, useId: Hf, unstable_isNewReconciler: !1 };
  function Jt(e, n) {
    if (e && e.defaultProps) {
      n = O({}, n), e = e.defaultProps;
      for (var o in e) n[o] === void 0 && (n[o] = e[o]);
      return n;
    }
    return n;
  }
  function Hu(e, n, o, s) {
    n = e.memoizedState, o = o(s, n), o = o == null ? n : O({}, n, o), e.memoizedState = o, e.lanes === 0 && (e.updateQueue.baseState = o);
  }
  var Ss = { isMounted: function(e) {
    return (e = e._reactInternals) ? an(e) === e : !1;
  }, enqueueSetState: function(e, n, o) {
    e = e._reactInternals;
    var s = xt(), a = qn(e), d = Nn(s, a);
    d.payload = n, o != null && (d.callback = o), n = Xn(e, d, a), n !== null && (nn(n, e, a, s), ps(n, e, a));
  }, enqueueReplaceState: function(e, n, o) {
    e = e._reactInternals;
    var s = xt(), a = qn(e), d = Nn(s, a);
    d.tag = 1, d.payload = n, o != null && (d.callback = o), n = Xn(e, d, a), n !== null && (nn(n, e, a, s), ps(n, e, a));
  }, enqueueForceUpdate: function(e, n) {
    e = e._reactInternals;
    var o = xt(), s = qn(e), a = Nn(o, s);
    a.tag = 2, n != null && (a.callback = n), n = Xn(e, a, s), n !== null && (nn(n, e, s, o), ps(n, e, s));
  } };
  function Wf(e, n, o, s, a, d, w) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, d, w) : n.prototype && n.prototype.isPureReactComponent ? !jo(o, s) || !jo(a, d) : !0;
  }
  function Yf(e, n, o) {
    var s = !1, a = Un, d = n.contextType;
    return typeof d == "object" && d !== null ? d = Ut(d) : (a = _t(n) ? dr : ht.current, s = n.contextTypes, d = (s = s != null) ? Xr(e, a) : Un), n = new n(o, d), e.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = Ss, e.stateNode = n, n._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = a, e.__reactInternalMemoizedMaskedChildContext = d), n;
  }
  function Xf(e, n, o, s) {
    e = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(o, s), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(o, s), n.state !== e && Ss.enqueueReplaceState(n, n.state, null);
  }
  function Bu(e, n, o, s) {
    var a = e.stateNode;
    a.props = o, a.state = e.memoizedState, a.refs = {}, Pu(e);
    var d = n.contextType;
    typeof d == "object" && d !== null ? a.context = Ut(d) : (d = _t(n) ? dr : ht.current, a.context = Xr(e, d)), a.state = e.memoizedState, d = n.getDerivedStateFromProps, typeof d == "function" && (Hu(e, n, d, o), a.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (n = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), n !== a.state && Ss.enqueueReplaceState(a, a.state, null), hs(e, o, a, s), a.state = e.memoizedState), typeof a.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function to(e, n) {
    try {
      var o = "", s = n;
      do
        o += ue(s), s = s.return;
      while (s);
      var a = o;
    } catch (d) {
      a = `
Error generating stack: ` + d.message + `
` + d.stack;
    }
    return { value: e, source: n, stack: a, digest: null };
  }
  function Vu(e, n, o) {
    return { value: e, source: null, stack: o ?? null, digest: n ?? null };
  }
  function Uu(e, n) {
    try {
      console.error(n.value);
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  var Zg = typeof WeakMap == "function" ? WeakMap : Map;
  function Kf(e, n, o) {
    o = Nn(-1, o), o.tag = 3, o.payload = { element: null };
    var s = n.value;
    return o.callback = function() {
      Ps || (Ps = !0, ia = s), Uu(e, n);
    }, o;
  }
  function Qf(e, n, o) {
    o = Nn(-1, o), o.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var a = n.value;
      o.payload = function() {
        return s(a);
      }, o.callback = function() {
        Uu(e, n);
      };
    }
    var d = e.stateNode;
    return d !== null && typeof d.componentDidCatch == "function" && (o.callback = function() {
      Uu(e, n), typeof s != "function" && (Qn === null ? Qn = /* @__PURE__ */ new Set([this]) : Qn.add(this));
      var w = n.stack;
      this.componentDidCatch(n.value, { componentStack: w !== null ? w : "" });
    }), o;
  }
  function Gf(e, n, o) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new Zg();
      var a = /* @__PURE__ */ new Set();
      s.set(n, a);
    } else a = s.get(n), a === void 0 && (a = /* @__PURE__ */ new Set(), s.set(n, a));
    a.has(o) || (a.add(o), e = d0.bind(null, e, n, o), n.then(e, e));
  }
  function qf(e) {
    do {
      var n;
      if ((n = e.tag === 13) && (n = e.memoizedState, n = n !== null ? n.dehydrated !== null : !0), n) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Zf(e, n, o, s, a) {
    return (e.mode & 1) === 0 ? (e === n ? e.flags |= 65536 : (e.flags |= 128, o.flags |= 131072, o.flags &= -52805, o.tag === 1 && (o.alternate === null ? o.tag = 17 : (n = Nn(-1, 1), n.tag = 2, Xn(o, n, 1))), o.lanes |= 1), e) : (e.flags |= 65536, e.lanes = a, e);
  }
  var Jg = P.ReactCurrentOwner, kt = !1;
  function wt(e, n, o, s) {
    n.child = e === null ? vf(n, null, o, s) : qr(n, e.child, o, s);
  }
  function Jf(e, n, o, s, a) {
    o = o.render;
    var d = n.ref;
    return Jr(n, a), s = $u(e, n, o, s, d, a), o = Du(), e !== null && !kt ? (n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~a, Cn(e, n, a)) : (Ve && o && vu(n), n.flags |= 1, wt(e, n, s, a), n.child);
  }
  function ed(e, n, o, s, a) {
    if (e === null) {
      var d = o.type;
      return typeof d == "function" && !da(d) && d.defaultProps === void 0 && o.compare === null && o.defaultProps === void 0 ? (n.tag = 15, n.type = d, td(e, n, d, s, a)) : (e = As(o.type, null, s, n, n.mode, a), e.ref = n.ref, e.return = n, n.child = e);
    }
    if (d = e.child, (e.lanes & a) === 0) {
      var w = d.memoizedProps;
      if (o = o.compare, o = o !== null ? o : jo, o(w, s) && e.ref === n.ref) return Cn(e, n, a);
    }
    return n.flags |= 1, e = Jn(d, s), e.ref = n.ref, e.return = n, n.child = e;
  }
  function td(e, n, o, s, a) {
    if (e !== null) {
      var d = e.memoizedProps;
      if (jo(d, s) && e.ref === n.ref) if (kt = !1, n.pendingProps = s = d, (e.lanes & a) !== 0) (e.flags & 131072) !== 0 && (kt = !0);
      else return n.lanes = e.lanes, Cn(e, n, a);
    }
    return Wu(e, n, o, s, a);
  }
  function nd(e, n, o) {
    var s = n.pendingProps, a = s.children, d = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((n.mode & 1) === 0) n.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, je(ro, Ot), Ot |= o;
    else {
      if ((o & 1073741824) === 0) return e = d !== null ? d.baseLanes | o : o, n.lanes = n.childLanes = 1073741824, n.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, n.updateQueue = null, je(ro, Ot), Ot |= e, null;
      n.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = d !== null ? d.baseLanes : o, je(ro, Ot), Ot |= s;
    }
    else d !== null ? (s = d.baseLanes | o, n.memoizedState = null) : s = o, je(ro, Ot), Ot |= s;
    return wt(e, n, a, o), n.child;
  }
  function rd(e, n) {
    var o = n.ref;
    (e === null && o !== null || e !== null && e.ref !== o) && (n.flags |= 512, n.flags |= 2097152);
  }
  function Wu(e, n, o, s, a) {
    var d = _t(o) ? dr : ht.current;
    return d = Xr(n, d), Jr(n, a), o = $u(e, n, o, s, d, a), s = Du(), e !== null && !kt ? (n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~a, Cn(e, n, a)) : (Ve && s && vu(n), n.flags |= 1, wt(e, n, o, a), n.child);
  }
  function od(e, n, o, s, a) {
    if (_t(o)) {
      var d = !0;
      is(n);
    } else d = !1;
    if (Jr(n, a), n.stateNode === null) _s(e, n), Yf(n, o, s), Bu(n, o, s, a), s = !0;
    else if (e === null) {
      var w = n.stateNode, T = n.memoizedProps;
      w.props = T;
      var I = w.context, Q = o.contextType;
      typeof Q == "object" && Q !== null ? Q = Ut(Q) : (Q = _t(o) ? dr : ht.current, Q = Xr(n, Q));
      var ie = o.getDerivedStateFromProps, le = typeof ie == "function" || typeof w.getSnapshotBeforeUpdate == "function";
      le || typeof w.UNSAFE_componentWillReceiveProps != "function" && typeof w.componentWillReceiveProps != "function" || (T !== s || I !== Q) && Xf(n, w, s, Q), Yn = !1;
      var re = n.memoizedState;
      w.state = re, hs(n, s, w, a), I = n.memoizedState, T !== s || re !== I || Et.current || Yn ? (typeof ie == "function" && (Hu(n, o, ie, s), I = n.memoizedState), (T = Yn || Wf(n, o, T, s, re, I, Q)) ? (le || typeof w.UNSAFE_componentWillMount != "function" && typeof w.componentWillMount != "function" || (typeof w.componentWillMount == "function" && w.componentWillMount(), typeof w.UNSAFE_componentWillMount == "function" && w.UNSAFE_componentWillMount()), typeof w.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof w.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = s, n.memoizedState = I), w.props = s, w.state = I, w.context = Q, s = T) : (typeof w.componentDidMount == "function" && (n.flags |= 4194308), s = !1);
    } else {
      w = n.stateNode, xf(e, n), T = n.memoizedProps, Q = n.type === n.elementType ? T : Jt(n.type, T), w.props = Q, le = n.pendingProps, re = w.context, I = o.contextType, typeof I == "object" && I !== null ? I = Ut(I) : (I = _t(o) ? dr : ht.current, I = Xr(n, I));
      var he = o.getDerivedStateFromProps;
      (ie = typeof he == "function" || typeof w.getSnapshotBeforeUpdate == "function") || typeof w.UNSAFE_componentWillReceiveProps != "function" && typeof w.componentWillReceiveProps != "function" || (T !== le || re !== I) && Xf(n, w, s, I), Yn = !1, re = n.memoizedState, w.state = re, hs(n, s, w, a);
      var ge = n.memoizedState;
      T !== le || re !== ge || Et.current || Yn ? (typeof he == "function" && (Hu(n, o, he, s), ge = n.memoizedState), (Q = Yn || Wf(n, o, Q, s, re, ge, I) || !1) ? (ie || typeof w.UNSAFE_componentWillUpdate != "function" && typeof w.componentWillUpdate != "function" || (typeof w.componentWillUpdate == "function" && w.componentWillUpdate(s, ge, I), typeof w.UNSAFE_componentWillUpdate == "function" && w.UNSAFE_componentWillUpdate(s, ge, I)), typeof w.componentDidUpdate == "function" && (n.flags |= 4), typeof w.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof w.componentDidUpdate != "function" || T === e.memoizedProps && re === e.memoizedState || (n.flags |= 4), typeof w.getSnapshotBeforeUpdate != "function" || T === e.memoizedProps && re === e.memoizedState || (n.flags |= 1024), n.memoizedProps = s, n.memoizedState = ge), w.props = s, w.state = ge, w.context = I, s = Q) : (typeof w.componentDidUpdate != "function" || T === e.memoizedProps && re === e.memoizedState || (n.flags |= 4), typeof w.getSnapshotBeforeUpdate != "function" || T === e.memoizedProps && re === e.memoizedState || (n.flags |= 1024), s = !1);
    }
    return Yu(e, n, o, s, d, a);
  }
  function Yu(e, n, o, s, a, d) {
    rd(e, n);
    var w = (n.flags & 128) !== 0;
    if (!s && !w) return a && af(n, o, !1), Cn(e, n, d);
    s = n.stateNode, Jg.current = n;
    var T = w && typeof o.getDerivedStateFromError != "function" ? null : s.render();
    return n.flags |= 1, e !== null && w ? (n.child = qr(n, e.child, null, d), n.child = qr(n, null, T, d)) : wt(e, n, T, d), n.memoizedState = s.state, a && af(n, o, !0), n.child;
  }
  function id(e) {
    var n = e.stateNode;
    n.pendingContext ? lf(e, n.pendingContext, n.pendingContext !== n.context) : n.context && lf(e, n.context, !1), Tu(e, n.containerInfo);
  }
  function sd(e, n, o, s, a) {
    return Gr(), Eu(a), n.flags |= 256, wt(e, n, o, s), n.child;
  }
  var Xu = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Ku(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function ld(e, n, o) {
    var s = n.pendingProps, a = Xe.current, d = !1, w = (n.flags & 128) !== 0, T;
    if ((T = w) || (T = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0), T ? (d = !0, n.flags &= -129) : (e === null || e.memoizedState !== null) && (a |= 1), je(Xe, a & 1), e === null)
      return Su(n), e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((n.mode & 1) === 0 ? n.lanes = 1 : e.data === "$!" ? n.lanes = 8 : n.lanes = 1073741824, null) : (w = s.children, e = s.fallback, d ? (s = n.mode, d = n.child, w = { mode: "hidden", children: w }, (s & 1) === 0 && d !== null ? (d.childLanes = 0, d.pendingProps = w) : d = $s(w, s, 0, null), e = Er(e, s, o, null), d.return = n, e.return = n, d.sibling = e, n.child = d, n.child.memoizedState = Ku(o), n.memoizedState = Xu, e) : Qu(n, w));
    if (a = e.memoizedState, a !== null && (T = a.dehydrated, T !== null)) return e0(e, n, w, s, T, a, o);
    if (d) {
      d = s.fallback, w = n.mode, a = e.child, T = a.sibling;
      var I = { mode: "hidden", children: s.children };
      return (w & 1) === 0 && n.child !== a ? (s = n.child, s.childLanes = 0, s.pendingProps = I, n.deletions = null) : (s = Jn(a, I), s.subtreeFlags = a.subtreeFlags & 14680064), T !== null ? d = Jn(T, d) : (d = Er(d, w, o, null), d.flags |= 2), d.return = n, s.return = n, s.sibling = d, n.child = s, s = d, d = n.child, w = e.child.memoizedState, w = w === null ? Ku(o) : { baseLanes: w.baseLanes | o, cachePool: null, transitions: w.transitions }, d.memoizedState = w, d.childLanes = e.childLanes & ~o, n.memoizedState = Xu, s;
    }
    return d = e.child, e = d.sibling, s = Jn(d, { mode: "visible", children: s.children }), (n.mode & 1) === 0 && (s.lanes = o), s.return = n, s.sibling = null, e !== null && (o = n.deletions, o === null ? (n.deletions = [e], n.flags |= 16) : o.push(e)), n.child = s, n.memoizedState = null, s;
  }
  function Qu(e, n) {
    return n = $s({ mode: "visible", children: n }, e.mode, 0, null), n.return = e, e.child = n;
  }
  function Es(e, n, o, s) {
    return s !== null && Eu(s), qr(n, e.child, null, o), e = Qu(n, n.pendingProps.children), e.flags |= 2, n.memoizedState = null, e;
  }
  function e0(e, n, o, s, a, d, w) {
    if (o)
      return n.flags & 256 ? (n.flags &= -257, s = Vu(Error(i(422))), Es(e, n, w, s)) : n.memoizedState !== null ? (n.child = e.child, n.flags |= 128, null) : (d = s.fallback, a = n.mode, s = $s({ mode: "visible", children: s.children }, a, 0, null), d = Er(d, a, w, null), d.flags |= 2, s.return = n, d.return = n, s.sibling = d, n.child = s, (n.mode & 1) !== 0 && qr(n, e.child, null, w), n.child.memoizedState = Ku(w), n.memoizedState = Xu, d);
    if ((n.mode & 1) === 0) return Es(e, n, w, null);
    if (a.data === "$!") {
      if (s = a.nextSibling && a.nextSibling.dataset, s) var T = s.dgst;
      return s = T, d = Error(i(419)), s = Vu(d, s, void 0), Es(e, n, w, s);
    }
    if (T = (w & e.childLanes) !== 0, kt || T) {
      if (s = at, s !== null) {
        switch (w & -w) {
          case 4:
            a = 2;
            break;
          case 16:
            a = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            a = 32;
            break;
          case 536870912:
            a = 268435456;
            break;
          default:
            a = 0;
        }
        a = (a & (s.suspendedLanes | w)) !== 0 ? 0 : a, a !== 0 && a !== d.retryLane && (d.retryLane = a, kn(e, a), nn(s, e, a, -1));
      }
      return fa(), s = Vu(Error(i(421))), Es(e, n, w, s);
    }
    return a.data === "$?" ? (n.flags |= 128, n.child = e.child, n = p0.bind(null, e), a._reactRetry = n, null) : (e = d.treeContext, Dt = Bn(a.nextSibling), $t = n, Ve = !0, Zt = null, e !== null && (Bt[Vt++] = En, Bt[Vt++] = _n, Bt[Vt++] = pr, En = e.id, _n = e.overflow, pr = n), n = Qu(n, s.children), n.flags |= 4096, n);
  }
  function ud(e, n, o) {
    e.lanes |= n;
    var s = e.alternate;
    s !== null && (s.lanes |= n), Cu(e.return, n, o);
  }
  function Gu(e, n, o, s, a) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = { isBackwards: n, rendering: null, renderingStartTime: 0, last: s, tail: o, tailMode: a } : (d.isBackwards = n, d.rendering = null, d.renderingStartTime = 0, d.last = s, d.tail = o, d.tailMode = a);
  }
  function ad(e, n, o) {
    var s = n.pendingProps, a = s.revealOrder, d = s.tail;
    if (wt(e, n, s.children, o), s = Xe.current, (s & 2) !== 0) s = s & 1 | 2, n.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = n.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ud(e, o, n);
        else if (e.tag === 19) ud(e, o, n);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === n) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === n) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      s &= 1;
    }
    if (je(Xe, s), (n.mode & 1) === 0) n.memoizedState = null;
    else switch (a) {
      case "forwards":
        for (o = n.child, a = null; o !== null; ) e = o.alternate, e !== null && ms(e) === null && (a = o), o = o.sibling;
        o = a, o === null ? (a = n.child, n.child = null) : (a = o.sibling, o.sibling = null), Gu(n, !1, a, o, d);
        break;
      case "backwards":
        for (o = null, a = n.child, n.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && ms(e) === null) {
            n.child = a;
            break;
          }
          e = a.sibling, a.sibling = o, o = a, a = e;
        }
        Gu(n, !0, o, null, d);
        break;
      case "together":
        Gu(n, !1, null, null, void 0);
        break;
      default:
        n.memoizedState = null;
    }
    return n.child;
  }
  function _s(e, n) {
    (n.mode & 1) === 0 && e !== null && (e.alternate = null, n.alternate = null, n.flags |= 2);
  }
  function Cn(e, n, o) {
    if (e !== null && (n.dependencies = e.dependencies), vr |= n.lanes, (o & n.childLanes) === 0) return null;
    if (e !== null && n.child !== e.child) throw Error(i(153));
    if (n.child !== null) {
      for (e = n.child, o = Jn(e, e.pendingProps), n.child = o, o.return = n; e.sibling !== null; ) e = e.sibling, o = o.sibling = Jn(e, e.pendingProps), o.return = n;
      o.sibling = null;
    }
    return n.child;
  }
  function t0(e, n, o) {
    switch (n.tag) {
      case 3:
        id(n), Gr();
        break;
      case 5:
        _f(n);
        break;
      case 1:
        _t(n.type) && is(n);
        break;
      case 4:
        Tu(n, n.stateNode.containerInfo);
        break;
      case 10:
        var s = n.type._context, a = n.memoizedProps.value;
        je(fs, s._currentValue), s._currentValue = a;
        break;
      case 13:
        if (s = n.memoizedState, s !== null)
          return s.dehydrated !== null ? (je(Xe, Xe.current & 1), n.flags |= 128, null) : (o & n.child.childLanes) !== 0 ? ld(e, n, o) : (je(Xe, Xe.current & 1), e = Cn(e, n, o), e !== null ? e.sibling : null);
        je(Xe, Xe.current & 1);
        break;
      case 19:
        if (s = (o & n.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return ad(e, n, o);
          n.flags |= 128;
        }
        if (a = n.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), je(Xe, Xe.current), s) break;
        return null;
      case 22:
      case 23:
        return n.lanes = 0, nd(e, n, o);
    }
    return Cn(e, n, o);
  }
  var cd, qu, fd, dd;
  cd = function(e, n) {
    for (var o = n.child; o !== null; ) {
      if (o.tag === 5 || o.tag === 6) e.appendChild(o.stateNode);
      else if (o.tag !== 4 && o.child !== null) {
        o.child.return = o, o = o.child;
        continue;
      }
      if (o === n) break;
      for (; o.sibling === null; ) {
        if (o.return === null || o.return === n) return;
        o = o.return;
      }
      o.sibling.return = o.return, o = o.sibling;
    }
  }, qu = function() {
  }, fd = function(e, n, o, s) {
    var a = e.memoizedProps;
    if (a !== s) {
      e = n.stateNode, gr(dn.current);
      var d = null;
      switch (o) {
        case "input":
          a = Se(e, a), s = Se(e, s), d = [];
          break;
        case "select":
          a = O({}, a, { value: void 0 }), s = O({}, s, { value: void 0 }), d = [];
          break;
        case "textarea":
          a = ne(e, a), s = ne(e, s), d = [];
          break;
        default:
          typeof a.onClick != "function" && typeof s.onClick == "function" && (e.onclick = ns);
      }
      Qt(o, s);
      var w;
      o = null;
      for (Q in a) if (!s.hasOwnProperty(Q) && a.hasOwnProperty(Q) && a[Q] != null) if (Q === "style") {
        var T = a[Q];
        for (w in T) T.hasOwnProperty(w) && (o || (o = {}), o[w] = "");
      } else Q !== "dangerouslySetInnerHTML" && Q !== "children" && Q !== "suppressContentEditableWarning" && Q !== "suppressHydrationWarning" && Q !== "autoFocus" && (u.hasOwnProperty(Q) ? d || (d = []) : (d = d || []).push(Q, null));
      for (Q in s) {
        var I = s[Q];
        if (T = a != null ? a[Q] : void 0, s.hasOwnProperty(Q) && I !== T && (I != null || T != null)) if (Q === "style") if (T) {
          for (w in T) !T.hasOwnProperty(w) || I && I.hasOwnProperty(w) || (o || (o = {}), o[w] = "");
          for (w in I) I.hasOwnProperty(w) && T[w] !== I[w] && (o || (o = {}), o[w] = I[w]);
        } else o || (d || (d = []), d.push(
          Q,
          o
        )), o = I;
        else Q === "dangerouslySetInnerHTML" ? (I = I ? I.__html : void 0, T = T ? T.__html : void 0, I != null && T !== I && (d = d || []).push(Q, I)) : Q === "children" ? typeof I != "string" && typeof I != "number" || (d = d || []).push(Q, "" + I) : Q !== "suppressContentEditableWarning" && Q !== "suppressHydrationWarning" && (u.hasOwnProperty(Q) ? (I != null && Q === "onScroll" && He("scroll", e), d || T === I || (d = [])) : (d = d || []).push(Q, I));
      }
      o && (d = d || []).push("style", o);
      var Q = d;
      (n.updateQueue = Q) && (n.flags |= 4);
    }
  }, dd = function(e, n, o, s) {
    o !== s && (n.flags |= 4);
  };
  function ei(e, n) {
    if (!Ve) switch (e.tailMode) {
      case "hidden":
        n = e.tail;
        for (var o = null; n !== null; ) n.alternate !== null && (o = n), n = n.sibling;
        o === null ? e.tail = null : o.sibling = null;
        break;
      case "collapsed":
        o = e.tail;
        for (var s = null; o !== null; ) o.alternate !== null && (s = o), o = o.sibling;
        s === null ? n || e.tail === null ? e.tail = null : e.tail.sibling = null : s.sibling = null;
    }
  }
  function gt(e) {
    var n = e.alternate !== null && e.alternate.child === e.child, o = 0, s = 0;
    if (n) for (var a = e.child; a !== null; ) o |= a.lanes | a.childLanes, s |= a.subtreeFlags & 14680064, s |= a.flags & 14680064, a.return = e, a = a.sibling;
    else for (a = e.child; a !== null; ) o |= a.lanes | a.childLanes, s |= a.subtreeFlags, s |= a.flags, a.return = e, a = a.sibling;
    return e.subtreeFlags |= s, e.childLanes = o, n;
  }
  function n0(e, n, o) {
    var s = n.pendingProps;
    switch (wu(n), n.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return gt(n), null;
      case 1:
        return _t(n.type) && os(), gt(n), null;
      case 3:
        return s = n.stateNode, eo(), Be(Et), Be(ht), zu(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (as(n) ? n.flags |= 4 : e === null || e.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, Zt !== null && (ua(Zt), Zt = null))), qu(e, n), gt(n), null;
      case 5:
        Lu(n);
        var a = gr(Qo.current);
        if (o = n.type, e !== null && n.stateNode != null) fd(e, n, o, s, a), e.ref !== n.ref && (n.flags |= 512, n.flags |= 2097152);
        else {
          if (!s) {
            if (n.stateNode === null) throw Error(i(166));
            return gt(n), null;
          }
          if (e = gr(dn.current), as(n)) {
            s = n.stateNode, o = n.type;
            var d = n.memoizedProps;
            switch (s[fn] = n, s[Uo] = d, e = (n.mode & 1) !== 0, o) {
              case "dialog":
                He("cancel", s), He("close", s);
                break;
              case "iframe":
              case "object":
              case "embed":
                He("load", s);
                break;
              case "video":
              case "audio":
                for (a = 0; a < Ho.length; a++) He(Ho[a], s);
                break;
              case "source":
                He("error", s);
                break;
              case "img":
              case "image":
              case "link":
                He(
                  "error",
                  s
                ), He("load", s);
                break;
              case "details":
                He("toggle", s);
                break;
              case "input":
                ze(s, d), He("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!d.multiple }, He("invalid", s);
                break;
              case "textarea":
                pe(s, d), He("invalid", s);
            }
            Qt(o, d), a = null;
            for (var w in d) if (d.hasOwnProperty(w)) {
              var T = d[w];
              w === "children" ? typeof T == "string" ? s.textContent !== T && (d.suppressHydrationWarning !== !0 && ts(s.textContent, T, e), a = ["children", T]) : typeof T == "number" && s.textContent !== "" + T && (d.suppressHydrationWarning !== !0 && ts(
                s.textContent,
                T,
                e
              ), a = ["children", "" + T]) : u.hasOwnProperty(w) && T != null && w === "onScroll" && He("scroll", s);
            }
            switch (o) {
              case "input":
                Pe(s), Kt(s, d, !0);
                break;
              case "textarea":
                Pe(s), Te(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof d.onClick == "function" && (s.onclick = ns);
            }
            s = a, n.updateQueue = s, s !== null && (n.flags |= 4);
          } else {
            w = a.nodeType === 9 ? a : a.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = $e(o)), e === "http://www.w3.org/1999/xhtml" ? o === "script" ? (e = w.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = w.createElement(o, { is: s.is }) : (e = w.createElement(o), o === "select" && (w = e, s.multiple ? w.multiple = !0 : s.size && (w.size = s.size))) : e = w.createElementNS(e, o), e[fn] = n, e[Uo] = s, cd(e, n, !1, !1), n.stateNode = e;
            e: {
              switch (w = ft(o, s), o) {
                case "dialog":
                  He("cancel", e), He("close", e), a = s;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  He("load", e), a = s;
                  break;
                case "video":
                case "audio":
                  for (a = 0; a < Ho.length; a++) He(Ho[a], e);
                  a = s;
                  break;
                case "source":
                  He("error", e), a = s;
                  break;
                case "img":
                case "image":
                case "link":
                  He(
                    "error",
                    e
                  ), He("load", e), a = s;
                  break;
                case "details":
                  He("toggle", e), a = s;
                  break;
                case "input":
                  ze(e, s), a = Se(e, s), He("invalid", e);
                  break;
                case "option":
                  a = s;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!s.multiple }, a = O({}, s, { value: void 0 }), He("invalid", e);
                  break;
                case "textarea":
                  pe(e, s), a = ne(e, s), He("invalid", e);
                  break;
                default:
                  a = s;
              }
              Qt(o, a), T = a;
              for (d in T) if (T.hasOwnProperty(d)) {
                var I = T[d];
                d === "style" ? It(e, I) : d === "dangerouslySetInnerHTML" ? (I = I ? I.__html : void 0, I != null && Lt(e, I)) : d === "children" ? typeof I == "string" ? (o !== "textarea" || I !== "") && nt(e, I) : typeof I == "number" && nt(e, "" + I) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (u.hasOwnProperty(d) ? I != null && d === "onScroll" && He("scroll", e) : I != null && S(e, d, I, w));
              }
              switch (o) {
                case "input":
                  Pe(e), Kt(e, s, !1);
                  break;
                case "textarea":
                  Pe(e), Te(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + se(s.value));
                  break;
                case "select":
                  e.multiple = !!s.multiple, d = s.value, d != null ? St(e, !!s.multiple, d, !1) : s.defaultValue != null && St(
                    e,
                    !!s.multiple,
                    s.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof a.onClick == "function" && (e.onclick = ns);
              }
              switch (o) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  s = !!s.autoFocus;
                  break e;
                case "img":
                  s = !0;
                  break e;
                default:
                  s = !1;
              }
            }
            s && (n.flags |= 4);
          }
          n.ref !== null && (n.flags |= 512, n.flags |= 2097152);
        }
        return gt(n), null;
      case 6:
        if (e && n.stateNode != null) dd(e, n, e.memoizedProps, s);
        else {
          if (typeof s != "string" && n.stateNode === null) throw Error(i(166));
          if (o = gr(Qo.current), gr(dn.current), as(n)) {
            if (s = n.stateNode, o = n.memoizedProps, s[fn] = n, (d = s.nodeValue !== o) && (e = $t, e !== null)) switch (e.tag) {
              case 3:
                ts(s.nodeValue, o, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && ts(s.nodeValue, o, (e.mode & 1) !== 0);
            }
            d && (n.flags |= 4);
          } else s = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(s), s[fn] = n, n.stateNode = s;
        }
        return gt(n), null;
      case 13:
        if (Be(Xe), s = n.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ve && Dt !== null && (n.mode & 1) !== 0 && (n.flags & 128) === 0) mf(), Gr(), n.flags |= 98560, d = !1;
          else if (d = as(n), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!d) throw Error(i(318));
              if (d = n.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(i(317));
              d[fn] = n;
            } else Gr(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            gt(n), d = !1;
          } else Zt !== null && (ua(Zt), Zt = null), d = !0;
          if (!d) return n.flags & 65536 ? n : null;
        }
        return (n.flags & 128) !== 0 ? (n.lanes = o, n) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (n.child.flags |= 8192, (n.mode & 1) !== 0 && (e === null || (Xe.current & 1) !== 0 ? it === 0 && (it = 3) : fa())), n.updateQueue !== null && (n.flags |= 4), gt(n), null);
      case 4:
        return eo(), qu(e, n), e === null && Bo(n.stateNode.containerInfo), gt(n), null;
      case 10:
        return Nu(n.type._context), gt(n), null;
      case 17:
        return _t(n.type) && os(), gt(n), null;
      case 19:
        if (Be(Xe), d = n.memoizedState, d === null) return gt(n), null;
        if (s = (n.flags & 128) !== 0, w = d.rendering, w === null) if (s) ei(d, !1);
        else {
          if (it !== 0 || e !== null && (e.flags & 128) !== 0) for (e = n.child; e !== null; ) {
            if (w = ms(e), w !== null) {
              for (n.flags |= 128, ei(d, !1), s = w.updateQueue, s !== null && (n.updateQueue = s, n.flags |= 4), n.subtreeFlags = 0, s = o, o = n.child; o !== null; ) d = o, e = s, d.flags &= 14680066, w = d.alternate, w === null ? (d.childLanes = 0, d.lanes = e, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = w.childLanes, d.lanes = w.lanes, d.child = w.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = w.memoizedProps, d.memoizedState = w.memoizedState, d.updateQueue = w.updateQueue, d.type = w.type, e = w.dependencies, d.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), o = o.sibling;
              return je(Xe, Xe.current & 1 | 2), n.child;
            }
            e = e.sibling;
          }
          d.tail !== null && Ye() > oo && (n.flags |= 128, s = !0, ei(d, !1), n.lanes = 4194304);
        }
        else {
          if (!s) if (e = ms(w), e !== null) {
            if (n.flags |= 128, s = !0, o = e.updateQueue, o !== null && (n.updateQueue = o, n.flags |= 4), ei(d, !0), d.tail === null && d.tailMode === "hidden" && !w.alternate && !Ve) return gt(n), null;
          } else 2 * Ye() - d.renderingStartTime > oo && o !== 1073741824 && (n.flags |= 128, s = !0, ei(d, !1), n.lanes = 4194304);
          d.isBackwards ? (w.sibling = n.child, n.child = w) : (o = d.last, o !== null ? o.sibling = w : n.child = w, d.last = w);
        }
        return d.tail !== null ? (n = d.tail, d.rendering = n, d.tail = n.sibling, d.renderingStartTime = Ye(), n.sibling = null, o = Xe.current, je(Xe, s ? o & 1 | 2 : o & 1), n) : (gt(n), null);
      case 22:
      case 23:
        return ca(), s = n.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (n.flags |= 8192), s && (n.mode & 1) !== 0 ? (Ot & 1073741824) !== 0 && (gt(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : gt(n), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(i(156, n.tag));
  }
  function r0(e, n) {
    switch (wu(n), n.tag) {
      case 1:
        return _t(n.type) && os(), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 3:
        return eo(), Be(Et), Be(ht), zu(), e = n.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (n.flags = e & -65537 | 128, n) : null;
      case 5:
        return Lu(n), null;
      case 13:
        if (Be(Xe), e = n.memoizedState, e !== null && e.dehydrated !== null) {
          if (n.alternate === null) throw Error(i(340));
          Gr();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 19:
        return Be(Xe), null;
      case 4:
        return eo(), null;
      case 10:
        return Nu(n.type._context), null;
      case 22:
      case 23:
        return ca(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ks = !1, yt = !1, o0 = typeof WeakSet == "function" ? WeakSet : Set, me = null;
  function no(e, n) {
    var o = e.ref;
    if (o !== null) if (typeof o == "function") try {
      o(null);
    } catch (s) {
      Ge(e, n, s);
    }
    else o.current = null;
  }
  function Zu(e, n, o) {
    try {
      o();
    } catch (s) {
      Ge(e, n, s);
    }
  }
  var pd = !1;
  function i0(e, n) {
    if (cu = Ui, e = Uc(), nu(e)) {
      if ("selectionStart" in e) var o = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        o = (o = e.ownerDocument) && o.defaultView || window;
        var s = o.getSelection && o.getSelection();
        if (s && s.rangeCount !== 0) {
          o = s.anchorNode;
          var a = s.anchorOffset, d = s.focusNode;
          s = s.focusOffset;
          try {
            o.nodeType, d.nodeType;
          } catch {
            o = null;
            break e;
          }
          var w = 0, T = -1, I = -1, Q = 0, ie = 0, le = e, re = null;
          t: for (; ; ) {
            for (var he; le !== o || a !== 0 && le.nodeType !== 3 || (T = w + a), le !== d || s !== 0 && le.nodeType !== 3 || (I = w + s), le.nodeType === 3 && (w += le.nodeValue.length), (he = le.firstChild) !== null; )
              re = le, le = he;
            for (; ; ) {
              if (le === e) break t;
              if (re === o && ++Q === a && (T = w), re === d && ++ie === s && (I = w), (he = le.nextSibling) !== null) break;
              le = re, re = le.parentNode;
            }
            le = he;
          }
          o = T === -1 || I === -1 ? null : { start: T, end: I };
        } else o = null;
      }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (fu = { focusedElem: e, selectionRange: o }, Ui = !1, me = n; me !== null; ) if (n = me, e = n.child, (n.subtreeFlags & 1028) !== 0 && e !== null) e.return = n, me = e;
    else for (; me !== null; ) {
      n = me;
      try {
        var ge = n.alternate;
        if ((n.flags & 1024) !== 0) switch (n.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (ge !== null) {
              var ye = ge.memoizedProps, qe = ge.memoizedState, U = n.stateNode, $ = U.getSnapshotBeforeUpdate(n.elementType === n.type ? ye : Jt(n.type, ye), qe);
              U.__reactInternalSnapshotBeforeUpdate = $;
            }
            break;
          case 3:
            var Y = n.stateNode.containerInfo;
            Y.nodeType === 1 ? Y.textContent = "" : Y.nodeType === 9 && Y.documentElement && Y.removeChild(Y.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(i(163));
        }
      } catch (ae) {
        Ge(n, n.return, ae);
      }
      if (e = n.sibling, e !== null) {
        e.return = n.return, me = e;
        break;
      }
      me = n.return;
    }
    return ge = pd, pd = !1, ge;
  }
  function ti(e, n, o) {
    var s = n.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var a = s = s.next;
      do {
        if ((a.tag & e) === e) {
          var d = a.destroy;
          a.destroy = void 0, d !== void 0 && Zu(n, o, d);
        }
        a = a.next;
      } while (a !== s);
    }
  }
  function Ns(e, n) {
    if (n = n.updateQueue, n = n !== null ? n.lastEffect : null, n !== null) {
      var o = n = n.next;
      do {
        if ((o.tag & e) === e) {
          var s = o.create;
          o.destroy = s();
        }
        o = o.next;
      } while (o !== n);
    }
  }
  function Ju(e) {
    var n = e.ref;
    if (n !== null) {
      var o = e.stateNode;
      switch (e.tag) {
        case 5:
          e = o;
          break;
        default:
          e = o;
      }
      typeof n == "function" ? n(e) : n.current = e;
    }
  }
  function hd(e) {
    var n = e.alternate;
    n !== null && (e.alternate = null, hd(n)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (n = e.stateNode, n !== null && (delete n[fn], delete n[Uo], delete n[mu], delete n[Hg], delete n[Bg])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function md(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function gd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || md(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ea(e, n, o) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, n ? o.nodeType === 8 ? o.parentNode.insertBefore(e, n) : o.insertBefore(e, n) : (o.nodeType === 8 ? (n = o.parentNode, n.insertBefore(e, o)) : (n = o, n.appendChild(e)), o = o._reactRootContainer, o != null || n.onclick !== null || (n.onclick = ns));
    else if (s !== 4 && (e = e.child, e !== null)) for (ea(e, n, o), e = e.sibling; e !== null; ) ea(e, n, o), e = e.sibling;
  }
  function ta(e, n, o) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, n ? o.insertBefore(e, n) : o.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (ta(e, n, o), e = e.sibling; e !== null; ) ta(e, n, o), e = e.sibling;
  }
  var dt = null, en = !1;
  function Kn(e, n, o) {
    for (o = o.child; o !== null; ) yd(e, n, o), o = o.sibling;
  }
  function yd(e, n, o) {
    if (Ht && typeof Ht.onCommitFiberUnmount == "function") try {
      Ht.onCommitFiberUnmount(ar, o);
    } catch {
    }
    switch (o.tag) {
      case 5:
        yt || no(o, n);
      case 6:
        var s = dt, a = en;
        dt = null, Kn(e, n, o), dt = s, en = a, dt !== null && (en ? (e = dt, o = o.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(o) : e.removeChild(o)) : dt.removeChild(o.stateNode));
        break;
      case 18:
        dt !== null && (en ? (e = dt, o = o.stateNode, e.nodeType === 8 ? hu(e.parentNode, o) : e.nodeType === 1 && hu(e, o), Ro(e)) : hu(dt, o.stateNode));
        break;
      case 4:
        s = dt, a = en, dt = o.stateNode.containerInfo, en = !0, Kn(e, n, o), dt = s, en = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!yt && (s = o.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          a = s = s.next;
          do {
            var d = a, w = d.destroy;
            d = d.tag, w !== void 0 && ((d & 2) !== 0 || (d & 4) !== 0) && Zu(o, n, w), a = a.next;
          } while (a !== s);
        }
        Kn(e, n, o);
        break;
      case 1:
        if (!yt && (no(o, n), s = o.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = o.memoizedProps, s.state = o.memoizedState, s.componentWillUnmount();
        } catch (T) {
          Ge(o, n, T);
        }
        Kn(e, n, o);
        break;
      case 21:
        Kn(e, n, o);
        break;
      case 22:
        o.mode & 1 ? (yt = (s = yt) || o.memoizedState !== null, Kn(e, n, o), yt = s) : Kn(e, n, o);
        break;
      default:
        Kn(e, n, o);
    }
  }
  function vd(e) {
    var n = e.updateQueue;
    if (n !== null) {
      e.updateQueue = null;
      var o = e.stateNode;
      o === null && (o = e.stateNode = new o0()), n.forEach(function(s) {
        var a = h0.bind(null, e, s);
        o.has(s) || (o.add(s), s.then(a, a));
      });
    }
  }
  function tn(e, n) {
    var o = n.deletions;
    if (o !== null) for (var s = 0; s < o.length; s++) {
      var a = o[s];
      try {
        var d = e, w = n, T = w;
        e: for (; T !== null; ) {
          switch (T.tag) {
            case 5:
              dt = T.stateNode, en = !1;
              break e;
            case 3:
              dt = T.stateNode.containerInfo, en = !0;
              break e;
            case 4:
              dt = T.stateNode.containerInfo, en = !0;
              break e;
          }
          T = T.return;
        }
        if (dt === null) throw Error(i(160));
        yd(d, w, a), dt = null, en = !1;
        var I = a.alternate;
        I !== null && (I.return = null), a.return = null;
      } catch (Q) {
        Ge(a, n, Q);
      }
    }
    if (n.subtreeFlags & 12854) for (n = n.child; n !== null; ) wd(n, e), n = n.sibling;
  }
  function wd(e, n) {
    var o = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (tn(n, e), hn(e), s & 4) {
          try {
            ti(3, e, e.return), Ns(3, e);
          } catch (ye) {
            Ge(e, e.return, ye);
          }
          try {
            ti(5, e, e.return);
          } catch (ye) {
            Ge(e, e.return, ye);
          }
        }
        break;
      case 1:
        tn(n, e), hn(e), s & 512 && o !== null && no(o, o.return);
        break;
      case 5:
        if (tn(n, e), hn(e), s & 512 && o !== null && no(o, o.return), e.flags & 32) {
          var a = e.stateNode;
          try {
            nt(a, "");
          } catch (ye) {
            Ge(e, e.return, ye);
          }
        }
        if (s & 4 && (a = e.stateNode, a != null)) {
          var d = e.memoizedProps, w = o !== null ? o.memoizedProps : d, T = e.type, I = e.updateQueue;
          if (e.updateQueue = null, I !== null) try {
            T === "input" && d.type === "radio" && d.name != null && Fe(a, d), ft(T, w);
            var Q = ft(T, d);
            for (w = 0; w < I.length; w += 2) {
              var ie = I[w], le = I[w + 1];
              ie === "style" ? It(a, le) : ie === "dangerouslySetInnerHTML" ? Lt(a, le) : ie === "children" ? nt(a, le) : S(a, ie, le, Q);
            }
            switch (T) {
              case "input":
                vt(a, d);
                break;
              case "textarea":
                Me(a, d);
                break;
              case "select":
                var re = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!d.multiple;
                var he = d.value;
                he != null ? St(a, !!d.multiple, he, !1) : re !== !!d.multiple && (d.defaultValue != null ? St(
                  a,
                  !!d.multiple,
                  d.defaultValue,
                  !0
                ) : St(a, !!d.multiple, d.multiple ? [] : "", !1));
            }
            a[Uo] = d;
          } catch (ye) {
            Ge(e, e.return, ye);
          }
        }
        break;
      case 6:
        if (tn(n, e), hn(e), s & 4) {
          if (e.stateNode === null) throw Error(i(162));
          a = e.stateNode, d = e.memoizedProps;
          try {
            a.nodeValue = d;
          } catch (ye) {
            Ge(e, e.return, ye);
          }
        }
        break;
      case 3:
        if (tn(n, e), hn(e), s & 4 && o !== null && o.memoizedState.isDehydrated) try {
          Ro(n.containerInfo);
        } catch (ye) {
          Ge(e, e.return, ye);
        }
        break;
      case 4:
        tn(n, e), hn(e);
        break;
      case 13:
        tn(n, e), hn(e), a = e.child, a.flags & 8192 && (d = a.memoizedState !== null, a.stateNode.isHidden = d, !d || a.alternate !== null && a.alternate.memoizedState !== null || (oa = Ye())), s & 4 && vd(e);
        break;
      case 22:
        if (ie = o !== null && o.memoizedState !== null, e.mode & 1 ? (yt = (Q = yt) || ie, tn(n, e), yt = Q) : tn(n, e), hn(e), s & 8192) {
          if (Q = e.memoizedState !== null, (e.stateNode.isHidden = Q) && !ie && (e.mode & 1) !== 0) for (me = e, ie = e.child; ie !== null; ) {
            for (le = me = ie; me !== null; ) {
              switch (re = me, he = re.child, re.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ti(4, re, re.return);
                  break;
                case 1:
                  no(re, re.return);
                  var ge = re.stateNode;
                  if (typeof ge.componentWillUnmount == "function") {
                    s = re, o = re.return;
                    try {
                      n = s, ge.props = n.memoizedProps, ge.state = n.memoizedState, ge.componentWillUnmount();
                    } catch (ye) {
                      Ge(s, o, ye);
                    }
                  }
                  break;
                case 5:
                  no(re, re.return);
                  break;
                case 22:
                  if (re.memoizedState !== null) {
                    Ed(le);
                    continue;
                  }
              }
              he !== null ? (he.return = re, me = he) : Ed(le);
            }
            ie = ie.sibling;
          }
          e: for (ie = null, le = e; ; ) {
            if (le.tag === 5) {
              if (ie === null) {
                ie = le;
                try {
                  a = le.stateNode, Q ? (d = a.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (T = le.stateNode, I = le.memoizedProps.style, w = I != null && I.hasOwnProperty("display") ? I.display : null, T.style.display = un("display", w));
                } catch (ye) {
                  Ge(e, e.return, ye);
                }
              }
            } else if (le.tag === 6) {
              if (ie === null) try {
                le.stateNode.nodeValue = Q ? "" : le.memoizedProps;
              } catch (ye) {
                Ge(e, e.return, ye);
              }
            } else if ((le.tag !== 22 && le.tag !== 23 || le.memoizedState === null || le === e) && le.child !== null) {
              le.child.return = le, le = le.child;
              continue;
            }
            if (le === e) break e;
            for (; le.sibling === null; ) {
              if (le.return === null || le.return === e) break e;
              ie === le && (ie = null), le = le.return;
            }
            ie === le && (ie = null), le.sibling.return = le.return, le = le.sibling;
          }
        }
        break;
      case 19:
        tn(n, e), hn(e), s & 4 && vd(e);
        break;
      case 21:
        break;
      default:
        tn(
          n,
          e
        ), hn(e);
    }
  }
  function hn(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        e: {
          for (var o = e.return; o !== null; ) {
            if (md(o)) {
              var s = o;
              break e;
            }
            o = o.return;
          }
          throw Error(i(160));
        }
        switch (s.tag) {
          case 5:
            var a = s.stateNode;
            s.flags & 32 && (nt(a, ""), s.flags &= -33);
            var d = gd(e);
            ta(e, d, a);
            break;
          case 3:
          case 4:
            var w = s.stateNode.containerInfo, T = gd(e);
            ea(e, T, w);
            break;
          default:
            throw Error(i(161));
        }
      } catch (I) {
        Ge(e, e.return, I);
      }
      e.flags &= -3;
    }
    n & 4096 && (e.flags &= -4097);
  }
  function s0(e, n, o) {
    me = e, xd(e);
  }
  function xd(e, n, o) {
    for (var s = (e.mode & 1) !== 0; me !== null; ) {
      var a = me, d = a.child;
      if (a.tag === 22 && s) {
        var w = a.memoizedState !== null || ks;
        if (!w) {
          var T = a.alternate, I = T !== null && T.memoizedState !== null || yt;
          T = ks;
          var Q = yt;
          if (ks = w, (yt = I) && !Q) for (me = a; me !== null; ) w = me, I = w.child, w.tag === 22 && w.memoizedState !== null ? _d(a) : I !== null ? (I.return = w, me = I) : _d(a);
          for (; d !== null; ) me = d, xd(d), d = d.sibling;
          me = a, ks = T, yt = Q;
        }
        Sd(e);
      } else (a.subtreeFlags & 8772) !== 0 && d !== null ? (d.return = a, me = d) : Sd(e);
    }
  }
  function Sd(e) {
    for (; me !== null; ) {
      var n = me;
      if ((n.flags & 8772) !== 0) {
        var o = n.alternate;
        try {
          if ((n.flags & 8772) !== 0) switch (n.tag) {
            case 0:
            case 11:
            case 15:
              yt || Ns(5, n);
              break;
            case 1:
              var s = n.stateNode;
              if (n.flags & 4 && !yt) if (o === null) s.componentDidMount();
              else {
                var a = n.elementType === n.type ? o.memoizedProps : Jt(n.type, o.memoizedProps);
                s.componentDidUpdate(a, o.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var d = n.updateQueue;
              d !== null && Ef(n, d, s);
              break;
            case 3:
              var w = n.updateQueue;
              if (w !== null) {
                if (o = null, n.child !== null) switch (n.child.tag) {
                  case 5:
                    o = n.child.stateNode;
                    break;
                  case 1:
                    o = n.child.stateNode;
                }
                Ef(n, w, o);
              }
              break;
            case 5:
              var T = n.stateNode;
              if (o === null && n.flags & 4) {
                o = T;
                var I = n.memoizedProps;
                switch (n.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    I.autoFocus && o.focus();
                    break;
                  case "img":
                    I.src && (o.src = I.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (n.memoizedState === null) {
                var Q = n.alternate;
                if (Q !== null) {
                  var ie = Q.memoizedState;
                  if (ie !== null) {
                    var le = ie.dehydrated;
                    le !== null && Ro(le);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(i(163));
          }
          yt || n.flags & 512 && Ju(n);
        } catch (re) {
          Ge(n, n.return, re);
        }
      }
      if (n === e) {
        me = null;
        break;
      }
      if (o = n.sibling, o !== null) {
        o.return = n.return, me = o;
        break;
      }
      me = n.return;
    }
  }
  function Ed(e) {
    for (; me !== null; ) {
      var n = me;
      if (n === e) {
        me = null;
        break;
      }
      var o = n.sibling;
      if (o !== null) {
        o.return = n.return, me = o;
        break;
      }
      me = n.return;
    }
  }
  function _d(e) {
    for (; me !== null; ) {
      var n = me;
      try {
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            var o = n.return;
            try {
              Ns(4, n);
            } catch (I) {
              Ge(n, o, I);
            }
            break;
          case 1:
            var s = n.stateNode;
            if (typeof s.componentDidMount == "function") {
              var a = n.return;
              try {
                s.componentDidMount();
              } catch (I) {
                Ge(n, a, I);
              }
            }
            var d = n.return;
            try {
              Ju(n);
            } catch (I) {
              Ge(n, d, I);
            }
            break;
          case 5:
            var w = n.return;
            try {
              Ju(n);
            } catch (I) {
              Ge(n, w, I);
            }
        }
      } catch (I) {
        Ge(n, n.return, I);
      }
      if (n === e) {
        me = null;
        break;
      }
      var T = n.sibling;
      if (T !== null) {
        T.return = n.return, me = T;
        break;
      }
      me = n.return;
    }
  }
  var l0 = Math.ceil, Cs = P.ReactCurrentDispatcher, na = P.ReactCurrentOwner, Yt = P.ReactCurrentBatchConfig, Re = 0, at = null, et = null, pt = 0, Ot = 0, ro = Vn(0), it = 0, ni = null, vr = 0, Ms = 0, ra = 0, ri = null, Nt = null, oa = 0, oo = 1 / 0, Mn = null, Ps = !1, ia = null, Qn = null, Ts = !1, Gn = null, Ls = 0, oi = 0, sa = null, Is = -1, zs = 0;
  function xt() {
    return (Re & 6) !== 0 ? Ye() : Is !== -1 ? Is : Is = Ye();
  }
  function qn(e) {
    return (e.mode & 1) === 0 ? 1 : (Re & 2) !== 0 && pt !== 0 ? pt & -pt : Ug.transition !== null ? (zs === 0 && (zs = Hi()), zs) : (e = De, e !== 0 || (e = window.event, e = e === void 0 ? 16 : kc(e.type)), e);
  }
  function nn(e, n, o, s) {
    if (50 < oi) throw oi = 0, sa = null, Error(i(185));
    $n(e, o, s), ((Re & 2) === 0 || e !== at) && (e === at && ((Re & 2) === 0 && (Ms |= o), it === 4 && Zn(e, pt)), Ct(e, s), o === 1 && Re === 0 && (n.mode & 1) === 0 && (oo = Ye() + 500, ss && Wn()));
  }
  function Ct(e, n) {
    var o = e.callbackNode;
    Hl(e, n);
    var s = Or(e, e === at ? pt : 0);
    if (s === 0) o !== null && Oi(o), e.callbackNode = null, e.callbackPriority = 0;
    else if (n = s & -s, e.callbackPriority !== n) {
      if (o != null && Oi(o), n === 1) e.tag === 0 ? Vg(Nd.bind(null, e)) : cf(Nd.bind(null, e)), jg(function() {
        (Re & 6) === 0 && Wn();
      }), o = null;
      else {
        switch (gc(s)) {
          case 1:
            o = Mo;
            break;
          case 4:
            o = ji;
            break;
          case 16:
            o = Ar;
            break;
          case 536870912:
            o = bi;
            break;
          default:
            o = Ar;
        }
        o = Rd(o, kd.bind(null, e));
      }
      e.callbackPriority = n, e.callbackNode = o;
    }
  }
  function kd(e, n) {
    if (Is = -1, zs = 0, (Re & 6) !== 0) throw Error(i(327));
    var o = e.callbackNode;
    if (io() && e.callbackNode !== o) return null;
    var s = Or(e, e === at ? pt : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || n) n = Rs(e, s);
    else {
      n = s;
      var a = Re;
      Re |= 2;
      var d = Md();
      (at !== e || pt !== n) && (Mn = null, oo = Ye() + 500, xr(e, n));
      do
        try {
          c0();
          break;
        } catch (T) {
          Cd(e, T);
        }
      while (!0);
      ku(), Cs.current = d, Re = a, et !== null ? n = 0 : (at = null, pt = 0, n = it);
    }
    if (n !== 0) {
      if (n === 2 && (a = cr(e), a !== 0 && (s = a, n = la(e, a))), n === 1) throw o = ni, xr(e, 0), Zn(e, s), Ct(e, Ye()), o;
      if (n === 6) Zn(e, s);
      else {
        if (a = e.current.alternate, (s & 30) === 0 && !u0(a) && (n = Rs(e, s), n === 2 && (d = cr(e), d !== 0 && (s = d, n = la(e, d))), n === 1)) throw o = ni, xr(e, 0), Zn(e, s), Ct(e, Ye()), o;
        switch (e.finishedWork = a, e.finishedLanes = s, n) {
          case 0:
          case 1:
            throw Error(i(345));
          case 2:
            Sr(e, Nt, Mn);
            break;
          case 3:
            if (Zn(e, s), (s & 130023424) === s && (n = oa + 500 - Ye(), 10 < n)) {
              if (Or(e, 0) !== 0) break;
              if (a = e.suspendedLanes, (a & s) !== s) {
                xt(), e.pingedLanes |= e.suspendedLanes & a;
                break;
              }
              e.timeoutHandle = pu(Sr.bind(null, e, Nt, Mn), n);
              break;
            }
            Sr(e, Nt, Mn);
            break;
          case 4:
            if (Zn(e, s), (s & 4194240) === s) break;
            for (n = e.eventTimes, a = -1; 0 < s; ) {
              var w = 31 - Rt(s);
              d = 1 << w, w = n[w], w > a && (a = w), s &= ~d;
            }
            if (s = a, s = Ye() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * l0(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = pu(Sr.bind(null, e, Nt, Mn), s);
              break;
            }
            Sr(e, Nt, Mn);
            break;
          case 5:
            Sr(e, Nt, Mn);
            break;
          default:
            throw Error(i(329));
        }
      }
    }
    return Ct(e, Ye()), e.callbackNode === o ? kd.bind(null, e) : null;
  }
  function la(e, n) {
    var o = ri;
    return e.current.memoizedState.isDehydrated && (xr(e, n).flags |= 256), e = Rs(e, n), e !== 2 && (n = Nt, Nt = o, n !== null && ua(n)), e;
  }
  function ua(e) {
    Nt === null ? Nt = e : Nt.push.apply(Nt, e);
  }
  function u0(e) {
    for (var n = e; ; ) {
      if (n.flags & 16384) {
        var o = n.updateQueue;
        if (o !== null && (o = o.stores, o !== null)) for (var s = 0; s < o.length; s++) {
          var a = o[s], d = a.getSnapshot;
          a = a.value;
          try {
            if (!qt(d(), a)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (o = n.child, n.subtreeFlags & 16384 && o !== null) o.return = n, n = o;
      else {
        if (n === e) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === e) return !0;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
    }
    return !0;
  }
  function Zn(e, n) {
    for (n &= ~ra, n &= ~Ms, e.suspendedLanes |= n, e.pingedLanes &= ~n, e = e.expirationTimes; 0 < n; ) {
      var o = 31 - Rt(n), s = 1 << o;
      e[o] = -1, n &= ~s;
    }
  }
  function Nd(e) {
    if ((Re & 6) !== 0) throw Error(i(327));
    io();
    var n = Or(e, 0);
    if ((n & 1) === 0) return Ct(e, Ye()), null;
    var o = Rs(e, n);
    if (e.tag !== 0 && o === 2) {
      var s = cr(e);
      s !== 0 && (n = s, o = la(e, s));
    }
    if (o === 1) throw o = ni, xr(e, 0), Zn(e, n), Ct(e, Ye()), o;
    if (o === 6) throw Error(i(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = n, Sr(e, Nt, Mn), Ct(e, Ye()), null;
  }
  function aa(e, n) {
    var o = Re;
    Re |= 1;
    try {
      return e(n);
    } finally {
      Re = o, Re === 0 && (oo = Ye() + 500, ss && Wn());
    }
  }
  function wr(e) {
    Gn !== null && Gn.tag === 0 && (Re & 6) === 0 && io();
    var n = Re;
    Re |= 1;
    var o = Yt.transition, s = De;
    try {
      if (Yt.transition = null, De = 1, e) return e();
    } finally {
      De = s, Yt.transition = o, Re = n, (Re & 6) === 0 && Wn();
    }
  }
  function ca() {
    Ot = ro.current, Be(ro);
  }
  function xr(e, n) {
    e.finishedWork = null, e.finishedLanes = 0;
    var o = e.timeoutHandle;
    if (o !== -1 && (e.timeoutHandle = -1, Fg(o)), et !== null) for (o = et.return; o !== null; ) {
      var s = o;
      switch (wu(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && os();
          break;
        case 3:
          eo(), Be(Et), Be(ht), zu();
          break;
        case 5:
          Lu(s);
          break;
        case 4:
          eo();
          break;
        case 13:
          Be(Xe);
          break;
        case 19:
          Be(Xe);
          break;
        case 10:
          Nu(s.type._context);
          break;
        case 22:
        case 23:
          ca();
      }
      o = o.return;
    }
    if (at = e, et = e = Jn(e.current, null), pt = Ot = n, it = 0, ni = null, ra = Ms = vr = 0, Nt = ri = null, mr !== null) {
      for (n = 0; n < mr.length; n++) if (o = mr[n], s = o.interleaved, s !== null) {
        o.interleaved = null;
        var a = s.next, d = o.pending;
        if (d !== null) {
          var w = d.next;
          d.next = a, s.next = w;
        }
        o.pending = s;
      }
      mr = null;
    }
    return e;
  }
  function Cd(e, n) {
    do {
      var o = et;
      try {
        if (ku(), gs.current = xs, ys) {
          for (var s = Ke.memoizedState; s !== null; ) {
            var a = s.queue;
            a !== null && (a.pending = null), s = s.next;
          }
          ys = !1;
        }
        if (yr = 0, ut = ot = Ke = null, Go = !1, qo = 0, na.current = null, o === null || o.return === null) {
          it = 1, ni = n, et = null;
          break;
        }
        e: {
          var d = e, w = o.return, T = o, I = n;
          if (n = pt, T.flags |= 32768, I !== null && typeof I == "object" && typeof I.then == "function") {
            var Q = I, ie = T, le = ie.tag;
            if ((ie.mode & 1) === 0 && (le === 0 || le === 11 || le === 15)) {
              var re = ie.alternate;
              re ? (ie.updateQueue = re.updateQueue, ie.memoizedState = re.memoizedState, ie.lanes = re.lanes) : (ie.updateQueue = null, ie.memoizedState = null);
            }
            var he = qf(w);
            if (he !== null) {
              he.flags &= -257, Zf(he, w, T, d, n), he.mode & 1 && Gf(d, Q, n), n = he, I = Q;
              var ge = n.updateQueue;
              if (ge === null) {
                var ye = /* @__PURE__ */ new Set();
                ye.add(I), n.updateQueue = ye;
              } else ge.add(I);
              break e;
            } else {
              if ((n & 1) === 0) {
                Gf(d, Q, n), fa();
                break e;
              }
              I = Error(i(426));
            }
          } else if (Ve && T.mode & 1) {
            var qe = qf(w);
            if (qe !== null) {
              (qe.flags & 65536) === 0 && (qe.flags |= 256), Zf(qe, w, T, d, n), Eu(to(I, T));
              break e;
            }
          }
          d = I = to(I, T), it !== 4 && (it = 2), ri === null ? ri = [d] : ri.push(d), d = w;
          do {
            switch (d.tag) {
              case 3:
                d.flags |= 65536, n &= -n, d.lanes |= n;
                var U = Kf(d, I, n);
                Sf(d, U);
                break e;
              case 1:
                T = I;
                var $ = d.type, Y = d.stateNode;
                if ((d.flags & 128) === 0 && (typeof $.getDerivedStateFromError == "function" || Y !== null && typeof Y.componentDidCatch == "function" && (Qn === null || !Qn.has(Y)))) {
                  d.flags |= 65536, n &= -n, d.lanes |= n;
                  var ae = Qf(d, T, n);
                  Sf(d, ae);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        Td(o);
      } catch (ve) {
        n = ve, et === o && o !== null && (et = o = o.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Md() {
    var e = Cs.current;
    return Cs.current = xs, e === null ? xs : e;
  }
  function fa() {
    (it === 0 || it === 3 || it === 2) && (it = 4), at === null || (vr & 268435455) === 0 && (Ms & 268435455) === 0 || Zn(at, pt);
  }
  function Rs(e, n) {
    var o = Re;
    Re |= 2;
    var s = Md();
    (at !== e || pt !== n) && (Mn = null, xr(e, n));
    do
      try {
        a0();
        break;
      } catch (a) {
        Cd(e, a);
      }
    while (!0);
    if (ku(), Re = o, Cs.current = s, et !== null) throw Error(i(261));
    return at = null, pt = 0, it;
  }
  function a0() {
    for (; et !== null; ) Pd(et);
  }
  function c0() {
    for (; et !== null && !Rl(); ) Pd(et);
  }
  function Pd(e) {
    var n = zd(e.alternate, e, Ot);
    e.memoizedProps = e.pendingProps, n === null ? Td(e) : et = n, na.current = null;
  }
  function Td(e) {
    var n = e;
    do {
      var o = n.alternate;
      if (e = n.return, (n.flags & 32768) === 0) {
        if (o = n0(o, n, Ot), o !== null) {
          et = o;
          return;
        }
      } else {
        if (o = r0(o, n), o !== null) {
          o.flags &= 32767, et = o;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          it = 6, et = null;
          return;
        }
      }
      if (n = n.sibling, n !== null) {
        et = n;
        return;
      }
      et = n = e;
    } while (n !== null);
    it === 0 && (it = 5);
  }
  function Sr(e, n, o) {
    var s = De, a = Yt.transition;
    try {
      Yt.transition = null, De = 1, f0(e, n, o, s);
    } finally {
      Yt.transition = a, De = s;
    }
    return null;
  }
  function f0(e, n, o, s) {
    do
      io();
    while (Gn !== null);
    if ((Re & 6) !== 0) throw Error(i(327));
    o = e.finishedWork;
    var a = e.finishedLanes;
    if (o === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, o === e.current) throw Error(i(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var d = o.lanes | o.childLanes;
    if (Wm(e, d), e === at && (et = at = null, pt = 0), (o.subtreeFlags & 2064) === 0 && (o.flags & 2064) === 0 || Ts || (Ts = !0, Rd(Ar, function() {
      return io(), null;
    })), d = (o.flags & 15990) !== 0, (o.subtreeFlags & 15990) !== 0 || d) {
      d = Yt.transition, Yt.transition = null;
      var w = De;
      De = 1;
      var T = Re;
      Re |= 4, na.current = null, i0(e, o), wd(o, e), Ig(fu), Ui = !!cu, fu = cu = null, e.current = o, s0(o), Fi(), Re = T, De = w, Yt.transition = d;
    } else e.current = o;
    if (Ts && (Ts = !1, Gn = e, Ls = a), d = e.pendingLanes, d === 0 && (Qn = null), Dl(o.stateNode), Ct(e, Ye()), n !== null) for (s = e.onRecoverableError, o = 0; o < n.length; o++) a = n[o], s(a.value, { componentStack: a.stack, digest: a.digest });
    if (Ps) throw Ps = !1, e = ia, ia = null, e;
    return (Ls & 1) !== 0 && e.tag !== 0 && io(), d = e.pendingLanes, (d & 1) !== 0 ? e === sa ? oi++ : (oi = 0, sa = e) : oi = 0, Wn(), null;
  }
  function io() {
    if (Gn !== null) {
      var e = gc(Ls), n = Yt.transition, o = De;
      try {
        if (Yt.transition = null, De = 16 > e ? 16 : e, Gn === null) var s = !1;
        else {
          if (e = Gn, Gn = null, Ls = 0, (Re & 6) !== 0) throw Error(i(331));
          var a = Re;
          for (Re |= 4, me = e.current; me !== null; ) {
            var d = me, w = d.child;
            if ((me.flags & 16) !== 0) {
              var T = d.deletions;
              if (T !== null) {
                for (var I = 0; I < T.length; I++) {
                  var Q = T[I];
                  for (me = Q; me !== null; ) {
                    var ie = me;
                    switch (ie.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ti(8, ie, d);
                    }
                    var le = ie.child;
                    if (le !== null) le.return = ie, me = le;
                    else for (; me !== null; ) {
                      ie = me;
                      var re = ie.sibling, he = ie.return;
                      if (hd(ie), ie === Q) {
                        me = null;
                        break;
                      }
                      if (re !== null) {
                        re.return = he, me = re;
                        break;
                      }
                      me = he;
                    }
                  }
                }
                var ge = d.alternate;
                if (ge !== null) {
                  var ye = ge.child;
                  if (ye !== null) {
                    ge.child = null;
                    do {
                      var qe = ye.sibling;
                      ye.sibling = null, ye = qe;
                    } while (ye !== null);
                  }
                }
                me = d;
              }
            }
            if ((d.subtreeFlags & 2064) !== 0 && w !== null) w.return = d, me = w;
            else e: for (; me !== null; ) {
              if (d = me, (d.flags & 2048) !== 0) switch (d.tag) {
                case 0:
                case 11:
                case 15:
                  ti(9, d, d.return);
              }
              var U = d.sibling;
              if (U !== null) {
                U.return = d.return, me = U;
                break e;
              }
              me = d.return;
            }
          }
          var $ = e.current;
          for (me = $; me !== null; ) {
            w = me;
            var Y = w.child;
            if ((w.subtreeFlags & 2064) !== 0 && Y !== null) Y.return = w, me = Y;
            else e: for (w = $; me !== null; ) {
              if (T = me, (T.flags & 2048) !== 0) try {
                switch (T.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ns(9, T);
                }
              } catch (ve) {
                Ge(T, T.return, ve);
              }
              if (T === w) {
                me = null;
                break e;
              }
              var ae = T.sibling;
              if (ae !== null) {
                ae.return = T.return, me = ae;
                break e;
              }
              me = T.return;
            }
          }
          if (Re = a, Wn(), Ht && typeof Ht.onPostCommitFiberRoot == "function") try {
            Ht.onPostCommitFiberRoot(ar, e);
          } catch {
          }
          s = !0;
        }
        return s;
      } finally {
        De = o, Yt.transition = n;
      }
    }
    return !1;
  }
  function Ld(e, n, o) {
    n = to(o, n), n = Kf(e, n, 1), e = Xn(e, n, 1), n = xt(), e !== null && ($n(e, 1, n), Ct(e, n));
  }
  function Ge(e, n, o) {
    if (e.tag === 3) Ld(e, e, o);
    else for (; n !== null; ) {
      if (n.tag === 3) {
        Ld(n, e, o);
        break;
      } else if (n.tag === 1) {
        var s = n.stateNode;
        if (typeof n.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (Qn === null || !Qn.has(s))) {
          e = to(o, e), e = Qf(n, e, 1), n = Xn(n, e, 1), e = xt(), n !== null && ($n(n, 1, e), Ct(n, e));
          break;
        }
      }
      n = n.return;
    }
  }
  function d0(e, n, o) {
    var s = e.pingCache;
    s !== null && s.delete(n), n = xt(), e.pingedLanes |= e.suspendedLanes & o, at === e && (pt & o) === o && (it === 4 || it === 3 && (pt & 130023424) === pt && 500 > Ye() - oa ? xr(e, 0) : ra |= o), Ct(e, n);
  }
  function Id(e, n) {
    n === 0 && ((e.mode & 1) === 0 ? n = 1 : (n = Dr, Dr <<= 1, (Dr & 130023424) === 0 && (Dr = 4194304)));
    var o = xt();
    e = kn(e, n), e !== null && ($n(e, n, o), Ct(e, o));
  }
  function p0(e) {
    var n = e.memoizedState, o = 0;
    n !== null && (o = n.retryLane), Id(e, o);
  }
  function h0(e, n) {
    var o = 0;
    switch (e.tag) {
      case 13:
        var s = e.stateNode, a = e.memoizedState;
        a !== null && (o = a.retryLane);
        break;
      case 19:
        s = e.stateNode;
        break;
      default:
        throw Error(i(314));
    }
    s !== null && s.delete(n), Id(e, o);
  }
  var zd;
  zd = function(e, n, o) {
    if (e !== null) if (e.memoizedProps !== n.pendingProps || Et.current) kt = !0;
    else {
      if ((e.lanes & o) === 0 && (n.flags & 128) === 0) return kt = !1, t0(e, n, o);
      kt = (e.flags & 131072) !== 0;
    }
    else kt = !1, Ve && (n.flags & 1048576) !== 0 && ff(n, us, n.index);
    switch (n.lanes = 0, n.tag) {
      case 2:
        var s = n.type;
        _s(e, n), e = n.pendingProps;
        var a = Xr(n, ht.current);
        Jr(n, o), a = $u(null, n, s, e, a, o);
        var d = Du();
        return n.flags |= 1, typeof a == "object" && a !== null && typeof a.render == "function" && a.$$typeof === void 0 ? (n.tag = 1, n.memoizedState = null, n.updateQueue = null, _t(s) ? (d = !0, is(n)) : d = !1, n.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, Pu(n), a.updater = Ss, n.stateNode = a, a._reactInternals = n, Bu(n, s, e, o), n = Yu(null, n, s, !0, d, o)) : (n.tag = 0, Ve && d && vu(n), wt(null, n, a, o), n = n.child), n;
      case 16:
        s = n.elementType;
        e: {
          switch (_s(e, n), e = n.pendingProps, a = s._init, s = a(s._payload), n.type = s, a = n.tag = g0(s), e = Jt(s, e), a) {
            case 0:
              n = Wu(null, n, s, e, o);
              break e;
            case 1:
              n = od(null, n, s, e, o);
              break e;
            case 11:
              n = Jf(null, n, s, e, o);
              break e;
            case 14:
              n = ed(null, n, s, Jt(s.type, e), o);
              break e;
          }
          throw Error(i(
            306,
            s,
            ""
          ));
        }
        return n;
      case 0:
        return s = n.type, a = n.pendingProps, a = n.elementType === s ? a : Jt(s, a), Wu(e, n, s, a, o);
      case 1:
        return s = n.type, a = n.pendingProps, a = n.elementType === s ? a : Jt(s, a), od(e, n, s, a, o);
      case 3:
        e: {
          if (id(n), e === null) throw Error(i(387));
          s = n.pendingProps, d = n.memoizedState, a = d.element, xf(e, n), hs(n, s, null, o);
          var w = n.memoizedState;
          if (s = w.element, d.isDehydrated) if (d = { element: s, isDehydrated: !1, cache: w.cache, pendingSuspenseBoundaries: w.pendingSuspenseBoundaries, transitions: w.transitions }, n.updateQueue.baseState = d, n.memoizedState = d, n.flags & 256) {
            a = to(Error(i(423)), n), n = sd(e, n, s, o, a);
            break e;
          } else if (s !== a) {
            a = to(Error(i(424)), n), n = sd(e, n, s, o, a);
            break e;
          } else for (Dt = Bn(n.stateNode.containerInfo.firstChild), $t = n, Ve = !0, Zt = null, o = vf(n, null, s, o), n.child = o; o; ) o.flags = o.flags & -3 | 4096, o = o.sibling;
          else {
            if (Gr(), s === a) {
              n = Cn(e, n, o);
              break e;
            }
            wt(e, n, s, o);
          }
          n = n.child;
        }
        return n;
      case 5:
        return _f(n), e === null && Su(n), s = n.type, a = n.pendingProps, d = e !== null ? e.memoizedProps : null, w = a.children, du(s, a) ? w = null : d !== null && du(s, d) && (n.flags |= 32), rd(e, n), wt(e, n, w, o), n.child;
      case 6:
        return e === null && Su(n), null;
      case 13:
        return ld(e, n, o);
      case 4:
        return Tu(n, n.stateNode.containerInfo), s = n.pendingProps, e === null ? n.child = qr(n, null, s, o) : wt(e, n, s, o), n.child;
      case 11:
        return s = n.type, a = n.pendingProps, a = n.elementType === s ? a : Jt(s, a), Jf(e, n, s, a, o);
      case 7:
        return wt(e, n, n.pendingProps, o), n.child;
      case 8:
        return wt(e, n, n.pendingProps.children, o), n.child;
      case 12:
        return wt(e, n, n.pendingProps.children, o), n.child;
      case 10:
        e: {
          if (s = n.type._context, a = n.pendingProps, d = n.memoizedProps, w = a.value, je(fs, s._currentValue), s._currentValue = w, d !== null) if (qt(d.value, w)) {
            if (d.children === a.children && !Et.current) {
              n = Cn(e, n, o);
              break e;
            }
          } else for (d = n.child, d !== null && (d.return = n); d !== null; ) {
            var T = d.dependencies;
            if (T !== null) {
              w = d.child;
              for (var I = T.firstContext; I !== null; ) {
                if (I.context === s) {
                  if (d.tag === 1) {
                    I = Nn(-1, o & -o), I.tag = 2;
                    var Q = d.updateQueue;
                    if (Q !== null) {
                      Q = Q.shared;
                      var ie = Q.pending;
                      ie === null ? I.next = I : (I.next = ie.next, ie.next = I), Q.pending = I;
                    }
                  }
                  d.lanes |= o, I = d.alternate, I !== null && (I.lanes |= o), Cu(
                    d.return,
                    o,
                    n
                  ), T.lanes |= o;
                  break;
                }
                I = I.next;
              }
            } else if (d.tag === 10) w = d.type === n.type ? null : d.child;
            else if (d.tag === 18) {
              if (w = d.return, w === null) throw Error(i(341));
              w.lanes |= o, T = w.alternate, T !== null && (T.lanes |= o), Cu(w, o, n), w = d.sibling;
            } else w = d.child;
            if (w !== null) w.return = d;
            else for (w = d; w !== null; ) {
              if (w === n) {
                w = null;
                break;
              }
              if (d = w.sibling, d !== null) {
                d.return = w.return, w = d;
                break;
              }
              w = w.return;
            }
            d = w;
          }
          wt(e, n, a.children, o), n = n.child;
        }
        return n;
      case 9:
        return a = n.type, s = n.pendingProps.children, Jr(n, o), a = Ut(a), s = s(a), n.flags |= 1, wt(e, n, s, o), n.child;
      case 14:
        return s = n.type, a = Jt(s, n.pendingProps), a = Jt(s.type, a), ed(e, n, s, a, o);
      case 15:
        return td(e, n, n.type, n.pendingProps, o);
      case 17:
        return s = n.type, a = n.pendingProps, a = n.elementType === s ? a : Jt(s, a), _s(e, n), n.tag = 1, _t(s) ? (e = !0, is(n)) : e = !1, Jr(n, o), Yf(n, s, a), Bu(n, s, a, o), Yu(null, n, s, !0, e, o);
      case 19:
        return ad(e, n, o);
      case 22:
        return nd(e, n, o);
    }
    throw Error(i(156, n.tag));
  };
  function Rd(e, n) {
    return Di(e, n);
  }
  function m0(e, n, o, s) {
    this.tag = e, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Xt(e, n, o, s) {
    return new m0(e, n, o, s);
  }
  function da(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function g0(e) {
    if (typeof e == "function") return da(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === te) return 11;
      if (e === H) return 14;
    }
    return 2;
  }
  function Jn(e, n) {
    var o = e.alternate;
    return o === null ? (o = Xt(e.tag, n, e.key, e.mode), o.elementType = e.elementType, o.type = e.type, o.stateNode = e.stateNode, o.alternate = e, e.alternate = o) : (o.pendingProps = n, o.type = e.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = e.flags & 14680064, o.childLanes = e.childLanes, o.lanes = e.lanes, o.child = e.child, o.memoizedProps = e.memoizedProps, o.memoizedState = e.memoizedState, o.updateQueue = e.updateQueue, n = e.dependencies, o.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, o.sibling = e.sibling, o.index = e.index, o.ref = e.ref, o;
  }
  function As(e, n, o, s, a, d) {
    var w = 2;
    if (s = e, typeof e == "function") da(e) && (w = 1);
    else if (typeof e == "string") w = 5;
    else e: switch (e) {
      case B:
        return Er(o.children, a, d, n);
      case V:
        w = 8, a |= 8;
        break;
      case ee:
        return e = Xt(12, o, n, a | 2), e.elementType = ee, e.lanes = d, e;
      case J:
        return e = Xt(13, o, n, a), e.elementType = J, e.lanes = d, e;
      case C:
        return e = Xt(19, o, n, a), e.elementType = C, e.lanes = d, e;
      case j:
        return $s(o, a, d, n);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case oe:
            w = 10;
            break e;
          case Z:
            w = 9;
            break e;
          case te:
            w = 11;
            break e;
          case H:
            w = 14;
            break e;
          case D:
            w = 16, s = null;
            break e;
        }
        throw Error(i(130, e == null ? e : typeof e, ""));
    }
    return n = Xt(w, o, n, a), n.elementType = e, n.type = s, n.lanes = d, n;
  }
  function Er(e, n, o, s) {
    return e = Xt(7, e, s, n), e.lanes = o, e;
  }
  function $s(e, n, o, s) {
    return e = Xt(22, e, s, n), e.elementType = j, e.lanes = o, e.stateNode = { isHidden: !1 }, e;
  }
  function pa(e, n, o) {
    return e = Xt(6, e, null, n), e.lanes = o, e;
  }
  function ha(e, n, o) {
    return n = Xt(4, e.children !== null ? e.children : [], e.key, n), n.lanes = o, n.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, n;
  }
  function y0(e, n, o, s, a) {
    this.tag = n, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Po(0), this.expirationTimes = Po(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Po(0), this.identifierPrefix = s, this.onRecoverableError = a, this.mutableSourceEagerHydrationData = null;
  }
  function ma(e, n, o, s, a, d, w, T, I) {
    return e = new y0(e, n, o, T, I), n === 1 ? (n = 1, d === !0 && (n |= 8)) : n = 0, d = Xt(3, null, null, n), e.current = d, d.stateNode = e, d.memoizedState = { element: s, isDehydrated: o, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Pu(d), e;
  }
  function v0(e, n, o) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: b, key: s == null ? null : "" + s, children: e, containerInfo: n, implementation: o };
  }
  function Ad(e) {
    if (!e) return Un;
    e = e._reactInternals;
    e: {
      if (an(e) !== e || e.tag !== 1) throw Error(i(170));
      var n = e;
      do {
        switch (n.tag) {
          case 3:
            n = n.stateNode.context;
            break e;
          case 1:
            if (_t(n.type)) {
              n = n.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        n = n.return;
      } while (n !== null);
      throw Error(i(171));
    }
    if (e.tag === 1) {
      var o = e.type;
      if (_t(o)) return uf(e, o, n);
    }
    return n;
  }
  function $d(e, n, o, s, a, d, w, T, I) {
    return e = ma(o, s, !0, e, a, d, w, T, I), e.context = Ad(null), o = e.current, s = xt(), a = qn(o), d = Nn(s, a), d.callback = n ?? null, Xn(o, d, a), e.current.lanes = a, $n(e, a, s), Ct(e, s), e;
  }
  function Ds(e, n, o, s) {
    var a = n.current, d = xt(), w = qn(a);
    return o = Ad(o), n.context === null ? n.context = o : n.pendingContext = o, n = Nn(d, w), n.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (n.callback = s), e = Xn(a, n, w), e !== null && (nn(e, a, w, d), ps(e, a, w)), w;
  }
  function Os(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Dd(e, n) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var o = e.retryLane;
      e.retryLane = o !== 0 && o < n ? o : n;
    }
  }
  function ga(e, n) {
    Dd(e, n), (e = e.alternate) && Dd(e, n);
  }
  function w0() {
    return null;
  }
  var Od = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ya(e) {
    this._internalRoot = e;
  }
  Fs.prototype.render = ya.prototype.render = function(e) {
    var n = this._internalRoot;
    if (n === null) throw Error(i(409));
    Ds(e, n, null, null);
  }, Fs.prototype.unmount = ya.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var n = e.containerInfo;
      wr(function() {
        Ds(null, e, null, null);
      }), n[xn] = null;
    }
  };
  function Fs(e) {
    this._internalRoot = e;
  }
  Fs.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var n = wc();
      e = { blockedOn: null, target: e, priority: n };
      for (var o = 0; o < jn.length && n !== 0 && n < jn[o].priority; o++) ;
      jn.splice(o, 0, e), o === 0 && Ec(e);
    }
  };
  function va(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function js(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Fd() {
  }
  function x0(e, n, o, s, a) {
    if (a) {
      if (typeof s == "function") {
        var d = s;
        s = function() {
          var Q = Os(w);
          d.call(Q);
        };
      }
      var w = $d(n, s, e, 0, null, !1, !1, "", Fd);
      return e._reactRootContainer = w, e[xn] = w.current, Bo(e.nodeType === 8 ? e.parentNode : e), wr(), w;
    }
    for (; a = e.lastChild; ) e.removeChild(a);
    if (typeof s == "function") {
      var T = s;
      s = function() {
        var Q = Os(I);
        T.call(Q);
      };
    }
    var I = ma(e, 0, !1, null, null, !1, !1, "", Fd);
    return e._reactRootContainer = I, e[xn] = I.current, Bo(e.nodeType === 8 ? e.parentNode : e), wr(function() {
      Ds(n, I, o, s);
    }), I;
  }
  function bs(e, n, o, s, a) {
    var d = o._reactRootContainer;
    if (d) {
      var w = d;
      if (typeof a == "function") {
        var T = a;
        a = function() {
          var I = Os(w);
          T.call(I);
        };
      }
      Ds(n, w, e, a);
    } else w = x0(o, n, e, a, s);
    return Os(w);
  }
  yc = function(e) {
    switch (e.tag) {
      case 3:
        var n = e.stateNode;
        if (n.current.memoizedState.isDehydrated) {
          var o = cn(n.pendingLanes);
          o !== 0 && (Bl(n, o | 1), Ct(n, Ye()), (Re & 6) === 0 && (oo = Ye() + 500, Wn()));
        }
        break;
      case 13:
        wr(function() {
          var s = kn(e, 1);
          if (s !== null) {
            var a = xt();
            nn(s, e, 1, a);
          }
        }), ga(e, 1);
    }
  }, Vl = function(e) {
    if (e.tag === 13) {
      var n = kn(e, 134217728);
      if (n !== null) {
        var o = xt();
        nn(n, e, 134217728, o);
      }
      ga(e, 134217728);
    }
  }, vc = function(e) {
    if (e.tag === 13) {
      var n = qn(e), o = kn(e, n);
      if (o !== null) {
        var s = xt();
        nn(o, e, n, s);
      }
      ga(e, n);
    }
  }, wc = function() {
    return De;
  }, xc = function(e, n) {
    var o = De;
    try {
      return De = e, n();
    } finally {
      De = o;
    }
  }, An = function(e, n, o) {
    switch (n) {
      case "input":
        if (vt(e, o), n = o.name, o.type === "radio" && n != null) {
          for (o = e; o.parentNode; ) o = o.parentNode;
          for (o = o.querySelectorAll("input[name=" + JSON.stringify("" + n) + '][type="radio"]'), n = 0; n < o.length; n++) {
            var s = o[n];
            if (s !== e && s.form === e.form) {
              var a = rs(s);
              if (!a) throw Error(i(90));
              xe(s), vt(s, a);
            }
          }
        }
        break;
      case "textarea":
        Me(e, o);
        break;
      case "select":
        n = o.value, n != null && St(e, !!o.multiple, n, !1);
    }
  }, Ii = aa, zi = wr;
  var S0 = { usingClientEntryPoint: !1, Events: [Wo, Wr, rs, Ir, So, aa] }, ii = { findFiberByHostInstance: fr, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, E0 = { bundleType: ii.bundleType, version: ii.version, rendererPackageName: ii.rendererPackageName, rendererConfig: ii.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: P.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Ai(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ii.findFiberByHostInstance || w0, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Hs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Hs.isDisabled && Hs.supportsFiber) try {
      ar = Hs.inject(E0), Ht = Hs;
    } catch {
    }
  }
  return Mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = S0, Mt.createPortal = function(e, n) {
    var o = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!va(n)) throw Error(i(200));
    return v0(e, n, null, o);
  }, Mt.createRoot = function(e, n) {
    if (!va(e)) throw Error(i(299));
    var o = !1, s = "", a = Od;
    return n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), n = ma(e, 1, !1, null, null, o, !1, s, a), e[xn] = n.current, Bo(e.nodeType === 8 ? e.parentNode : e), new ya(n);
  }, Mt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var n = e._reactInternals;
    if (n === void 0)
      throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
    return e = Ai(n), e = e === null ? null : e.stateNode, e;
  }, Mt.flushSync = function(e) {
    return wr(e);
  }, Mt.hydrate = function(e, n, o) {
    if (!js(n)) throw Error(i(200));
    return bs(null, e, n, !0, o);
  }, Mt.hydrateRoot = function(e, n, o) {
    if (!va(e)) throw Error(i(405));
    var s = o != null && o.hydratedSources || null, a = !1, d = "", w = Od;
    if (o != null && (o.unstable_strictMode === !0 && (a = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (w = o.onRecoverableError)), n = $d(n, null, e, 1, o ?? null, a, !1, d, w), e[xn] = n.current, Bo(e), s) for (e = 0; e < s.length; e++) o = s[e], a = o._getVersion, a = a(o._source), n.mutableSourceEagerHydrationData == null ? n.mutableSourceEagerHydrationData = [o, a] : n.mutableSourceEagerHydrationData.push(
      o,
      a
    );
    return new Fs(n);
  }, Mt.render = function(e, n, o) {
    if (!js(n)) throw Error(i(200));
    return bs(null, e, n, !1, o);
  }, Mt.unmountComponentAtNode = function(e) {
    if (!js(e)) throw Error(i(40));
    return e._reactRootContainer ? (wr(function() {
      bs(null, null, e, !1, function() {
        e._reactRootContainer = null, e[xn] = null;
      });
    }), !0) : !1;
  }, Mt.unstable_batchedUpdates = aa, Mt.unstable_renderSubtreeIntoContainer = function(e, n, o, s) {
    if (!js(o)) throw Error(i(200));
    if (e == null || e._reactInternals === void 0) throw Error(i(38));
    return bs(e, n, o, !1, s);
  }, Mt.version = "18.3.1-next-f1338f8080-20240426", Mt;
}
var Wd;
function lh() {
  if (Wd) return xa.exports;
  Wd = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (r) {
        console.error(r);
      }
  }
  return t(), xa.exports = T0(), xa.exports;
}
var Yd;
function L0() {
  if (Yd) return Bs;
  Yd = 1;
  var t = lh();
  return Bs.createRoot = t.createRoot, Bs.hydrateRoot = t.hydrateRoot, Bs;
}
var I0 = L0(), Xd = lh(), _a = { exports: {} }, si = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Kd;
function z0() {
  if (Kd) return si;
  Kd = 1;
  var t = ki(), r = Symbol.for("react.element"), i = Symbol.for("react.fragment"), l = Object.prototype.hasOwnProperty, u = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, c = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(p, h, y) {
    var g, v = {}, m = null, x = null;
    y !== void 0 && (m = "" + y), h.key !== void 0 && (m = "" + h.key), h.ref !== void 0 && (x = h.ref);
    for (g in h) l.call(h, g) && !c.hasOwnProperty(g) && (v[g] = h[g]);
    if (p && p.defaultProps) for (g in h = p.defaultProps, h) v[g] === void 0 && (v[g] = h[g]);
    return { $$typeof: r, type: p, key: m, ref: x, props: v, _owner: u.current };
  }
  return si.Fragment = i, si.jsx = f, si.jsxs = f, si;
}
var Qd;
function R0() {
  return Qd || (Qd = 1, _a.exports = z0()), _a.exports;
}
var q = R0();
function tt(t) {
  if (typeof t == "string" || typeof t == "number") return "" + t;
  let r = "";
  if (Array.isArray(t))
    for (let i = 0, l; i < t.length; i++)
      (l = tt(t[i])) !== "" && (r += (r && " ") + l);
  else
    for (let i in t)
      t[i] && (r += (r && " ") + i);
  return r;
}
var A0 = { value: () => {
} };
function gl() {
  for (var t = 0, r = arguments.length, i = {}, l; t < r; ++t) {
    if (!(l = arguments[t] + "") || l in i || /[\s.]/.test(l)) throw new Error("illegal type: " + l);
    i[l] = [];
  }
  return new Js(i);
}
function Js(t) {
  this._ = t;
}
function $0(t, r) {
  return t.trim().split(/^|\s+/).map(function(i) {
    var l = "", u = i.indexOf(".");
    if (u >= 0 && (l = i.slice(u + 1), i = i.slice(0, u)), i && !r.hasOwnProperty(i)) throw new Error("unknown type: " + i);
    return { type: i, name: l };
  });
}
Js.prototype = gl.prototype = {
  constructor: Js,
  on: function(t, r) {
    var i = this._, l = $0(t + "", i), u, c = -1, f = l.length;
    if (arguments.length < 2) {
      for (; ++c < f; ) if ((u = (t = l[c]).type) && (u = D0(i[u], t.name))) return u;
      return;
    }
    if (r != null && typeof r != "function") throw new Error("invalid callback: " + r);
    for (; ++c < f; )
      if (u = (t = l[c]).type) i[u] = Gd(i[u], t.name, r);
      else if (r == null) for (u in i) i[u] = Gd(i[u], t.name, null);
    return this;
  },
  copy: function() {
    var t = {}, r = this._;
    for (var i in r) t[i] = r[i].slice();
    return new Js(t);
  },
  call: function(t, r) {
    if ((u = arguments.length - 2) > 0) for (var i = new Array(u), l = 0, u, c; l < u; ++l) i[l] = arguments[l + 2];
    if (!this._.hasOwnProperty(t)) throw new Error("unknown type: " + t);
    for (c = this._[t], l = 0, u = c.length; l < u; ++l) c[l].value.apply(r, i);
  },
  apply: function(t, r, i) {
    if (!this._.hasOwnProperty(t)) throw new Error("unknown type: " + t);
    for (var l = this._[t], u = 0, c = l.length; u < c; ++u) l[u].value.apply(r, i);
  }
};
function D0(t, r) {
  for (var i = 0, l = t.length, u; i < l; ++i)
    if ((u = t[i]).name === r)
      return u.value;
}
function Gd(t, r, i) {
  for (var l = 0, u = t.length; l < u; ++l)
    if (t[l].name === r) {
      t[l] = A0, t = t.slice(0, l).concat(t.slice(l + 1));
      break;
    }
  return i != null && t.push({ name: r, value: i }), t;
}
var Oa = "http://www.w3.org/1999/xhtml";
const qd = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Oa,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function yl(t) {
  var r = t += "", i = r.indexOf(":");
  return i >= 0 && (r = t.slice(0, i)) !== "xmlns" && (t = t.slice(i + 1)), qd.hasOwnProperty(r) ? { space: qd[r], local: t } : t;
}
function O0(t) {
  return function() {
    var r = this.ownerDocument, i = this.namespaceURI;
    return i === Oa && r.documentElement.namespaceURI === Oa ? r.createElement(t) : r.createElementNS(i, t);
  };
}
function F0(t) {
  return function() {
    return this.ownerDocument.createElementNS(t.space, t.local);
  };
}
function uh(t) {
  var r = yl(t);
  return (r.local ? F0 : O0)(r);
}
function j0() {
}
function Za(t) {
  return t == null ? j0 : function() {
    return this.querySelector(t);
  };
}
function b0(t) {
  typeof t != "function" && (t = Za(t));
  for (var r = this._groups, i = r.length, l = new Array(i), u = 0; u < i; ++u)
    for (var c = r[u], f = c.length, p = l[u] = new Array(f), h, y, g = 0; g < f; ++g)
      (h = c[g]) && (y = t.call(h, h.__data__, g, c)) && ("__data__" in h && (y.__data__ = h.__data__), p[g] = y);
  return new jt(l, this._parents);
}
function H0(t) {
  return t == null ? [] : Array.isArray(t) ? t : Array.from(t);
}
function B0() {
  return [];
}
function ah(t) {
  return t == null ? B0 : function() {
    return this.querySelectorAll(t);
  };
}
function V0(t) {
  return function() {
    return H0(t.apply(this, arguments));
  };
}
function U0(t) {
  typeof t == "function" ? t = V0(t) : t = ah(t);
  for (var r = this._groups, i = r.length, l = [], u = [], c = 0; c < i; ++c)
    for (var f = r[c], p = f.length, h, y = 0; y < p; ++y)
      (h = f[y]) && (l.push(t.call(h, h.__data__, y, f)), u.push(h));
  return new jt(l, u);
}
function ch(t) {
  return function() {
    return this.matches(t);
  };
}
function fh(t) {
  return function(r) {
    return r.matches(t);
  };
}
var W0 = Array.prototype.find;
function Y0(t) {
  return function() {
    return W0.call(this.children, t);
  };
}
function X0() {
  return this.firstElementChild;
}
function K0(t) {
  return this.select(t == null ? X0 : Y0(typeof t == "function" ? t : fh(t)));
}
var Q0 = Array.prototype.filter;
function G0() {
  return Array.from(this.children);
}
function q0(t) {
  return function() {
    return Q0.call(this.children, t);
  };
}
function Z0(t) {
  return this.selectAll(t == null ? G0 : q0(typeof t == "function" ? t : fh(t)));
}
function J0(t) {
  typeof t != "function" && (t = ch(t));
  for (var r = this._groups, i = r.length, l = new Array(i), u = 0; u < i; ++u)
    for (var c = r[u], f = c.length, p = l[u] = [], h, y = 0; y < f; ++y)
      (h = c[y]) && t.call(h, h.__data__, y, c) && p.push(h);
  return new jt(l, this._parents);
}
function dh(t) {
  return new Array(t.length);
}
function ey() {
  return new jt(this._enter || this._groups.map(dh), this._parents);
}
function il(t, r) {
  this.ownerDocument = t.ownerDocument, this.namespaceURI = t.namespaceURI, this._next = null, this._parent = t, this.__data__ = r;
}
il.prototype = {
  constructor: il,
  appendChild: function(t) {
    return this._parent.insertBefore(t, this._next);
  },
  insertBefore: function(t, r) {
    return this._parent.insertBefore(t, r);
  },
  querySelector: function(t) {
    return this._parent.querySelector(t);
  },
  querySelectorAll: function(t) {
    return this._parent.querySelectorAll(t);
  }
};
function ty(t) {
  return function() {
    return t;
  };
}
function ny(t, r, i, l, u, c) {
  for (var f = 0, p, h = r.length, y = c.length; f < y; ++f)
    (p = r[f]) ? (p.__data__ = c[f], l[f] = p) : i[f] = new il(t, c[f]);
  for (; f < h; ++f)
    (p = r[f]) && (u[f] = p);
}
function ry(t, r, i, l, u, c, f) {
  var p, h, y = /* @__PURE__ */ new Map(), g = r.length, v = c.length, m = new Array(g), x;
  for (p = 0; p < g; ++p)
    (h = r[p]) && (m[p] = x = f.call(h, h.__data__, p, r) + "", y.has(x) ? u[p] = h : y.set(x, h));
  for (p = 0; p < v; ++p)
    x = f.call(t, c[p], p, c) + "", (h = y.get(x)) ? (l[p] = h, h.__data__ = c[p], y.delete(x)) : i[p] = new il(t, c[p]);
  for (p = 0; p < g; ++p)
    (h = r[p]) && y.get(m[p]) === h && (u[p] = h);
}
function oy(t) {
  return t.__data__;
}
function iy(t, r) {
  if (!arguments.length) return Array.from(this, oy);
  var i = r ? ry : ny, l = this._parents, u = this._groups;
  typeof t != "function" && (t = ty(t));
  for (var c = u.length, f = new Array(c), p = new Array(c), h = new Array(c), y = 0; y < c; ++y) {
    var g = l[y], v = u[y], m = v.length, x = sy(t.call(g, g && g.__data__, y, l)), k = x.length, E = p[y] = new Array(k), N = f[y] = new Array(k), M = h[y] = new Array(m);
    i(g, v, E, N, M, x, r);
    for (var R = 0, S = 0, P, A; R < k; ++R)
      if (P = E[R]) {
        for (R >= S && (S = R + 1); !(A = N[S]) && ++S < k; ) ;
        P._next = A || null;
      }
  }
  return f = new jt(f, l), f._enter = p, f._exit = h, f;
}
function sy(t) {
  return typeof t == "object" && "length" in t ? t : Array.from(t);
}
function ly() {
  return new jt(this._exit || this._groups.map(dh), this._parents);
}
function uy(t, r, i) {
  var l = this.enter(), u = this, c = this.exit();
  return typeof t == "function" ? (l = t(l), l && (l = l.selection())) : l = l.append(t + ""), r != null && (u = r(u), u && (u = u.selection())), i == null ? c.remove() : i(c), l && u ? l.merge(u).order() : u;
}
function ay(t) {
  for (var r = t.selection ? t.selection() : t, i = this._groups, l = r._groups, u = i.length, c = l.length, f = Math.min(u, c), p = new Array(u), h = 0; h < f; ++h)
    for (var y = i[h], g = l[h], v = y.length, m = p[h] = new Array(v), x, k = 0; k < v; ++k)
      (x = y[k] || g[k]) && (m[k] = x);
  for (; h < u; ++h)
    p[h] = i[h];
  return new jt(p, this._parents);
}
function cy() {
  for (var t = this._groups, r = -1, i = t.length; ++r < i; )
    for (var l = t[r], u = l.length - 1, c = l[u], f; --u >= 0; )
      (f = l[u]) && (c && f.compareDocumentPosition(c) ^ 4 && c.parentNode.insertBefore(f, c), c = f);
  return this;
}
function fy(t) {
  t || (t = dy);
  function r(v, m) {
    return v && m ? t(v.__data__, m.__data__) : !v - !m;
  }
  for (var i = this._groups, l = i.length, u = new Array(l), c = 0; c < l; ++c) {
    for (var f = i[c], p = f.length, h = u[c] = new Array(p), y, g = 0; g < p; ++g)
      (y = f[g]) && (h[g] = y);
    h.sort(r);
  }
  return new jt(u, this._parents).order();
}
function dy(t, r) {
  return t < r ? -1 : t > r ? 1 : t >= r ? 0 : NaN;
}
function py() {
  var t = arguments[0];
  return arguments[0] = this, t.apply(null, arguments), this;
}
function hy() {
  return Array.from(this);
}
function my() {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var l = t[r], u = 0, c = l.length; u < c; ++u) {
      var f = l[u];
      if (f) return f;
    }
  return null;
}
function gy() {
  let t = 0;
  for (const r of this) ++t;
  return t;
}
function yy() {
  return !this.node();
}
function vy(t) {
  for (var r = this._groups, i = 0, l = r.length; i < l; ++i)
    for (var u = r[i], c = 0, f = u.length, p; c < f; ++c)
      (p = u[c]) && t.call(p, p.__data__, c, u);
  return this;
}
function wy(t) {
  return function() {
    this.removeAttribute(t);
  };
}
function xy(t) {
  return function() {
    this.removeAttributeNS(t.space, t.local);
  };
}
function Sy(t, r) {
  return function() {
    this.setAttribute(t, r);
  };
}
function Ey(t, r) {
  return function() {
    this.setAttributeNS(t.space, t.local, r);
  };
}
function _y(t, r) {
  return function() {
    var i = r.apply(this, arguments);
    i == null ? this.removeAttribute(t) : this.setAttribute(t, i);
  };
}
function ky(t, r) {
  return function() {
    var i = r.apply(this, arguments);
    i == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, i);
  };
}
function Ny(t, r) {
  var i = yl(t);
  if (arguments.length < 2) {
    var l = this.node();
    return i.local ? l.getAttributeNS(i.space, i.local) : l.getAttribute(i);
  }
  return this.each((r == null ? i.local ? xy : wy : typeof r == "function" ? i.local ? ky : _y : i.local ? Ey : Sy)(i, r));
}
function ph(t) {
  return t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView;
}
function Cy(t) {
  return function() {
    this.style.removeProperty(t);
  };
}
function My(t, r, i) {
  return function() {
    this.style.setProperty(t, r, i);
  };
}
function Py(t, r, i) {
  return function() {
    var l = r.apply(this, arguments);
    l == null ? this.style.removeProperty(t) : this.style.setProperty(t, l, i);
  };
}
function Ty(t, r, i) {
  return arguments.length > 1 ? this.each((r == null ? Cy : typeof r == "function" ? Py : My)(t, r, i ?? "")) : po(this.node(), t);
}
function po(t, r) {
  return t.style.getPropertyValue(r) || ph(t).getComputedStyle(t, null).getPropertyValue(r);
}
function Ly(t) {
  return function() {
    delete this[t];
  };
}
function Iy(t, r) {
  return function() {
    this[t] = r;
  };
}
function zy(t, r) {
  return function() {
    var i = r.apply(this, arguments);
    i == null ? delete this[t] : this[t] = i;
  };
}
function Ry(t, r) {
  return arguments.length > 1 ? this.each((r == null ? Ly : typeof r == "function" ? zy : Iy)(t, r)) : this.node()[t];
}
function hh(t) {
  return t.trim().split(/^|\s+/);
}
function Ja(t) {
  return t.classList || new mh(t);
}
function mh(t) {
  this._node = t, this._names = hh(t.getAttribute("class") || "");
}
mh.prototype = {
  add: function(t) {
    var r = this._names.indexOf(t);
    r < 0 && (this._names.push(t), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(t) {
    var r = this._names.indexOf(t);
    r >= 0 && (this._names.splice(r, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(t) {
    return this._names.indexOf(t) >= 0;
  }
};
function gh(t, r) {
  for (var i = Ja(t), l = -1, u = r.length; ++l < u; ) i.add(r[l]);
}
function yh(t, r) {
  for (var i = Ja(t), l = -1, u = r.length; ++l < u; ) i.remove(r[l]);
}
function Ay(t) {
  return function() {
    gh(this, t);
  };
}
function $y(t) {
  return function() {
    yh(this, t);
  };
}
function Dy(t, r) {
  return function() {
    (r.apply(this, arguments) ? gh : yh)(this, t);
  };
}
function Oy(t, r) {
  var i = hh(t + "");
  if (arguments.length < 2) {
    for (var l = Ja(this.node()), u = -1, c = i.length; ++u < c; ) if (!l.contains(i[u])) return !1;
    return !0;
  }
  return this.each((typeof r == "function" ? Dy : r ? Ay : $y)(i, r));
}
function Fy() {
  this.textContent = "";
}
function jy(t) {
  return function() {
    this.textContent = t;
  };
}
function by(t) {
  return function() {
    var r = t.apply(this, arguments);
    this.textContent = r ?? "";
  };
}
function Hy(t) {
  return arguments.length ? this.each(t == null ? Fy : (typeof t == "function" ? by : jy)(t)) : this.node().textContent;
}
function By() {
  this.innerHTML = "";
}
function Vy(t) {
  return function() {
    this.innerHTML = t;
  };
}
function Uy(t) {
  return function() {
    var r = t.apply(this, arguments);
    this.innerHTML = r ?? "";
  };
}
function Wy(t) {
  return arguments.length ? this.each(t == null ? By : (typeof t == "function" ? Uy : Vy)(t)) : this.node().innerHTML;
}
function Yy() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function Xy() {
  return this.each(Yy);
}
function Ky() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function Qy() {
  return this.each(Ky);
}
function Gy(t) {
  var r = typeof t == "function" ? t : uh(t);
  return this.select(function() {
    return this.appendChild(r.apply(this, arguments));
  });
}
function qy() {
  return null;
}
function Zy(t, r) {
  var i = typeof t == "function" ? t : uh(t), l = r == null ? qy : typeof r == "function" ? r : Za(r);
  return this.select(function() {
    return this.insertBefore(i.apply(this, arguments), l.apply(this, arguments) || null);
  });
}
function Jy() {
  var t = this.parentNode;
  t && t.removeChild(this);
}
function ev() {
  return this.each(Jy);
}
function tv() {
  var t = this.cloneNode(!1), r = this.parentNode;
  return r ? r.insertBefore(t, this.nextSibling) : t;
}
function nv() {
  var t = this.cloneNode(!0), r = this.parentNode;
  return r ? r.insertBefore(t, this.nextSibling) : t;
}
function rv(t) {
  return this.select(t ? nv : tv);
}
function ov(t) {
  return arguments.length ? this.property("__data__", t) : this.node().__data__;
}
function iv(t) {
  return function(r) {
    t.call(this, r, this.__data__);
  };
}
function sv(t) {
  return t.trim().split(/^|\s+/).map(function(r) {
    var i = "", l = r.indexOf(".");
    return l >= 0 && (i = r.slice(l + 1), r = r.slice(0, l)), { type: r, name: i };
  });
}
function lv(t) {
  return function() {
    var r = this.__on;
    if (r) {
      for (var i = 0, l = -1, u = r.length, c; i < u; ++i)
        c = r[i], (!t.type || c.type === t.type) && c.name === t.name ? this.removeEventListener(c.type, c.listener, c.options) : r[++l] = c;
      ++l ? r.length = l : delete this.__on;
    }
  };
}
function uv(t, r, i) {
  return function() {
    var l = this.__on, u, c = iv(r);
    if (l) {
      for (var f = 0, p = l.length; f < p; ++f)
        if ((u = l[f]).type === t.type && u.name === t.name) {
          this.removeEventListener(u.type, u.listener, u.options), this.addEventListener(u.type, u.listener = c, u.options = i), u.value = r;
          return;
        }
    }
    this.addEventListener(t.type, c, i), u = { type: t.type, name: t.name, value: r, listener: c, options: i }, l ? l.push(u) : this.__on = [u];
  };
}
function av(t, r, i) {
  var l = sv(t + ""), u, c = l.length, f;
  if (arguments.length < 2) {
    var p = this.node().__on;
    if (p) {
      for (var h = 0, y = p.length, g; h < y; ++h)
        for (u = 0, g = p[h]; u < c; ++u)
          if ((f = l[u]).type === g.type && f.name === g.name)
            return g.value;
    }
    return;
  }
  for (p = r ? uv : lv, u = 0; u < c; ++u) this.each(p(l[u], r, i));
  return this;
}
function vh(t, r, i) {
  var l = ph(t), u = l.CustomEvent;
  typeof u == "function" ? u = new u(r, i) : (u = l.document.createEvent("Event"), i ? (u.initEvent(r, i.bubbles, i.cancelable), u.detail = i.detail) : u.initEvent(r, !1, !1)), t.dispatchEvent(u);
}
function cv(t, r) {
  return function() {
    return vh(this, t, r);
  };
}
function fv(t, r) {
  return function() {
    return vh(this, t, r.apply(this, arguments));
  };
}
function dv(t, r) {
  return this.each((typeof r == "function" ? fv : cv)(t, r));
}
function* pv() {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var l = t[r], u = 0, c = l.length, f; u < c; ++u)
      (f = l[u]) && (yield f);
}
var wh = [null];
function jt(t, r) {
  this._groups = t, this._parents = r;
}
function Ni() {
  return new jt([[document.documentElement]], wh);
}
function hv() {
  return this;
}
jt.prototype = Ni.prototype = {
  constructor: jt,
  select: b0,
  selectAll: U0,
  selectChild: K0,
  selectChildren: Z0,
  filter: J0,
  data: iy,
  enter: ey,
  exit: ly,
  join: uy,
  merge: ay,
  selection: hv,
  order: cy,
  sort: fy,
  call: py,
  nodes: hy,
  node: my,
  size: gy,
  empty: yy,
  each: vy,
  attr: Ny,
  style: Ty,
  property: Ry,
  classed: Oy,
  text: Hy,
  html: Wy,
  raise: Xy,
  lower: Qy,
  append: Gy,
  insert: Zy,
  remove: ev,
  clone: rv,
  datum: ov,
  on: av,
  dispatch: dv,
  [Symbol.iterator]: pv
};
function Ft(t) {
  return typeof t == "string" ? new jt([[document.querySelector(t)]], [document.documentElement]) : new jt([[t]], wh);
}
function mv(t) {
  let r;
  for (; r = t.sourceEvent; ) t = r;
  return t;
}
function rn(t, r) {
  if (t = mv(t), r === void 0 && (r = t.currentTarget), r) {
    var i = r.ownerSVGElement || r;
    if (i.createSVGPoint) {
      var l = i.createSVGPoint();
      return l.x = t.clientX, l.y = t.clientY, l = l.matrixTransform(r.getScreenCTM().inverse()), [l.x, l.y];
    }
    if (r.getBoundingClientRect) {
      var u = r.getBoundingClientRect();
      return [t.clientX - u.left - r.clientLeft, t.clientY - u.top - r.clientTop];
    }
  }
  return [t.pageX, t.pageY];
}
const gv = { passive: !1 }, hi = { capture: !0, passive: !1 };
function ka(t) {
  t.stopImmediatePropagation();
}
function co(t) {
  t.preventDefault(), t.stopImmediatePropagation();
}
function xh(t) {
  var r = t.document.documentElement, i = Ft(t).on("dragstart.drag", co, hi);
  "onselectstart" in r ? i.on("selectstart.drag", co, hi) : (r.__noselect = r.style.MozUserSelect, r.style.MozUserSelect = "none");
}
function Sh(t, r) {
  var i = t.document.documentElement, l = Ft(t).on("dragstart.drag", null);
  r && (l.on("click.drag", co, hi), setTimeout(function() {
    l.on("click.drag", null);
  }, 0)), "onselectstart" in i ? l.on("selectstart.drag", null) : (i.style.MozUserSelect = i.__noselect, delete i.__noselect);
}
const Vs = (t) => () => t;
function Fa(t, {
  sourceEvent: r,
  subject: i,
  target: l,
  identifier: u,
  active: c,
  x: f,
  y: p,
  dx: h,
  dy: y,
  dispatch: g
}) {
  Object.defineProperties(this, {
    type: { value: t, enumerable: !0, configurable: !0 },
    sourceEvent: { value: r, enumerable: !0, configurable: !0 },
    subject: { value: i, enumerable: !0, configurable: !0 },
    target: { value: l, enumerable: !0, configurable: !0 },
    identifier: { value: u, enumerable: !0, configurable: !0 },
    active: { value: c, enumerable: !0, configurable: !0 },
    x: { value: f, enumerable: !0, configurable: !0 },
    y: { value: p, enumerable: !0, configurable: !0 },
    dx: { value: h, enumerable: !0, configurable: !0 },
    dy: { value: y, enumerable: !0, configurable: !0 },
    _: { value: g }
  });
}
Fa.prototype.on = function() {
  var t = this._.on.apply(this._, arguments);
  return t === this._ ? this : t;
};
function yv(t) {
  return !t.ctrlKey && !t.button;
}
function vv() {
  return this.parentNode;
}
function wv(t, r) {
  return r ?? { x: t.x, y: t.y };
}
function xv() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Eh() {
  var t = yv, r = vv, i = wv, l = xv, u = {}, c = gl("start", "drag", "end"), f = 0, p, h, y, g, v = 0;
  function m(P) {
    P.on("mousedown.drag", x).filter(l).on("touchstart.drag", N).on("touchmove.drag", M, gv).on("touchend.drag touchcancel.drag", R).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function x(P, A) {
    if (!(g || !t.call(this, P, A))) {
      var b = S(this, r.call(this, P, A), P, A, "mouse");
      b && (Ft(P.view).on("mousemove.drag", k, hi).on("mouseup.drag", E, hi), xh(P.view), ka(P), y = !1, p = P.clientX, h = P.clientY, b("start", P));
    }
  }
  function k(P) {
    if (co(P), !y) {
      var A = P.clientX - p, b = P.clientY - h;
      y = A * A + b * b > v;
    }
    u.mouse("drag", P);
  }
  function E(P) {
    Ft(P.view).on("mousemove.drag mouseup.drag", null), Sh(P.view, y), co(P), u.mouse("end", P);
  }
  function N(P, A) {
    if (t.call(this, P, A)) {
      var b = P.changedTouches, B = r.call(this, P, A), V = b.length, ee, oe;
      for (ee = 0; ee < V; ++ee)
        (oe = S(this, B, P, A, b[ee].identifier, b[ee])) && (ka(P), oe("start", P, b[ee]));
    }
  }
  function M(P) {
    var A = P.changedTouches, b = A.length, B, V;
    for (B = 0; B < b; ++B)
      (V = u[A[B].identifier]) && (co(P), V("drag", P, A[B]));
  }
  function R(P) {
    var A = P.changedTouches, b = A.length, B, V;
    for (g && clearTimeout(g), g = setTimeout(function() {
      g = null;
    }, 500), B = 0; B < b; ++B)
      (V = u[A[B].identifier]) && (ka(P), V("end", P, A[B]));
  }
  function S(P, A, b, B, V, ee) {
    var oe = c.copy(), Z = rn(ee || b, A), te, J, C;
    if ((C = i.call(P, new Fa("beforestart", {
      sourceEvent: b,
      target: m,
      identifier: V,
      active: f,
      x: Z[0],
      y: Z[1],
      dx: 0,
      dy: 0,
      dispatch: oe
    }), B)) != null)
      return te = C.x - Z[0] || 0, J = C.y - Z[1] || 0, function H(D, j, z) {
        var L = Z, O;
        switch (D) {
          case "start":
            u[V] = H, O = f++;
            break;
          case "end":
            delete u[V], --f;
          // falls through
          case "drag":
            Z = rn(z || j, A), O = f;
            break;
        }
        oe.call(
          D,
          P,
          new Fa(D, {
            sourceEvent: j,
            subject: C,
            target: m,
            identifier: V,
            active: O,
            x: Z[0] + te,
            y: Z[1] + J,
            dx: Z[0] - L[0],
            dy: Z[1] - L[1],
            dispatch: oe
          }),
          B
        );
      };
  }
  return m.filter = function(P) {
    return arguments.length ? (t = typeof P == "function" ? P : Vs(!!P), m) : t;
  }, m.container = function(P) {
    return arguments.length ? (r = typeof P == "function" ? P : Vs(P), m) : r;
  }, m.subject = function(P) {
    return arguments.length ? (i = typeof P == "function" ? P : Vs(P), m) : i;
  }, m.touchable = function(P) {
    return arguments.length ? (l = typeof P == "function" ? P : Vs(!!P), m) : l;
  }, m.on = function() {
    var P = c.on.apply(c, arguments);
    return P === c ? m : P;
  }, m.clickDistance = function(P) {
    return arguments.length ? (v = (P = +P) * P, m) : Math.sqrt(v);
  }, m;
}
function ec(t, r, i) {
  t.prototype = r.prototype = i, i.constructor = t;
}
function _h(t, r) {
  var i = Object.create(t.prototype);
  for (var l in r) i[l] = r[l];
  return i;
}
function Ci() {
}
var mi = 0.7, sl = 1 / mi, fo = "\\s*([+-]?\\d+)\\s*", gi = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", yn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Sv = /^#([0-9a-f]{3,8})$/, Ev = new RegExp(`^rgb\\(${fo},${fo},${fo}\\)$`), _v = new RegExp(`^rgb\\(${yn},${yn},${yn}\\)$`), kv = new RegExp(`^rgba\\(${fo},${fo},${fo},${gi}\\)$`), Nv = new RegExp(`^rgba\\(${yn},${yn},${yn},${gi}\\)$`), Cv = new RegExp(`^hsl\\(${gi},${yn},${yn}\\)$`), Mv = new RegExp(`^hsla\\(${gi},${yn},${yn},${gi}\\)$`), Zd = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
ec(Ci, Pr, {
  copy(t) {
    return Object.assign(new this.constructor(), this, t);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Jd,
  // Deprecated! Use color.formatHex.
  formatHex: Jd,
  formatHex8: Pv,
  formatHsl: Tv,
  formatRgb: ep,
  toString: ep
});
function Jd() {
  return this.rgb().formatHex();
}
function Pv() {
  return this.rgb().formatHex8();
}
function Tv() {
  return kh(this).formatHsl();
}
function ep() {
  return this.rgb().formatRgb();
}
function Pr(t) {
  var r, i;
  return t = (t + "").trim().toLowerCase(), (r = Sv.exec(t)) ? (i = r[1].length, r = parseInt(r[1], 16), i === 6 ? tp(r) : i === 3 ? new Pt(r >> 8 & 15 | r >> 4 & 240, r >> 4 & 15 | r & 240, (r & 15) << 4 | r & 15, 1) : i === 8 ? Us(r >> 24 & 255, r >> 16 & 255, r >> 8 & 255, (r & 255) / 255) : i === 4 ? Us(r >> 12 & 15 | r >> 8 & 240, r >> 8 & 15 | r >> 4 & 240, r >> 4 & 15 | r & 240, ((r & 15) << 4 | r & 15) / 255) : null) : (r = Ev.exec(t)) ? new Pt(r[1], r[2], r[3], 1) : (r = _v.exec(t)) ? new Pt(r[1] * 255 / 100, r[2] * 255 / 100, r[3] * 255 / 100, 1) : (r = kv.exec(t)) ? Us(r[1], r[2], r[3], r[4]) : (r = Nv.exec(t)) ? Us(r[1] * 255 / 100, r[2] * 255 / 100, r[3] * 255 / 100, r[4]) : (r = Cv.exec(t)) ? op(r[1], r[2] / 100, r[3] / 100, 1) : (r = Mv.exec(t)) ? op(r[1], r[2] / 100, r[3] / 100, r[4]) : Zd.hasOwnProperty(t) ? tp(Zd[t]) : t === "transparent" ? new Pt(NaN, NaN, NaN, 0) : null;
}
function tp(t) {
  return new Pt(t >> 16 & 255, t >> 8 & 255, t & 255, 1);
}
function Us(t, r, i, l) {
  return l <= 0 && (t = r = i = NaN), new Pt(t, r, i, l);
}
function Lv(t) {
  return t instanceof Ci || (t = Pr(t)), t ? (t = t.rgb(), new Pt(t.r, t.g, t.b, t.opacity)) : new Pt();
}
function ja(t, r, i, l) {
  return arguments.length === 1 ? Lv(t) : new Pt(t, r, i, l ?? 1);
}
function Pt(t, r, i, l) {
  this.r = +t, this.g = +r, this.b = +i, this.opacity = +l;
}
ec(Pt, ja, _h(Ci, {
  brighter(t) {
    return t = t == null ? sl : Math.pow(sl, t), new Pt(this.r * t, this.g * t, this.b * t, this.opacity);
  },
  darker(t) {
    return t = t == null ? mi : Math.pow(mi, t), new Pt(this.r * t, this.g * t, this.b * t, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Pt(Cr(this.r), Cr(this.g), Cr(this.b), ll(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: np,
  // Deprecated! Use color.formatHex.
  formatHex: np,
  formatHex8: Iv,
  formatRgb: rp,
  toString: rp
}));
function np() {
  return `#${Nr(this.r)}${Nr(this.g)}${Nr(this.b)}`;
}
function Iv() {
  return `#${Nr(this.r)}${Nr(this.g)}${Nr(this.b)}${Nr((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function rp() {
  const t = ll(this.opacity);
  return `${t === 1 ? "rgb(" : "rgba("}${Cr(this.r)}, ${Cr(this.g)}, ${Cr(this.b)}${t === 1 ? ")" : `, ${t})`}`;
}
function ll(t) {
  return isNaN(t) ? 1 : Math.max(0, Math.min(1, t));
}
function Cr(t) {
  return Math.max(0, Math.min(255, Math.round(t) || 0));
}
function Nr(t) {
  return t = Cr(t), (t < 16 ? "0" : "") + t.toString(16);
}
function op(t, r, i, l) {
  return l <= 0 ? t = r = i = NaN : i <= 0 || i >= 1 ? t = r = NaN : r <= 0 && (t = NaN), new on(t, r, i, l);
}
function kh(t) {
  if (t instanceof on) return new on(t.h, t.s, t.l, t.opacity);
  if (t instanceof Ci || (t = Pr(t)), !t) return new on();
  if (t instanceof on) return t;
  t = t.rgb();
  var r = t.r / 255, i = t.g / 255, l = t.b / 255, u = Math.min(r, i, l), c = Math.max(r, i, l), f = NaN, p = c - u, h = (c + u) / 2;
  return p ? (r === c ? f = (i - l) / p + (i < l) * 6 : i === c ? f = (l - r) / p + 2 : f = (r - i) / p + 4, p /= h < 0.5 ? c + u : 2 - c - u, f *= 60) : p = h > 0 && h < 1 ? 0 : f, new on(f, p, h, t.opacity);
}
function zv(t, r, i, l) {
  return arguments.length === 1 ? kh(t) : new on(t, r, i, l ?? 1);
}
function on(t, r, i, l) {
  this.h = +t, this.s = +r, this.l = +i, this.opacity = +l;
}
ec(on, zv, _h(Ci, {
  brighter(t) {
    return t = t == null ? sl : Math.pow(sl, t), new on(this.h, this.s, this.l * t, this.opacity);
  },
  darker(t) {
    return t = t == null ? mi : Math.pow(mi, t), new on(this.h, this.s, this.l * t, this.opacity);
  },
  rgb() {
    var t = this.h % 360 + (this.h < 0) * 360, r = isNaN(t) || isNaN(this.s) ? 0 : this.s, i = this.l, l = i + (i < 0.5 ? i : 1 - i) * r, u = 2 * i - l;
    return new Pt(
      Na(t >= 240 ? t - 240 : t + 120, u, l),
      Na(t, u, l),
      Na(t < 120 ? t + 240 : t - 120, u, l),
      this.opacity
    );
  },
  clamp() {
    return new on(ip(this.h), Ws(this.s), Ws(this.l), ll(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const t = ll(this.opacity);
    return `${t === 1 ? "hsl(" : "hsla("}${ip(this.h)}, ${Ws(this.s) * 100}%, ${Ws(this.l) * 100}%${t === 1 ? ")" : `, ${t})`}`;
  }
}));
function ip(t) {
  return t = (t || 0) % 360, t < 0 ? t + 360 : t;
}
function Ws(t) {
  return Math.max(0, Math.min(1, t || 0));
}
function Na(t, r, i) {
  return (t < 60 ? r + (i - r) * t / 60 : t < 180 ? i : t < 240 ? r + (i - r) * (240 - t) / 60 : r) * 255;
}
const tc = (t) => () => t;
function Rv(t, r) {
  return function(i) {
    return t + i * r;
  };
}
function Av(t, r, i) {
  return t = Math.pow(t, i), r = Math.pow(r, i) - t, i = 1 / i, function(l) {
    return Math.pow(t + l * r, i);
  };
}
function $v(t) {
  return (t = +t) == 1 ? Nh : function(r, i) {
    return i - r ? Av(r, i, t) : tc(isNaN(r) ? i : r);
  };
}
function Nh(t, r) {
  var i = r - t;
  return i ? Rv(t, i) : tc(isNaN(t) ? r : t);
}
const ul = (function t(r) {
  var i = $v(r);
  function l(u, c) {
    var f = i((u = ja(u)).r, (c = ja(c)).r), p = i(u.g, c.g), h = i(u.b, c.b), y = Nh(u.opacity, c.opacity);
    return function(g) {
      return u.r = f(g), u.g = p(g), u.b = h(g), u.opacity = y(g), u + "";
    };
  }
  return l.gamma = t, l;
})(1);
function Dv(t, r) {
  r || (r = []);
  var i = t ? Math.min(r.length, t.length) : 0, l = r.slice(), u;
  return function(c) {
    for (u = 0; u < i; ++u) l[u] = t[u] * (1 - c) + r[u] * c;
    return l;
  };
}
function Ov(t) {
  return ArrayBuffer.isView(t) && !(t instanceof DataView);
}
function Fv(t, r) {
  var i = r ? r.length : 0, l = t ? Math.min(i, t.length) : 0, u = new Array(l), c = new Array(i), f;
  for (f = 0; f < l; ++f) u[f] = fi(t[f], r[f]);
  for (; f < i; ++f) c[f] = r[f];
  return function(p) {
    for (f = 0; f < l; ++f) c[f] = u[f](p);
    return c;
  };
}
function jv(t, r) {
  var i = /* @__PURE__ */ new Date();
  return t = +t, r = +r, function(l) {
    return i.setTime(t * (1 - l) + r * l), i;
  };
}
function mn(t, r) {
  return t = +t, r = +r, function(i) {
    return t * (1 - i) + r * i;
  };
}
function bv(t, r) {
  var i = {}, l = {}, u;
  (t === null || typeof t != "object") && (t = {}), (r === null || typeof r != "object") && (r = {});
  for (u in r)
    u in t ? i[u] = fi(t[u], r[u]) : l[u] = r[u];
  return function(c) {
    for (u in i) l[u] = i[u](c);
    return l;
  };
}
var ba = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ca = new RegExp(ba.source, "g");
function Hv(t) {
  return function() {
    return t;
  };
}
function Bv(t) {
  return function(r) {
    return t(r) + "";
  };
}
function Ch(t, r) {
  var i = ba.lastIndex = Ca.lastIndex = 0, l, u, c, f = -1, p = [], h = [];
  for (t = t + "", r = r + ""; (l = ba.exec(t)) && (u = Ca.exec(r)); )
    (c = u.index) > i && (c = r.slice(i, c), p[f] ? p[f] += c : p[++f] = c), (l = l[0]) === (u = u[0]) ? p[f] ? p[f] += u : p[++f] = u : (p[++f] = null, h.push({ i: f, x: mn(l, u) })), i = Ca.lastIndex;
  return i < r.length && (c = r.slice(i), p[f] ? p[f] += c : p[++f] = c), p.length < 2 ? h[0] ? Bv(h[0].x) : Hv(r) : (r = h.length, function(y) {
    for (var g = 0, v; g < r; ++g) p[(v = h[g]).i] = v.x(y);
    return p.join("");
  });
}
function fi(t, r) {
  var i = typeof r, l;
  return r == null || i === "boolean" ? tc(r) : (i === "number" ? mn : i === "string" ? (l = Pr(r)) ? (r = l, ul) : Ch : r instanceof Pr ? ul : r instanceof Date ? jv : Ov(r) ? Dv : Array.isArray(r) ? Fv : typeof r.valueOf != "function" && typeof r.toString != "function" || isNaN(r) ? bv : mn)(t, r);
}
var sp = 180 / Math.PI, Ha = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Mh(t, r, i, l, u, c) {
  var f, p, h;
  return (f = Math.sqrt(t * t + r * r)) && (t /= f, r /= f), (h = t * i + r * l) && (i -= t * h, l -= r * h), (p = Math.sqrt(i * i + l * l)) && (i /= p, l /= p, h /= p), t * l < r * i && (t = -t, r = -r, h = -h, f = -f), {
    translateX: u,
    translateY: c,
    rotate: Math.atan2(r, t) * sp,
    skewX: Math.atan(h) * sp,
    scaleX: f,
    scaleY: p
  };
}
var Ys;
function Vv(t) {
  const r = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(t + "");
  return r.isIdentity ? Ha : Mh(r.a, r.b, r.c, r.d, r.e, r.f);
}
function Uv(t) {
  return t == null || (Ys || (Ys = document.createElementNS("http://www.w3.org/2000/svg", "g")), Ys.setAttribute("transform", t), !(t = Ys.transform.baseVal.consolidate())) ? Ha : (t = t.matrix, Mh(t.a, t.b, t.c, t.d, t.e, t.f));
}
function Ph(t, r, i, l) {
  function u(y) {
    return y.length ? y.pop() + " " : "";
  }
  function c(y, g, v, m, x, k) {
    if (y !== v || g !== m) {
      var E = x.push("translate(", null, r, null, i);
      k.push({ i: E - 4, x: mn(y, v) }, { i: E - 2, x: mn(g, m) });
    } else (v || m) && x.push("translate(" + v + r + m + i);
  }
  function f(y, g, v, m) {
    y !== g ? (y - g > 180 ? g += 360 : g - y > 180 && (y += 360), m.push({ i: v.push(u(v) + "rotate(", null, l) - 2, x: mn(y, g) })) : g && v.push(u(v) + "rotate(" + g + l);
  }
  function p(y, g, v, m) {
    y !== g ? m.push({ i: v.push(u(v) + "skewX(", null, l) - 2, x: mn(y, g) }) : g && v.push(u(v) + "skewX(" + g + l);
  }
  function h(y, g, v, m, x, k) {
    if (y !== v || g !== m) {
      var E = x.push(u(x) + "scale(", null, ",", null, ")");
      k.push({ i: E - 4, x: mn(y, v) }, { i: E - 2, x: mn(g, m) });
    } else (v !== 1 || m !== 1) && x.push(u(x) + "scale(" + v + "," + m + ")");
  }
  return function(y, g) {
    var v = [], m = [];
    return y = t(y), g = t(g), c(y.translateX, y.translateY, g.translateX, g.translateY, v, m), f(y.rotate, g.rotate, v, m), p(y.skewX, g.skewX, v, m), h(y.scaleX, y.scaleY, g.scaleX, g.scaleY, v, m), y = g = null, function(x) {
      for (var k = -1, E = m.length, N; ++k < E; ) v[(N = m[k]).i] = N.x(x);
      return v.join("");
    };
  };
}
var Wv = Ph(Vv, "px, ", "px)", "deg)"), Yv = Ph(Uv, ", ", ")", ")"), Xv = 1e-12;
function lp(t) {
  return ((t = Math.exp(t)) + 1 / t) / 2;
}
function Kv(t) {
  return ((t = Math.exp(t)) - 1 / t) / 2;
}
function Qv(t) {
  return ((t = Math.exp(2 * t)) - 1) / (t + 1);
}
const el = (function t(r, i, l) {
  function u(c, f) {
    var p = c[0], h = c[1], y = c[2], g = f[0], v = f[1], m = f[2], x = g - p, k = v - h, E = x * x + k * k, N, M;
    if (E < Xv)
      M = Math.log(m / y) / r, N = function(B) {
        return [
          p + B * x,
          h + B * k,
          y * Math.exp(r * B * M)
        ];
      };
    else {
      var R = Math.sqrt(E), S = (m * m - y * y + l * E) / (2 * y * i * R), P = (m * m - y * y - l * E) / (2 * m * i * R), A = Math.log(Math.sqrt(S * S + 1) - S), b = Math.log(Math.sqrt(P * P + 1) - P);
      M = (b - A) / r, N = function(B) {
        var V = B * M, ee = lp(A), oe = y / (i * R) * (ee * Qv(r * V + A) - Kv(A));
        return [
          p + oe * x,
          h + oe * k,
          y * ee / lp(r * V + A)
        ];
      };
    }
    return N.duration = M * 1e3 * r / Math.SQRT2, N;
  }
  return u.rho = function(c) {
    var f = Math.max(1e-3, +c), p = f * f, h = p * p;
    return t(f, p, h);
  }, u;
})(Math.SQRT2, 2, 4);
var ho = 0, ai = 0, li = 0, Th = 1e3, al, ci, cl = 0, Tr = 0, vl = 0, yi = typeof performance == "object" && performance.now ? performance : Date, Lh = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(t) {
  setTimeout(t, 17);
};
function nc() {
  return Tr || (Lh(Gv), Tr = yi.now() + vl);
}
function Gv() {
  Tr = 0;
}
function fl() {
  this._call = this._time = this._next = null;
}
fl.prototype = Ih.prototype = {
  constructor: fl,
  restart: function(t, r, i) {
    if (typeof t != "function") throw new TypeError("callback is not a function");
    i = (i == null ? nc() : +i) + (r == null ? 0 : +r), !this._next && ci !== this && (ci ? ci._next = this : al = this, ci = this), this._call = t, this._time = i, Ba();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Ba());
  }
};
function Ih(t, r, i) {
  var l = new fl();
  return l.restart(t, r, i), l;
}
function qv() {
  nc(), ++ho;
  for (var t = al, r; t; )
    (r = Tr - t._time) >= 0 && t._call.call(void 0, r), t = t._next;
  --ho;
}
function up() {
  Tr = (cl = yi.now()) + vl, ho = ai = 0;
  try {
    qv();
  } finally {
    ho = 0, Jv(), Tr = 0;
  }
}
function Zv() {
  var t = yi.now(), r = t - cl;
  r > Th && (vl -= r, cl = t);
}
function Jv() {
  for (var t, r = al, i, l = 1 / 0; r; )
    r._call ? (l > r._time && (l = r._time), t = r, r = r._next) : (i = r._next, r._next = null, r = t ? t._next = i : al = i);
  ci = t, Ba(l);
}
function Ba(t) {
  if (!ho) {
    ai && (ai = clearTimeout(ai));
    var r = t - Tr;
    r > 24 ? (t < 1 / 0 && (ai = setTimeout(up, t - yi.now() - vl)), li && (li = clearInterval(li))) : (li || (cl = yi.now(), li = setInterval(Zv, Th)), ho = 1, Lh(up));
  }
}
function ap(t, r, i) {
  var l = new fl();
  return r = r == null ? 0 : +r, l.restart((u) => {
    l.stop(), t(u + r);
  }, r, i), l;
}
var ew = gl("start", "end", "cancel", "interrupt"), tw = [], zh = 0, cp = 1, Va = 2, tl = 3, fp = 4, Ua = 5, nl = 6;
function wl(t, r, i, l, u, c) {
  var f = t.__transition;
  if (!f) t.__transition = {};
  else if (i in f) return;
  nw(t, i, {
    name: r,
    index: l,
    // For context during callback.
    group: u,
    // For context during callback.
    on: ew,
    tween: tw,
    time: c.time,
    delay: c.delay,
    duration: c.duration,
    ease: c.ease,
    timer: null,
    state: zh
  });
}
function rc(t, r) {
  var i = ln(t, r);
  if (i.state > zh) throw new Error("too late; already scheduled");
  return i;
}
function wn(t, r) {
  var i = ln(t, r);
  if (i.state > tl) throw new Error("too late; already running");
  return i;
}
function ln(t, r) {
  var i = t.__transition;
  if (!i || !(i = i[r])) throw new Error("transition not found");
  return i;
}
function nw(t, r, i) {
  var l = t.__transition, u;
  l[r] = i, i.timer = Ih(c, 0, i.time);
  function c(y) {
    i.state = cp, i.timer.restart(f, i.delay, i.time), i.delay <= y && f(y - i.delay);
  }
  function f(y) {
    var g, v, m, x;
    if (i.state !== cp) return h();
    for (g in l)
      if (x = l[g], x.name === i.name) {
        if (x.state === tl) return ap(f);
        x.state === fp ? (x.state = nl, x.timer.stop(), x.on.call("interrupt", t, t.__data__, x.index, x.group), delete l[g]) : +g < r && (x.state = nl, x.timer.stop(), x.on.call("cancel", t, t.__data__, x.index, x.group), delete l[g]);
      }
    if (ap(function() {
      i.state === tl && (i.state = fp, i.timer.restart(p, i.delay, i.time), p(y));
    }), i.state = Va, i.on.call("start", t, t.__data__, i.index, i.group), i.state === Va) {
      for (i.state = tl, u = new Array(m = i.tween.length), g = 0, v = -1; g < m; ++g)
        (x = i.tween[g].value.call(t, t.__data__, i.index, i.group)) && (u[++v] = x);
      u.length = v + 1;
    }
  }
  function p(y) {
    for (var g = y < i.duration ? i.ease.call(null, y / i.duration) : (i.timer.restart(h), i.state = Ua, 1), v = -1, m = u.length; ++v < m; )
      u[v].call(t, g);
    i.state === Ua && (i.on.call("end", t, t.__data__, i.index, i.group), h());
  }
  function h() {
    i.state = nl, i.timer.stop(), delete l[r];
    for (var y in l) return;
    delete t.__transition;
  }
}
function rl(t, r) {
  var i = t.__transition, l, u, c = !0, f;
  if (i) {
    r = r == null ? null : r + "";
    for (f in i) {
      if ((l = i[f]).name !== r) {
        c = !1;
        continue;
      }
      u = l.state > Va && l.state < Ua, l.state = nl, l.timer.stop(), l.on.call(u ? "interrupt" : "cancel", t, t.__data__, l.index, l.group), delete i[f];
    }
    c && delete t.__transition;
  }
}
function rw(t) {
  return this.each(function() {
    rl(this, t);
  });
}
function ow(t, r) {
  var i, l;
  return function() {
    var u = wn(this, t), c = u.tween;
    if (c !== i) {
      l = i = c;
      for (var f = 0, p = l.length; f < p; ++f)
        if (l[f].name === r) {
          l = l.slice(), l.splice(f, 1);
          break;
        }
    }
    u.tween = l;
  };
}
function iw(t, r, i) {
  var l, u;
  if (typeof i != "function") throw new Error();
  return function() {
    var c = wn(this, t), f = c.tween;
    if (f !== l) {
      u = (l = f).slice();
      for (var p = { name: r, value: i }, h = 0, y = u.length; h < y; ++h)
        if (u[h].name === r) {
          u[h] = p;
          break;
        }
      h === y && u.push(p);
    }
    c.tween = u;
  };
}
function sw(t, r) {
  var i = this._id;
  if (t += "", arguments.length < 2) {
    for (var l = ln(this.node(), i).tween, u = 0, c = l.length, f; u < c; ++u)
      if ((f = l[u]).name === t)
        return f.value;
    return null;
  }
  return this.each((r == null ? ow : iw)(i, t, r));
}
function oc(t, r, i) {
  var l = t._id;
  return t.each(function() {
    var u = wn(this, l);
    (u.value || (u.value = {}))[r] = i.apply(this, arguments);
  }), function(u) {
    return ln(u, l).value[r];
  };
}
function Rh(t, r) {
  var i;
  return (typeof r == "number" ? mn : r instanceof Pr ? ul : (i = Pr(r)) ? (r = i, ul) : Ch)(t, r);
}
function lw(t) {
  return function() {
    this.removeAttribute(t);
  };
}
function uw(t) {
  return function() {
    this.removeAttributeNS(t.space, t.local);
  };
}
function aw(t, r, i) {
  var l, u = i + "", c;
  return function() {
    var f = this.getAttribute(t);
    return f === u ? null : f === l ? c : c = r(l = f, i);
  };
}
function cw(t, r, i) {
  var l, u = i + "", c;
  return function() {
    var f = this.getAttributeNS(t.space, t.local);
    return f === u ? null : f === l ? c : c = r(l = f, i);
  };
}
function fw(t, r, i) {
  var l, u, c;
  return function() {
    var f, p = i(this), h;
    return p == null ? void this.removeAttribute(t) : (f = this.getAttribute(t), h = p + "", f === h ? null : f === l && h === u ? c : (u = h, c = r(l = f, p)));
  };
}
function dw(t, r, i) {
  var l, u, c;
  return function() {
    var f, p = i(this), h;
    return p == null ? void this.removeAttributeNS(t.space, t.local) : (f = this.getAttributeNS(t.space, t.local), h = p + "", f === h ? null : f === l && h === u ? c : (u = h, c = r(l = f, p)));
  };
}
function pw(t, r) {
  var i = yl(t), l = i === "transform" ? Yv : Rh;
  return this.attrTween(t, typeof r == "function" ? (i.local ? dw : fw)(i, l, oc(this, "attr." + t, r)) : r == null ? (i.local ? uw : lw)(i) : (i.local ? cw : aw)(i, l, r));
}
function hw(t, r) {
  return function(i) {
    this.setAttribute(t, r.call(this, i));
  };
}
function mw(t, r) {
  return function(i) {
    this.setAttributeNS(t.space, t.local, r.call(this, i));
  };
}
function gw(t, r) {
  var i, l;
  function u() {
    var c = r.apply(this, arguments);
    return c !== l && (i = (l = c) && mw(t, c)), i;
  }
  return u._value = r, u;
}
function yw(t, r) {
  var i, l;
  function u() {
    var c = r.apply(this, arguments);
    return c !== l && (i = (l = c) && hw(t, c)), i;
  }
  return u._value = r, u;
}
function vw(t, r) {
  var i = "attr." + t;
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (r == null) return this.tween(i, null);
  if (typeof r != "function") throw new Error();
  var l = yl(t);
  return this.tween(i, (l.local ? gw : yw)(l, r));
}
function ww(t, r) {
  return function() {
    rc(this, t).delay = +r.apply(this, arguments);
  };
}
function xw(t, r) {
  return r = +r, function() {
    rc(this, t).delay = r;
  };
}
function Sw(t) {
  var r = this._id;
  return arguments.length ? this.each((typeof t == "function" ? ww : xw)(r, t)) : ln(this.node(), r).delay;
}
function Ew(t, r) {
  return function() {
    wn(this, t).duration = +r.apply(this, arguments);
  };
}
function _w(t, r) {
  return r = +r, function() {
    wn(this, t).duration = r;
  };
}
function kw(t) {
  var r = this._id;
  return arguments.length ? this.each((typeof t == "function" ? Ew : _w)(r, t)) : ln(this.node(), r).duration;
}
function Nw(t, r) {
  if (typeof r != "function") throw new Error();
  return function() {
    wn(this, t).ease = r;
  };
}
function Cw(t) {
  var r = this._id;
  return arguments.length ? this.each(Nw(r, t)) : ln(this.node(), r).ease;
}
function Mw(t, r) {
  return function() {
    var i = r.apply(this, arguments);
    if (typeof i != "function") throw new Error();
    wn(this, t).ease = i;
  };
}
function Pw(t) {
  if (typeof t != "function") throw new Error();
  return this.each(Mw(this._id, t));
}
function Tw(t) {
  typeof t != "function" && (t = ch(t));
  for (var r = this._groups, i = r.length, l = new Array(i), u = 0; u < i; ++u)
    for (var c = r[u], f = c.length, p = l[u] = [], h, y = 0; y < f; ++y)
      (h = c[y]) && t.call(h, h.__data__, y, c) && p.push(h);
  return new In(l, this._parents, this._name, this._id);
}
function Lw(t) {
  if (t._id !== this._id) throw new Error();
  for (var r = this._groups, i = t._groups, l = r.length, u = i.length, c = Math.min(l, u), f = new Array(l), p = 0; p < c; ++p)
    for (var h = r[p], y = i[p], g = h.length, v = f[p] = new Array(g), m, x = 0; x < g; ++x)
      (m = h[x] || y[x]) && (v[x] = m);
  for (; p < l; ++p)
    f[p] = r[p];
  return new In(f, this._parents, this._name, this._id);
}
function Iw(t) {
  return (t + "").trim().split(/^|\s+/).every(function(r) {
    var i = r.indexOf(".");
    return i >= 0 && (r = r.slice(0, i)), !r || r === "start";
  });
}
function zw(t, r, i) {
  var l, u, c = Iw(r) ? rc : wn;
  return function() {
    var f = c(this, t), p = f.on;
    p !== l && (u = (l = p).copy()).on(r, i), f.on = u;
  };
}
function Rw(t, r) {
  var i = this._id;
  return arguments.length < 2 ? ln(this.node(), i).on.on(t) : this.each(zw(i, t, r));
}
function Aw(t) {
  return function() {
    var r = this.parentNode;
    for (var i in this.__transition) if (+i !== t) return;
    r && r.removeChild(this);
  };
}
function $w() {
  return this.on("end.remove", Aw(this._id));
}
function Dw(t) {
  var r = this._name, i = this._id;
  typeof t != "function" && (t = Za(t));
  for (var l = this._groups, u = l.length, c = new Array(u), f = 0; f < u; ++f)
    for (var p = l[f], h = p.length, y = c[f] = new Array(h), g, v, m = 0; m < h; ++m)
      (g = p[m]) && (v = t.call(g, g.__data__, m, p)) && ("__data__" in g && (v.__data__ = g.__data__), y[m] = v, wl(y[m], r, i, m, y, ln(g, i)));
  return new In(c, this._parents, r, i);
}
function Ow(t) {
  var r = this._name, i = this._id;
  typeof t != "function" && (t = ah(t));
  for (var l = this._groups, u = l.length, c = [], f = [], p = 0; p < u; ++p)
    for (var h = l[p], y = h.length, g, v = 0; v < y; ++v)
      if (g = h[v]) {
        for (var m = t.call(g, g.__data__, v, h), x, k = ln(g, i), E = 0, N = m.length; E < N; ++E)
          (x = m[E]) && wl(x, r, i, E, m, k);
        c.push(m), f.push(g);
      }
  return new In(c, f, r, i);
}
var Fw = Ni.prototype.constructor;
function jw() {
  return new Fw(this._groups, this._parents);
}
function bw(t, r) {
  var i, l, u;
  return function() {
    var c = po(this, t), f = (this.style.removeProperty(t), po(this, t));
    return c === f ? null : c === i && f === l ? u : u = r(i = c, l = f);
  };
}
function Ah(t) {
  return function() {
    this.style.removeProperty(t);
  };
}
function Hw(t, r, i) {
  var l, u = i + "", c;
  return function() {
    var f = po(this, t);
    return f === u ? null : f === l ? c : c = r(l = f, i);
  };
}
function Bw(t, r, i) {
  var l, u, c;
  return function() {
    var f = po(this, t), p = i(this), h = p + "";
    return p == null && (h = p = (this.style.removeProperty(t), po(this, t))), f === h ? null : f === l && h === u ? c : (u = h, c = r(l = f, p));
  };
}
function Vw(t, r) {
  var i, l, u, c = "style." + r, f = "end." + c, p;
  return function() {
    var h = wn(this, t), y = h.on, g = h.value[c] == null ? p || (p = Ah(r)) : void 0;
    (y !== i || u !== g) && (l = (i = y).copy()).on(f, u = g), h.on = l;
  };
}
function Uw(t, r, i) {
  var l = (t += "") == "transform" ? Wv : Rh;
  return r == null ? this.styleTween(t, bw(t, l)).on("end.style." + t, Ah(t)) : typeof r == "function" ? this.styleTween(t, Bw(t, l, oc(this, "style." + t, r))).each(Vw(this._id, t)) : this.styleTween(t, Hw(t, l, r), i).on("end.style." + t, null);
}
function Ww(t, r, i) {
  return function(l) {
    this.style.setProperty(t, r.call(this, l), i);
  };
}
function Yw(t, r, i) {
  var l, u;
  function c() {
    var f = r.apply(this, arguments);
    return f !== u && (l = (u = f) && Ww(t, f, i)), l;
  }
  return c._value = r, c;
}
function Xw(t, r, i) {
  var l = "style." + (t += "");
  if (arguments.length < 2) return (l = this.tween(l)) && l._value;
  if (r == null) return this.tween(l, null);
  if (typeof r != "function") throw new Error();
  return this.tween(l, Yw(t, r, i ?? ""));
}
function Kw(t) {
  return function() {
    this.textContent = t;
  };
}
function Qw(t) {
  return function() {
    var r = t(this);
    this.textContent = r ?? "";
  };
}
function Gw(t) {
  return this.tween("text", typeof t == "function" ? Qw(oc(this, "text", t)) : Kw(t == null ? "" : t + ""));
}
function qw(t) {
  return function(r) {
    this.textContent = t.call(this, r);
  };
}
function Zw(t) {
  var r, i;
  function l() {
    var u = t.apply(this, arguments);
    return u !== i && (r = (i = u) && qw(u)), r;
  }
  return l._value = t, l;
}
function Jw(t) {
  var r = "text";
  if (arguments.length < 1) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  return this.tween(r, Zw(t));
}
function e1() {
  for (var t = this._name, r = this._id, i = $h(), l = this._groups, u = l.length, c = 0; c < u; ++c)
    for (var f = l[c], p = f.length, h, y = 0; y < p; ++y)
      if (h = f[y]) {
        var g = ln(h, r);
        wl(h, t, i, y, f, {
          time: g.time + g.delay + g.duration,
          delay: 0,
          duration: g.duration,
          ease: g.ease
        });
      }
  return new In(l, this._parents, t, i);
}
function t1() {
  var t, r, i = this, l = i._id, u = i.size();
  return new Promise(function(c, f) {
    var p = { value: f }, h = { value: function() {
      --u === 0 && c();
    } };
    i.each(function() {
      var y = wn(this, l), g = y.on;
      g !== t && (r = (t = g).copy(), r._.cancel.push(p), r._.interrupt.push(p), r._.end.push(h)), y.on = r;
    }), u === 0 && c();
  });
}
var n1 = 0;
function In(t, r, i, l) {
  this._groups = t, this._parents = r, this._name = i, this._id = l;
}
function $h() {
  return ++n1;
}
var Pn = Ni.prototype;
In.prototype = {
  constructor: In,
  select: Dw,
  selectAll: Ow,
  selectChild: Pn.selectChild,
  selectChildren: Pn.selectChildren,
  filter: Tw,
  merge: Lw,
  selection: jw,
  transition: e1,
  call: Pn.call,
  nodes: Pn.nodes,
  node: Pn.node,
  size: Pn.size,
  empty: Pn.empty,
  each: Pn.each,
  on: Rw,
  attr: pw,
  attrTween: vw,
  style: Uw,
  styleTween: Xw,
  text: Gw,
  textTween: Jw,
  remove: $w,
  tween: sw,
  delay: Sw,
  duration: kw,
  ease: Cw,
  easeVarying: Pw,
  end: t1,
  [Symbol.iterator]: Pn[Symbol.iterator]
};
function r1(t) {
  return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
}
var o1 = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: r1
};
function i1(t, r) {
  for (var i; !(i = t.__transition) || !(i = i[r]); )
    if (!(t = t.parentNode))
      throw new Error(`transition ${r} not found`);
  return i;
}
function s1(t) {
  var r, i;
  t instanceof In ? (r = t._id, t = t._name) : (r = $h(), (i = o1).time = nc(), t = t == null ? null : t + "");
  for (var l = this._groups, u = l.length, c = 0; c < u; ++c)
    for (var f = l[c], p = f.length, h, y = 0; y < p; ++y)
      (h = f[y]) && wl(h, t, r, y, f, i || i1(h, r));
  return new In(l, this._parents, t, r);
}
Ni.prototype.interrupt = rw;
Ni.prototype.transition = s1;
const Xs = (t) => () => t;
function l1(t, {
  sourceEvent: r,
  target: i,
  transform: l,
  dispatch: u
}) {
  Object.defineProperties(this, {
    type: { value: t, enumerable: !0, configurable: !0 },
    sourceEvent: { value: r, enumerable: !0, configurable: !0 },
    target: { value: i, enumerable: !0, configurable: !0 },
    transform: { value: l, enumerable: !0, configurable: !0 },
    _: { value: u }
  });
}
function Ln(t, r, i) {
  this.k = t, this.x = r, this.y = i;
}
Ln.prototype = {
  constructor: Ln,
  scale: function(t) {
    return t === 1 ? this : new Ln(this.k * t, this.x, this.y);
  },
  translate: function(t, r) {
    return t === 0 & r === 0 ? this : new Ln(this.k, this.x + this.k * t, this.y + this.k * r);
  },
  apply: function(t) {
    return [t[0] * this.k + this.x, t[1] * this.k + this.y];
  },
  applyX: function(t) {
    return t * this.k + this.x;
  },
  applyY: function(t) {
    return t * this.k + this.y;
  },
  invert: function(t) {
    return [(t[0] - this.x) / this.k, (t[1] - this.y) / this.k];
  },
  invertX: function(t) {
    return (t - this.x) / this.k;
  },
  invertY: function(t) {
    return (t - this.y) / this.k;
  },
  rescaleX: function(t) {
    return t.copy().domain(t.range().map(this.invertX, this).map(t.invert, t));
  },
  rescaleY: function(t) {
    return t.copy().domain(t.range().map(this.invertY, this).map(t.invert, t));
  },
  toString: function() {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  }
};
var xl = new Ln(1, 0, 0);
Dh.prototype = Ln.prototype;
function Dh(t) {
  for (; !t.__zoom; ) if (!(t = t.parentNode)) return xl;
  return t.__zoom;
}
function Ma(t) {
  t.stopImmediatePropagation();
}
function ui(t) {
  t.preventDefault(), t.stopImmediatePropagation();
}
function u1(t) {
  return (!t.ctrlKey || t.type === "wheel") && !t.button;
}
function a1() {
  var t = this;
  return t instanceof SVGElement ? (t = t.ownerSVGElement || t, t.hasAttribute("viewBox") ? (t = t.viewBox.baseVal, [[t.x, t.y], [t.x + t.width, t.y + t.height]]) : [[0, 0], [t.width.baseVal.value, t.height.baseVal.value]]) : [[0, 0], [t.clientWidth, t.clientHeight]];
}
function dp() {
  return this.__zoom || xl;
}
function c1(t) {
  return -t.deltaY * (t.deltaMode === 1 ? 0.05 : t.deltaMode ? 1 : 2e-3) * (t.ctrlKey ? 10 : 1);
}
function f1() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function d1(t, r, i) {
  var l = t.invertX(r[0][0]) - i[0][0], u = t.invertX(r[1][0]) - i[1][0], c = t.invertY(r[0][1]) - i[0][1], f = t.invertY(r[1][1]) - i[1][1];
  return t.translate(
    u > l ? (l + u) / 2 : Math.min(0, l) || Math.max(0, u),
    f > c ? (c + f) / 2 : Math.min(0, c) || Math.max(0, f)
  );
}
function Oh() {
  var t = u1, r = a1, i = d1, l = c1, u = f1, c = [0, 1 / 0], f = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], p = 250, h = el, y = gl("start", "zoom", "end"), g, v, m, x = 500, k = 150, E = 0, N = 10;
  function M(C) {
    C.property("__zoom", dp).on("wheel.zoom", V, { passive: !1 }).on("mousedown.zoom", ee).on("dblclick.zoom", oe).filter(u).on("touchstart.zoom", Z).on("touchmove.zoom", te).on("touchend.zoom touchcancel.zoom", J).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  M.transform = function(C, H, D, j) {
    var z = C.selection ? C.selection() : C;
    z.property("__zoom", dp), C !== z ? A(C, H, D, j) : z.interrupt().each(function() {
      b(this, arguments).event(j).start().zoom(null, typeof H == "function" ? H.apply(this, arguments) : H).end();
    });
  }, M.scaleBy = function(C, H, D, j) {
    M.scaleTo(C, function() {
      var z = this.__zoom.k, L = typeof H == "function" ? H.apply(this, arguments) : H;
      return z * L;
    }, D, j);
  }, M.scaleTo = function(C, H, D, j) {
    M.transform(C, function() {
      var z = r.apply(this, arguments), L = this.__zoom, O = D == null ? P(z) : typeof D == "function" ? D.apply(this, arguments) : D, _ = L.invert(O), F = typeof H == "function" ? H.apply(this, arguments) : H;
      return i(S(R(L, F), O, _), z, f);
    }, D, j);
  }, M.translateBy = function(C, H, D, j) {
    M.transform(C, function() {
      return i(this.__zoom.translate(
        typeof H == "function" ? H.apply(this, arguments) : H,
        typeof D == "function" ? D.apply(this, arguments) : D
      ), r.apply(this, arguments), f);
    }, null, j);
  }, M.translateTo = function(C, H, D, j, z) {
    M.transform(C, function() {
      var L = r.apply(this, arguments), O = this.__zoom, _ = j == null ? P(L) : typeof j == "function" ? j.apply(this, arguments) : j;
      return i(xl.translate(_[0], _[1]).scale(O.k).translate(
        typeof H == "function" ? -H.apply(this, arguments) : -H,
        typeof D == "function" ? -D.apply(this, arguments) : -D
      ), L, f);
    }, j, z);
  };
  function R(C, H) {
    return H = Math.max(c[0], Math.min(c[1], H)), H === C.k ? C : new Ln(H, C.x, C.y);
  }
  function S(C, H, D) {
    var j = H[0] - D[0] * C.k, z = H[1] - D[1] * C.k;
    return j === C.x && z === C.y ? C : new Ln(C.k, j, z);
  }
  function P(C) {
    return [(+C[0][0] + +C[1][0]) / 2, (+C[0][1] + +C[1][1]) / 2];
  }
  function A(C, H, D, j) {
    C.on("start.zoom", function() {
      b(this, arguments).event(j).start();
    }).on("interrupt.zoom end.zoom", function() {
      b(this, arguments).event(j).end();
    }).tween("zoom", function() {
      var z = this, L = arguments, O = b(z, L).event(j), _ = r.apply(z, L), F = D == null ? P(_) : typeof D == "function" ? D.apply(z, L) : D, K = Math.max(_[1][0] - _[0][0], _[1][1] - _[0][1]), X = z.__zoom, ue = typeof H == "function" ? H.apply(z, L) : H, ce = h(X.invert(F).concat(K / X.k), ue.invert(F).concat(K / ue.k));
      return function(fe) {
        if (fe === 1) fe = ue;
        else {
          var se = ce(fe), de = K / se[2];
          fe = new Ln(de, F[0] - se[0] * de, F[1] - se[1] * de);
        }
        O.zoom(null, fe);
      };
    });
  }
  function b(C, H, D) {
    return !D && C.__zooming || new B(C, H);
  }
  function B(C, H) {
    this.that = C, this.args = H, this.active = 0, this.sourceEvent = null, this.extent = r.apply(C, H), this.taps = 0;
  }
  B.prototype = {
    event: function(C) {
      return C && (this.sourceEvent = C), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(C, H) {
      return this.mouse && C !== "mouse" && (this.mouse[1] = H.invert(this.mouse[0])), this.touch0 && C !== "touch" && (this.touch0[1] = H.invert(this.touch0[0])), this.touch1 && C !== "touch" && (this.touch1[1] = H.invert(this.touch1[0])), this.that.__zoom = H, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(C) {
      var H = Ft(this.that).datum();
      y.call(
        C,
        this.that,
        new l1(C, {
          sourceEvent: this.sourceEvent,
          target: M,
          transform: this.that.__zoom,
          dispatch: y
        }),
        H
      );
    }
  };
  function V(C, ...H) {
    if (!t.apply(this, arguments)) return;
    var D = b(this, H).event(C), j = this.__zoom, z = Math.max(c[0], Math.min(c[1], j.k * Math.pow(2, l.apply(this, arguments)))), L = rn(C);
    if (D.wheel)
      (D.mouse[0][0] !== L[0] || D.mouse[0][1] !== L[1]) && (D.mouse[1] = j.invert(D.mouse[0] = L)), clearTimeout(D.wheel);
    else {
      if (j.k === z) return;
      D.mouse = [L, j.invert(L)], rl(this), D.start();
    }
    ui(C), D.wheel = setTimeout(O, k), D.zoom("mouse", i(S(R(j, z), D.mouse[0], D.mouse[1]), D.extent, f));
    function O() {
      D.wheel = null, D.end();
    }
  }
  function ee(C, ...H) {
    if (m || !t.apply(this, arguments)) return;
    var D = C.currentTarget, j = b(this, H, !0).event(C), z = Ft(C.view).on("mousemove.zoom", F, !0).on("mouseup.zoom", K, !0), L = rn(C, D), O = C.clientX, _ = C.clientY;
    xh(C.view), Ma(C), j.mouse = [L, this.__zoom.invert(L)], rl(this), j.start();
    function F(X) {
      if (ui(X), !j.moved) {
        var ue = X.clientX - O, ce = X.clientY - _;
        j.moved = ue * ue + ce * ce > E;
      }
      j.event(X).zoom("mouse", i(S(j.that.__zoom, j.mouse[0] = rn(X, D), j.mouse[1]), j.extent, f));
    }
    function K(X) {
      z.on("mousemove.zoom mouseup.zoom", null), Sh(X.view, j.moved), ui(X), j.event(X).end();
    }
  }
  function oe(C, ...H) {
    if (t.apply(this, arguments)) {
      var D = this.__zoom, j = rn(C.changedTouches ? C.changedTouches[0] : C, this), z = D.invert(j), L = D.k * (C.shiftKey ? 0.5 : 2), O = i(S(R(D, L), j, z), r.apply(this, H), f);
      ui(C), p > 0 ? Ft(this).transition().duration(p).call(A, O, j, C) : Ft(this).call(M.transform, O, j, C);
    }
  }
  function Z(C, ...H) {
    if (t.apply(this, arguments)) {
      var D = C.touches, j = D.length, z = b(this, H, C.changedTouches.length === j).event(C), L, O, _, F;
      for (Ma(C), O = 0; O < j; ++O)
        _ = D[O], F = rn(_, this), F = [F, this.__zoom.invert(F), _.identifier], z.touch0 ? !z.touch1 && z.touch0[2] !== F[2] && (z.touch1 = F, z.taps = 0) : (z.touch0 = F, L = !0, z.taps = 1 + !!g);
      g && (g = clearTimeout(g)), L && (z.taps < 2 && (v = F[0], g = setTimeout(function() {
        g = null;
      }, x)), rl(this), z.start());
    }
  }
  function te(C, ...H) {
    if (this.__zooming) {
      var D = b(this, H).event(C), j = C.changedTouches, z = j.length, L, O, _, F;
      for (ui(C), L = 0; L < z; ++L)
        O = j[L], _ = rn(O, this), D.touch0 && D.touch0[2] === O.identifier ? D.touch0[0] = _ : D.touch1 && D.touch1[2] === O.identifier && (D.touch1[0] = _);
      if (O = D.that.__zoom, D.touch1) {
        var K = D.touch0[0], X = D.touch0[1], ue = D.touch1[0], ce = D.touch1[1], fe = (fe = ue[0] - K[0]) * fe + (fe = ue[1] - K[1]) * fe, se = (se = ce[0] - X[0]) * se + (se = ce[1] - X[1]) * se;
        O = R(O, Math.sqrt(fe / se)), _ = [(K[0] + ue[0]) / 2, (K[1] + ue[1]) / 2], F = [(X[0] + ce[0]) / 2, (X[1] + ce[1]) / 2];
      } else if (D.touch0) _ = D.touch0[0], F = D.touch0[1];
      else return;
      D.zoom("touch", i(S(O, _, F), D.extent, f));
    }
  }
  function J(C, ...H) {
    if (this.__zooming) {
      var D = b(this, H).event(C), j = C.changedTouches, z = j.length, L, O;
      for (Ma(C), m && clearTimeout(m), m = setTimeout(function() {
        m = null;
      }, x), L = 0; L < z; ++L)
        O = j[L], D.touch0 && D.touch0[2] === O.identifier ? delete D.touch0 : D.touch1 && D.touch1[2] === O.identifier && delete D.touch1;
      if (D.touch1 && !D.touch0 && (D.touch0 = D.touch1, delete D.touch1), D.touch0) D.touch0[1] = this.__zoom.invert(D.touch0[0]);
      else if (D.end(), D.taps === 2 && (O = rn(O, this), Math.hypot(v[0] - O[0], v[1] - O[1]) < N)) {
        var _ = Ft(this).on("dblclick.zoom");
        _ && _.apply(this, arguments);
      }
    }
  }
  return M.wheelDelta = function(C) {
    return arguments.length ? (l = typeof C == "function" ? C : Xs(+C), M) : l;
  }, M.filter = function(C) {
    return arguments.length ? (t = typeof C == "function" ? C : Xs(!!C), M) : t;
  }, M.touchable = function(C) {
    return arguments.length ? (u = typeof C == "function" ? C : Xs(!!C), M) : u;
  }, M.extent = function(C) {
    return arguments.length ? (r = typeof C == "function" ? C : Xs([[+C[0][0], +C[0][1]], [+C[1][0], +C[1][1]]]), M) : r;
  }, M.scaleExtent = function(C) {
    return arguments.length ? (c[0] = +C[0], c[1] = +C[1], M) : [c[0], c[1]];
  }, M.translateExtent = function(C) {
    return arguments.length ? (f[0][0] = +C[0][0], f[1][0] = +C[1][0], f[0][1] = +C[0][1], f[1][1] = +C[1][1], M) : [[f[0][0], f[0][1]], [f[1][0], f[1][1]]];
  }, M.constrain = function(C) {
    return arguments.length ? (i = C, M) : i;
  }, M.duration = function(C) {
    return arguments.length ? (p = +C, M) : p;
  }, M.interpolate = function(C) {
    return arguments.length ? (h = C, M) : h;
  }, M.on = function() {
    var C = y.on.apply(y, arguments);
    return C === y ? M : C;
  }, M.clickDistance = function(C) {
    return arguments.length ? (E = (C = +C) * C, M) : Math.sqrt(E);
  }, M.tapDistance = function(C) {
    return arguments.length ? (N = +C, M) : N;
  }, M;
}
const vn = {
  error001: () => "[React Flow]: Seems like you have not used zustand provider as an ancestor. Help: https://reactflow.dev/error#001",
  error002: () => "It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",
  error003: (t) => `Node type "${t}" not found. Using fallback type "default".`,
  error004: () => "The React Flow parent container needs a width and a height to render the graph.",
  error005: () => "Only child nodes can use a parent extent.",
  error006: () => "Can't create edge. An edge needs a source and a target.",
  error007: (t) => `The old edge with id=${t} does not exist.`,
  error009: (t) => `Marker type "${t}" doesn't exist.`,
  error008: (t, { id: r, sourceHandle: i, targetHandle: l }) => `Couldn't create edge for ${t} handle id: "${t === "source" ? i : l}", edge id: ${r}.`,
  error010: () => "Handle: No node id found. Make sure to only use a Handle inside a custom Node.",
  error011: (t) => `Edge type "${t}" not found. Using fallback type "default".`,
  error012: (t) => `Node with id "${t}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,
  error013: (t = "react") => `It seems that you haven't loaded the styles. Please import '@xyflow/${t}/dist/style.css' or base.css to make sure everything is working properly.`,
  error014: () => "useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",
  error015: () => "It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs."
}, vi = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], Fh = ["Enter", " ", "Escape"], jh = {
  "node.a11yDescription.default": "Press enter or space to select a node. Press delete to remove it and escape to cancel.",
  "node.a11yDescription.keyboardDisabled": "Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.",
  "node.a11yDescription.ariaLiveMessage": ({ direction: t, x: r, y: i }) => `Moved selected node ${t}. New position, x: ${r}, y: ${i}`,
  "edge.a11yDescription.default": "Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.",
  // Control elements
  "controls.ariaLabel": "Control Panel",
  "controls.zoomIn.ariaLabel": "Zoom In",
  "controls.zoomOut.ariaLabel": "Zoom Out",
  "controls.fitView.ariaLabel": "Fit View",
  "controls.interactive.ariaLabel": "Toggle Interactivity",
  // Mini map
  "minimap.ariaLabel": "Mini Map",
  // Handle
  "handle.ariaLabel": "Handle"
};
var mo;
(function(t) {
  t.Strict = "strict", t.Loose = "loose";
})(mo || (mo = {}));
var Mr;
(function(t) {
  t.Free = "free", t.Vertical = "vertical", t.Horizontal = "horizontal";
})(Mr || (Mr = {}));
var wi;
(function(t) {
  t.Partial = "partial", t.Full = "full";
})(wi || (wi = {}));
const bh = {
  inProgress: !1,
  isValid: null,
  from: null,
  fromHandle: null,
  fromPosition: null,
  fromNode: null,
  to: null,
  toHandle: null,
  toPosition: null,
  toNode: null
};
var rr;
(function(t) {
  t.Bezier = "default", t.Straight = "straight", t.Step = "step", t.SmoothStep = "smoothstep", t.SimpleBezier = "simplebezier";
})(rr || (rr = {}));
var xi;
(function(t) {
  t.Arrow = "arrow", t.ArrowClosed = "arrowclosed";
})(xi || (xi = {}));
var we;
(function(t) {
  t.Left = "left", t.Top = "top", t.Right = "right", t.Bottom = "bottom";
})(we || (we = {}));
const pp = {
  [we.Left]: we.Right,
  [we.Right]: we.Left,
  [we.Top]: we.Bottom,
  [we.Bottom]: we.Top
};
function Hh(t) {
  return t === null ? null : t ? "valid" : "invalid";
}
const Bh = (t) => "id" in t && "source" in t && "target" in t, p1 = (t) => "id" in t && "position" in t && !("source" in t) && !("target" in t), ic = (t) => "id" in t && "internals" in t && !("source" in t) && !("target" in t), Mi = (t, r = [0, 0]) => {
  const { width: i, height: l } = zn(t), u = t.origin ?? r, c = i * u[0], f = l * u[1];
  return {
    x: t.position.x - c,
    y: t.position.y - f
  };
}, h1 = (t, r = { nodeOrigin: [0, 0] }) => {
  if (t.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  const i = t.reduce((l, u) => {
    const c = typeof u == "string";
    let f = !r.nodeLookup && !c ? u : void 0;
    r.nodeLookup && (f = c ? r.nodeLookup.get(u) : ic(u) ? u : r.nodeLookup.get(u.id));
    const p = f ? dl(f, r.nodeOrigin) : { x: 0, y: 0, x2: 0, y2: 0 };
    return Sl(l, p);
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return El(i);
}, Pi = (t, r = {}) => {
  if (t.size === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let i = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 };
  return t.forEach((l) => {
    if (r.filter === void 0 || r.filter(l)) {
      const u = dl(l);
      i = Sl(i, u);
    }
  }), El(i);
}, sc = (t, r, [i, l, u] = [0, 0, 1], c = !1, f = !1) => {
  const p = {
    ...Ti(r, [i, l, u]),
    width: r.width / u,
    height: r.height / u
  }, h = [];
  for (const y of t.values()) {
    const { measured: g, selectable: v = !0, hidden: m = !1 } = y;
    if (f && !v || m)
      continue;
    const x = g.width ?? y.width ?? y.initialWidth ?? null, k = g.height ?? y.height ?? y.initialHeight ?? null, E = Si(p, yo(y)), N = (x ?? 0) * (k ?? 0), M = c && E > 0;
    (!y.internals.handleBounds || M || E >= N || y.dragging) && h.push(y);
  }
  return h;
}, m1 = (t, r) => {
  const i = /* @__PURE__ */ new Set();
  return t.forEach((l) => {
    i.add(l.id);
  }), r.filter((l) => i.has(l.source) || i.has(l.target));
};
function g1(t, r) {
  const i = /* @__PURE__ */ new Map(), l = r != null && r.nodes ? new Set(r.nodes.map((u) => u.id)) : null;
  return t.forEach((u) => {
    u.measured.width && u.measured.height && ((r == null ? void 0 : r.includeHiddenNodes) || !u.hidden) && (!l || l.has(u.id)) && i.set(u.id, u);
  }), i;
}
async function y1({ nodes: t, width: r, height: i, panZoom: l, minZoom: u, maxZoom: c }, f) {
  if (t.size === 0)
    return Promise.resolve(!0);
  const p = g1(t, f), h = Pi(p), y = lc(h, r, i, (f == null ? void 0 : f.minZoom) ?? u, (f == null ? void 0 : f.maxZoom) ?? c, (f == null ? void 0 : f.padding) ?? 0.1);
  return await l.setViewport(y, {
    duration: f == null ? void 0 : f.duration,
    ease: f == null ? void 0 : f.ease,
    interpolate: f == null ? void 0 : f.interpolate
  }), Promise.resolve(!0);
}
function Vh({ nodeId: t, nextPosition: r, nodeLookup: i, nodeOrigin: l = [0, 0], nodeExtent: u, onError: c }) {
  const f = i.get(t), p = f.parentId ? i.get(f.parentId) : void 0, { x: h, y } = p ? p.internals.positionAbsolute : { x: 0, y: 0 }, g = f.origin ?? l;
  let v = u;
  if (f.extent === "parent" && !f.expandParent)
    if (!p)
      c == null || c("005", vn.error005());
    else {
      const x = p.measured.width, k = p.measured.height;
      x && k && (v = [
        [h, y],
        [h + x, y + k]
      ]);
    }
  else p && vo(f.extent) && (v = [
    [f.extent[0][0] + h, f.extent[0][1] + y],
    [f.extent[1][0] + h, f.extent[1][1] + y]
  ]);
  const m = vo(v) ? Lr(r, v, f.measured) : r;
  return (f.measured.width === void 0 || f.measured.height === void 0) && (c == null || c("015", vn.error015())), {
    position: {
      x: m.x - h + (f.measured.width ?? 0) * g[0],
      y: m.y - y + (f.measured.height ?? 0) * g[1]
    },
    positionAbsolute: m
  };
}
async function v1({ nodesToRemove: t = [], edgesToRemove: r = [], nodes: i, edges: l, onBeforeDelete: u }) {
  const c = new Set(t.map((m) => m.id)), f = [];
  for (const m of i) {
    if (m.deletable === !1)
      continue;
    const x = c.has(m.id), k = !x && m.parentId && f.find((E) => E.id === m.parentId);
    (x || k) && f.push(m);
  }
  const p = new Set(r.map((m) => m.id)), h = l.filter((m) => m.deletable !== !1), g = m1(f, h);
  for (const m of h)
    p.has(m.id) && !g.find((k) => k.id === m.id) && g.push(m);
  if (!u)
    return {
      edges: g,
      nodes: f
    };
  const v = await u({
    nodes: f,
    edges: g
  });
  return typeof v == "boolean" ? v ? { edges: g, nodes: f } : { edges: [], nodes: [] } : v;
}
const go = (t, r = 0, i = 1) => Math.min(Math.max(t, r), i), Lr = (t = { x: 0, y: 0 }, r, i) => ({
  x: go(t.x, r[0][0], r[1][0] - ((i == null ? void 0 : i.width) ?? 0)),
  y: go(t.y, r[0][1], r[1][1] - ((i == null ? void 0 : i.height) ?? 0))
});
function Uh(t, r, i) {
  const { width: l, height: u } = zn(i), { x: c, y: f } = i.internals.positionAbsolute;
  return Lr(t, [
    [c, f],
    [c + l, f + u]
  ], r);
}
const hp = (t, r, i) => t < r ? go(Math.abs(t - r), 1, r) / r : t > i ? -go(Math.abs(t - i), 1, r) / r : 0, Wh = (t, r, i = 15, l = 40) => {
  const u = hp(t.x, l, r.width - l) * i, c = hp(t.y, l, r.height - l) * i;
  return [u, c];
}, Sl = (t, r) => ({
  x: Math.min(t.x, r.x),
  y: Math.min(t.y, r.y),
  x2: Math.max(t.x2, r.x2),
  y2: Math.max(t.y2, r.y2)
}), Wa = ({ x: t, y: r, width: i, height: l }) => ({
  x: t,
  y: r,
  x2: t + i,
  y2: r + l
}), El = ({ x: t, y: r, x2: i, y2: l }) => ({
  x: t,
  y: r,
  width: i - t,
  height: l - r
}), yo = (t, r = [0, 0]) => {
  var u, c;
  const { x: i, y: l } = ic(t) ? t.internals.positionAbsolute : Mi(t, r);
  return {
    x: i,
    y: l,
    width: ((u = t.measured) == null ? void 0 : u.width) ?? t.width ?? t.initialWidth ?? 0,
    height: ((c = t.measured) == null ? void 0 : c.height) ?? t.height ?? t.initialHeight ?? 0
  };
}, dl = (t, r = [0, 0]) => {
  var u, c;
  const { x: i, y: l } = ic(t) ? t.internals.positionAbsolute : Mi(t, r);
  return {
    x: i,
    y: l,
    x2: i + (((u = t.measured) == null ? void 0 : u.width) ?? t.width ?? t.initialWidth ?? 0),
    y2: l + (((c = t.measured) == null ? void 0 : c.height) ?? t.height ?? t.initialHeight ?? 0)
  };
}, Yh = (t, r) => El(Sl(Wa(t), Wa(r))), Si = (t, r) => {
  const i = Math.max(0, Math.min(t.x + t.width, r.x + r.width) - Math.max(t.x, r.x)), l = Math.max(0, Math.min(t.y + t.height, r.y + r.height) - Math.max(t.y, r.y));
  return Math.ceil(i * l);
}, mp = (t) => sn(t.width) && sn(t.height) && sn(t.x) && sn(t.y), sn = (t) => !isNaN(t) && isFinite(t), w1 = (t, r) => {
}, _l = (t, r = [1, 1]) => ({
  x: r[0] * Math.round(t.x / r[0]),
  y: r[1] * Math.round(t.y / r[1])
}), Ti = ({ x: t, y: r }, [i, l, u], c = !1, f = [1, 1]) => {
  const p = {
    x: (t - i) / u,
    y: (r - l) / u
  };
  return c ? _l(p, f) : p;
}, pl = ({ x: t, y: r }, [i, l, u]) => ({
  x: t * u + i,
  y: r * u + l
});
function so(t, r) {
  if (typeof t == "number")
    return Math.floor((r - r / (1 + t)) * 0.5);
  if (typeof t == "string" && t.endsWith("px")) {
    const i = parseFloat(t);
    if (!Number.isNaN(i))
      return Math.floor(i);
  }
  if (typeof t == "string" && t.endsWith("%")) {
    const i = parseFloat(t);
    if (!Number.isNaN(i))
      return Math.floor(r * i * 0.01);
  }
  return console.error(`[React Flow] The padding value "${t}" is invalid. Please provide a number or a string with a valid unit (px or %).`), 0;
}
function x1(t, r, i) {
  if (typeof t == "string" || typeof t == "number") {
    const l = so(t, i), u = so(t, r);
    return {
      top: l,
      right: u,
      bottom: l,
      left: u,
      x: u * 2,
      y: l * 2
    };
  }
  if (typeof t == "object") {
    const l = so(t.top ?? t.y ?? 0, i), u = so(t.bottom ?? t.y ?? 0, i), c = so(t.left ?? t.x ?? 0, r), f = so(t.right ?? t.x ?? 0, r);
    return { top: l, right: f, bottom: u, left: c, x: c + f, y: l + u };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function S1(t, r, i, l, u, c) {
  const { x: f, y: p } = pl(t, [r, i, l]), { x: h, y } = pl({ x: t.x + t.width, y: t.y + t.height }, [r, i, l]), g = u - h, v = c - y;
  return {
    left: Math.floor(f),
    top: Math.floor(p),
    right: Math.floor(g),
    bottom: Math.floor(v)
  };
}
const lc = (t, r, i, l, u, c) => {
  const f = x1(c, r, i), p = (r - f.x) / t.width, h = (i - f.y) / t.height, y = Math.min(p, h), g = go(y, l, u), v = t.x + t.width / 2, m = t.y + t.height / 2, x = r / 2 - v * g, k = i / 2 - m * g, E = S1(t, x, k, g, r, i), N = {
    left: Math.min(E.left - f.left, 0),
    top: Math.min(E.top - f.top, 0),
    right: Math.min(E.right - f.right, 0),
    bottom: Math.min(E.bottom - f.bottom, 0)
  };
  return {
    x: x - N.left + N.right,
    y: k - N.top + N.bottom,
    zoom: g
  };
}, hl = () => {
  var t;
  return typeof navigator < "u" && ((t = navigator == null ? void 0 : navigator.userAgent) == null ? void 0 : t.indexOf("Mac")) >= 0;
};
function vo(t) {
  return t !== void 0 && t !== "parent";
}
function zn(t) {
  var r, i;
  return {
    width: ((r = t.measured) == null ? void 0 : r.width) ?? t.width ?? t.initialWidth ?? 0,
    height: ((i = t.measured) == null ? void 0 : i.height) ?? t.height ?? t.initialHeight ?? 0
  };
}
function Xh(t) {
  var r, i;
  return (((r = t.measured) == null ? void 0 : r.width) ?? t.width ?? t.initialWidth) !== void 0 && (((i = t.measured) == null ? void 0 : i.height) ?? t.height ?? t.initialHeight) !== void 0;
}
function Kh(t, r = { width: 0, height: 0 }, i, l, u) {
  const c = { ...t }, f = l.get(i);
  if (f) {
    const p = f.origin || u;
    c.x += f.internals.positionAbsolute.x - (r.width ?? 0) * p[0], c.y += f.internals.positionAbsolute.y - (r.height ?? 0) * p[1];
  }
  return c;
}
function gp(t, r) {
  if (t.size !== r.size)
    return !1;
  for (const i of t)
    if (!r.has(i))
      return !1;
  return !0;
}
function E1() {
  let t, r;
  return { promise: new Promise((l, u) => {
    t = l, r = u;
  }), resolve: t, reject: r };
}
function _1(t) {
  return { ...jh, ...t || {} };
}
function di(t, { snapGrid: r = [0, 0], snapToGrid: i = !1, transform: l, containerBounds: u }) {
  const { x: c, y: f } = gn(t), p = Ti({ x: c - ((u == null ? void 0 : u.left) ?? 0), y: f - ((u == null ? void 0 : u.top) ?? 0) }, l), { x: h, y } = i ? _l(p, r) : p;
  return {
    xSnapped: h,
    ySnapped: y,
    ...p
  };
}
const uc = (t) => ({
  width: t.offsetWidth,
  height: t.offsetHeight
}), Qh = (t) => {
  var r;
  return ((r = t == null ? void 0 : t.getRootNode) == null ? void 0 : r.call(t)) || (window == null ? void 0 : window.document);
}, k1 = ["INPUT", "SELECT", "TEXTAREA"];
function Gh(t) {
  var l, u;
  const r = ((u = (l = t.composedPath) == null ? void 0 : l.call(t)) == null ? void 0 : u[0]) || t.target;
  return (r == null ? void 0 : r.nodeType) !== 1 ? !1 : k1.includes(r.nodeName) || r.hasAttribute("contenteditable") || !!r.closest(".nokey");
}
const qh = (t) => "clientX" in t, gn = (t, r) => {
  var c, f;
  const i = qh(t), l = i ? t.clientX : (c = t.touches) == null ? void 0 : c[0].clientX, u = i ? t.clientY : (f = t.touches) == null ? void 0 : f[0].clientY;
  return {
    x: l - ((r == null ? void 0 : r.left) ?? 0),
    y: u - ((r == null ? void 0 : r.top) ?? 0)
  };
}, yp = (t, r, i, l, u) => {
  const c = r.querySelectorAll(`.${t}`);
  return !c || !c.length ? null : Array.from(c).map((f) => {
    const p = f.getBoundingClientRect();
    return {
      id: f.getAttribute("data-handleid"),
      type: t,
      nodeId: u,
      position: f.getAttribute("data-handlepos"),
      x: (p.left - i.left) / l,
      y: (p.top - i.top) / l,
      ...uc(f)
    };
  });
};
function Zh({ sourceX: t, sourceY: r, targetX: i, targetY: l, sourceControlX: u, sourceControlY: c, targetControlX: f, targetControlY: p }) {
  const h = t * 0.125 + u * 0.375 + f * 0.375 + i * 0.125, y = r * 0.125 + c * 0.375 + p * 0.375 + l * 0.125, g = Math.abs(h - t), v = Math.abs(y - r);
  return [h, y, g, v];
}
function Ks(t, r) {
  return t >= 0 ? 0.5 * t : r * 25 * Math.sqrt(-t);
}
function vp({ pos: t, x1: r, y1: i, x2: l, y2: u, c }) {
  switch (t) {
    case we.Left:
      return [r - Ks(r - l, c), i];
    case we.Right:
      return [r + Ks(l - r, c), i];
    case we.Top:
      return [r, i - Ks(i - u, c)];
    case we.Bottom:
      return [r, i + Ks(u - i, c)];
  }
}
function ac({ sourceX: t, sourceY: r, sourcePosition: i = we.Bottom, targetX: l, targetY: u, targetPosition: c = we.Top, curvature: f = 0.25 }) {
  const [p, h] = vp({
    pos: i,
    x1: t,
    y1: r,
    x2: l,
    y2: u,
    c: f
  }), [y, g] = vp({
    pos: c,
    x1: l,
    y1: u,
    x2: t,
    y2: r,
    c: f
  }), [v, m, x, k] = Zh({
    sourceX: t,
    sourceY: r,
    targetX: l,
    targetY: u,
    sourceControlX: p,
    sourceControlY: h,
    targetControlX: y,
    targetControlY: g
  });
  return [
    `M${t},${r} C${p},${h} ${y},${g} ${l},${u}`,
    v,
    m,
    x,
    k
  ];
}
function Jh({ sourceX: t, sourceY: r, targetX: i, targetY: l }) {
  const u = Math.abs(i - t) / 2, c = i < t ? i + u : i - u, f = Math.abs(l - r) / 2, p = l < r ? l + f : l - f;
  return [c, p, u, f];
}
function N1({ sourceNode: t, targetNode: r, selected: i = !1, zIndex: l, elevateOnSelect: u = !1 }) {
  if (l !== void 0)
    return l;
  const c = u && i ? 1e3 : 0, f = Math.max(t.parentId ? t.internals.z : 0, r.parentId ? r.internals.z : 0);
  return c + f;
}
function C1({ sourceNode: t, targetNode: r, width: i, height: l, transform: u }) {
  const c = Sl(dl(t), dl(r));
  c.x === c.x2 && (c.x2 += 1), c.y === c.y2 && (c.y2 += 1);
  const f = {
    x: -u[0] / u[2],
    y: -u[1] / u[2],
    width: i / u[2],
    height: l / u[2]
  };
  return Si(f, El(c)) > 0;
}
const M1 = ({ source: t, sourceHandle: r, target: i, targetHandle: l }) => `xy-edge__${t}${r || ""}-${i}${l || ""}`, P1 = (t, r) => r.some((i) => i.source === t.source && i.target === t.target && (i.sourceHandle === t.sourceHandle || !i.sourceHandle && !t.sourceHandle) && (i.targetHandle === t.targetHandle || !i.targetHandle && !t.targetHandle)), T1 = (t, r) => {
  if (!t.source || !t.target)
    return r;
  let i;
  return Bh(t) ? i = { ...t } : i = {
    ...t,
    id: M1(t)
  }, P1(i, r) ? r : (i.sourceHandle === null && delete i.sourceHandle, i.targetHandle === null && delete i.targetHandle, r.concat(i));
};
function em({ sourceX: t, sourceY: r, targetX: i, targetY: l }) {
  const [u, c, f, p] = Jh({
    sourceX: t,
    sourceY: r,
    targetX: i,
    targetY: l
  });
  return [`M ${t},${r}L ${i},${l}`, u, c, f, p];
}
const wp = {
  [we.Left]: { x: -1, y: 0 },
  [we.Right]: { x: 1, y: 0 },
  [we.Top]: { x: 0, y: -1 },
  [we.Bottom]: { x: 0, y: 1 }
}, L1 = ({ source: t, sourcePosition: r = we.Bottom, target: i }) => r === we.Left || r === we.Right ? t.x < i.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : t.y < i.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, xp = (t, r) => Math.sqrt(Math.pow(r.x - t.x, 2) + Math.pow(r.y - t.y, 2));
function I1({ source: t, sourcePosition: r = we.Bottom, target: i, targetPosition: l = we.Top, center: u, offset: c }) {
  const f = wp[r], p = wp[l], h = { x: t.x + f.x * c, y: t.y + f.y * c }, y = { x: i.x + p.x * c, y: i.y + p.y * c }, g = L1({
    source: h,
    sourcePosition: r,
    target: y
  }), v = g.x !== 0 ? "x" : "y", m = g[v];
  let x = [], k, E;
  const N = { x: 0, y: 0 }, M = { x: 0, y: 0 }, [R, S, P, A] = Jh({
    sourceX: t.x,
    sourceY: t.y,
    targetX: i.x,
    targetY: i.y
  });
  if (f[v] * p[v] === -1) {
    k = u.x ?? R, E = u.y ?? S;
    const B = [
      { x: k, y: h.y },
      { x: k, y: y.y }
    ], V = [
      { x: h.x, y: E },
      { x: y.x, y: E }
    ];
    f[v] === m ? x = v === "x" ? B : V : x = v === "x" ? V : B;
  } else {
    const B = [{ x: h.x, y: y.y }], V = [{ x: y.x, y: h.y }];
    if (v === "x" ? x = f.x === m ? V : B : x = f.y === m ? B : V, r === l) {
      const J = Math.abs(t[v] - i[v]);
      if (J <= c) {
        const C = Math.min(c - 1, c - J);
        f[v] === m ? N[v] = (h[v] > t[v] ? -1 : 1) * C : M[v] = (y[v] > i[v] ? -1 : 1) * C;
      }
    }
    if (r !== l) {
      const J = v === "x" ? "y" : "x", C = f[v] === p[J], H = h[J] > y[J], D = h[J] < y[J];
      (f[v] === 1 && (!C && H || C && D) || f[v] !== 1 && (!C && D || C && H)) && (x = v === "x" ? B : V);
    }
    const ee = { x: h.x + N.x, y: h.y + N.y }, oe = { x: y.x + M.x, y: y.y + M.y }, Z = Math.max(Math.abs(ee.x - x[0].x), Math.abs(oe.x - x[0].x)), te = Math.max(Math.abs(ee.y - x[0].y), Math.abs(oe.y - x[0].y));
    Z >= te ? (k = (ee.x + oe.x) / 2, E = x[0].y) : (k = x[0].x, E = (ee.y + oe.y) / 2);
  }
  return [[
    t,
    { x: h.x + N.x, y: h.y + N.y },
    ...x,
    { x: y.x + M.x, y: y.y + M.y },
    i
  ], k, E, P, A];
}
function z1(t, r, i, l) {
  const u = Math.min(xp(t, r) / 2, xp(r, i) / 2, l), { x: c, y: f } = r;
  if (t.x === c && c === i.x || t.y === f && f === i.y)
    return `L${c} ${f}`;
  if (t.y === f) {
    const y = t.x < i.x ? -1 : 1, g = t.y < i.y ? 1 : -1;
    return `L ${c + u * y},${f}Q ${c},${f} ${c},${f + u * g}`;
  }
  const p = t.x < i.x ? 1 : -1, h = t.y < i.y ? -1 : 1;
  return `L ${c},${f + u * h}Q ${c},${f} ${c + u * p},${f}`;
}
function Ya({ sourceX: t, sourceY: r, sourcePosition: i = we.Bottom, targetX: l, targetY: u, targetPosition: c = we.Top, borderRadius: f = 5, centerX: p, centerY: h, offset: y = 20 }) {
  const [g, v, m, x, k] = I1({
    source: { x: t, y: r },
    sourcePosition: i,
    target: { x: l, y: u },
    targetPosition: c,
    center: { x: p, y: h },
    offset: y
  });
  return [g.reduce((N, M, R) => {
    let S = "";
    return R > 0 && R < g.length - 1 ? S = z1(g[R - 1], M, g[R + 1], f) : S = `${R === 0 ? "M" : "L"}${M.x} ${M.y}`, N += S, N;
  }, ""), v, m, x, k];
}
function Sp(t) {
  var r;
  return t && !!(t.internals.handleBounds || (r = t.handles) != null && r.length) && !!(t.measured.width || t.width || t.initialWidth);
}
function R1(t) {
  var v;
  const { sourceNode: r, targetNode: i } = t;
  if (!Sp(r) || !Sp(i))
    return null;
  const l = r.internals.handleBounds || Ep(r.handles), u = i.internals.handleBounds || Ep(i.handles), c = _p((l == null ? void 0 : l.source) ?? [], t.sourceHandle), f = _p(
    // when connection type is loose we can define all handles as sources and connect source -> source
    t.connectionMode === mo.Strict ? (u == null ? void 0 : u.target) ?? [] : ((u == null ? void 0 : u.target) ?? []).concat((u == null ? void 0 : u.source) ?? []),
    t.targetHandle
  );
  if (!c || !f)
    return (v = t.onError) == null || v.call(t, "008", vn.error008(c ? "target" : "source", {
      id: t.id,
      sourceHandle: t.sourceHandle,
      targetHandle: t.targetHandle
    })), null;
  const p = (c == null ? void 0 : c.position) || we.Bottom, h = (f == null ? void 0 : f.position) || we.Top, y = Ei(r, c, p), g = Ei(i, f, h);
  return {
    sourceX: y.x,
    sourceY: y.y,
    targetX: g.x,
    targetY: g.y,
    sourcePosition: p,
    targetPosition: h
  };
}
function Ep(t) {
  if (!t)
    return null;
  const r = [], i = [];
  for (const l of t)
    l.width = l.width ?? 1, l.height = l.height ?? 1, l.type === "source" ? r.push(l) : l.type === "target" && i.push(l);
  return {
    source: r,
    target: i
  };
}
function Ei(t, r, i = we.Left, l = !1) {
  const u = ((r == null ? void 0 : r.x) ?? 0) + t.internals.positionAbsolute.x, c = ((r == null ? void 0 : r.y) ?? 0) + t.internals.positionAbsolute.y, { width: f, height: p } = r ?? zn(t);
  if (l)
    return { x: u + f / 2, y: c + p / 2 };
  switch ((r == null ? void 0 : r.position) ?? i) {
    case we.Top:
      return { x: u + f / 2, y: c };
    case we.Right:
      return { x: u + f, y: c + p / 2 };
    case we.Bottom:
      return { x: u + f / 2, y: c + p };
    case we.Left:
      return { x: u, y: c + p / 2 };
  }
}
function _p(t, r) {
  return t && (r ? t.find((i) => i.id === r) : t[0]) || null;
}
function Xa(t, r) {
  return t ? typeof t == "string" ? t : `${r ? `${r}__` : ""}${Object.keys(t).sort().map((l) => `${l}=${t[l]}`).join("&")}` : "";
}
function A1(t, { id: r, defaultColor: i, defaultMarkerStart: l, defaultMarkerEnd: u }) {
  const c = /* @__PURE__ */ new Set();
  return t.reduce((f, p) => ([p.markerStart || l, p.markerEnd || u].forEach((h) => {
    if (h && typeof h == "object") {
      const y = Xa(h, r);
      c.has(y) || (f.push({ id: y, color: h.color || i, ...h }), c.add(y));
    }
  }), f), []).sort((f, p) => f.id.localeCompare(p.id));
}
const cc = {
  nodeOrigin: [0, 0],
  nodeExtent: vi,
  elevateNodesOnSelect: !0,
  defaults: {}
}, $1 = {
  ...cc,
  checkEquality: !0
};
function fc(t, r) {
  const i = { ...t };
  for (const l in r)
    r[l] !== void 0 && (i[l] = r[l]);
  return i;
}
function D1(t, r, i) {
  const l = fc(cc, i);
  for (const u of t.values())
    if (u.parentId)
      dc(u, t, r, l);
    else {
      const c = Mi(u, l.nodeOrigin), f = vo(u.extent) ? u.extent : l.nodeExtent, p = Lr(c, f, zn(u));
      u.internals.positionAbsolute = p;
    }
}
function Ka(t, r, i, l) {
  var h, y;
  const u = fc($1, l);
  let c = t.length > 0;
  const f = new Map(r), p = u != null && u.elevateNodesOnSelect ? 1e3 : 0;
  r.clear(), i.clear();
  for (const g of t) {
    let v = f.get(g.id);
    if (u.checkEquality && g === (v == null ? void 0 : v.internals.userNode))
      r.set(g.id, v);
    else {
      const m = Mi(g, u.nodeOrigin), x = vo(g.extent) ? g.extent : u.nodeExtent, k = Lr(m, x, zn(g));
      v = {
        ...u.defaults,
        ...g,
        measured: {
          width: (h = g.measured) == null ? void 0 : h.width,
          height: (y = g.measured) == null ? void 0 : y.height
        },
        internals: {
          positionAbsolute: k,
          // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
          handleBounds: g.measured ? v == null ? void 0 : v.internals.handleBounds : void 0,
          z: tm(g, p),
          userNode: g
        }
      }, r.set(g.id, v);
    }
    (v.measured === void 0 || v.measured.width === void 0 || v.measured.height === void 0) && !v.hidden && (c = !1), g.parentId && dc(v, r, i, l);
  }
  return c;
}
function O1(t, r) {
  if (!t.parentId)
    return;
  const i = r.get(t.parentId);
  i ? i.set(t.id, t) : r.set(t.parentId, /* @__PURE__ */ new Map([[t.id, t]]));
}
function dc(t, r, i, l) {
  const { elevateNodesOnSelect: u, nodeOrigin: c, nodeExtent: f } = fc(cc, l), p = t.parentId, h = r.get(p);
  if (!h) {
    console.warn(`Parent node ${p} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  O1(t, i);
  const y = u ? 1e3 : 0, { x: g, y: v, z: m } = F1(t, h, c, f, y), { positionAbsolute: x } = t.internals, k = g !== x.x || v !== x.y;
  (k || m !== t.internals.z) && r.set(t.id, {
    ...t,
    internals: {
      ...t.internals,
      positionAbsolute: k ? { x: g, y: v } : x,
      z: m
    }
  });
}
function tm(t, r) {
  return (sn(t.zIndex) ? t.zIndex : 0) + (t.selected ? r : 0);
}
function F1(t, r, i, l, u) {
  const { x: c, y: f } = r.internals.positionAbsolute, p = zn(t), h = Mi(t, i), y = vo(t.extent) ? Lr(h, t.extent, p) : h;
  let g = Lr({ x: c + y.x, y: f + y.y }, l, p);
  t.extent === "parent" && (g = Uh(g, p, r));
  const v = tm(t, u), m = r.internals.z ?? 0;
  return {
    x: g.x,
    y: g.y,
    z: m >= v ? m + 1 : v
  };
}
function pc(t, r, i, l = [0, 0]) {
  var f;
  const u = [], c = /* @__PURE__ */ new Map();
  for (const p of t) {
    const h = r.get(p.parentId);
    if (!h)
      continue;
    const y = ((f = c.get(p.parentId)) == null ? void 0 : f.expandedRect) ?? yo(h), g = Yh(y, p.rect);
    c.set(p.parentId, { expandedRect: g, parent: h });
  }
  return c.size > 0 && c.forEach(({ expandedRect: p, parent: h }, y) => {
    var S;
    const g = h.internals.positionAbsolute, v = zn(h), m = h.origin ?? l, x = p.x < g.x ? Math.round(Math.abs(g.x - p.x)) : 0, k = p.y < g.y ? Math.round(Math.abs(g.y - p.y)) : 0, E = Math.max(v.width, Math.round(p.width)), N = Math.max(v.height, Math.round(p.height)), M = (E - v.width) * m[0], R = (N - v.height) * m[1];
    (x > 0 || k > 0 || M || R) && (u.push({
      id: y,
      type: "position",
      position: {
        x: h.position.x - x + M,
        y: h.position.y - k + R
      }
    }), (S = i.get(y)) == null || S.forEach((P) => {
      t.some((A) => A.id === P.id) || u.push({
        id: P.id,
        type: "position",
        position: {
          x: P.position.x + x,
          y: P.position.y + k
        }
      });
    })), (v.width < p.width || v.height < p.height || x || k) && u.push({
      id: y,
      type: "dimensions",
      setAttributes: !0,
      dimensions: {
        width: E + (x ? m[0] * x - M : 0),
        height: N + (k ? m[1] * k - R : 0)
      }
    });
  }), u;
}
function j1(t, r, i, l, u, c) {
  const f = l == null ? void 0 : l.querySelector(".xyflow__viewport");
  let p = !1;
  if (!f)
    return { changes: [], updatedInternals: p };
  const h = [], y = window.getComputedStyle(f), { m22: g } = new window.DOMMatrixReadOnly(y.transform), v = [];
  for (const m of t.values()) {
    const x = r.get(m.id);
    if (!x)
      continue;
    if (x.hidden) {
      r.set(x.id, {
        ...x,
        internals: {
          ...x.internals,
          handleBounds: void 0
        }
      }), p = !0;
      continue;
    }
    const k = uc(m.nodeElement), E = x.measured.width !== k.width || x.measured.height !== k.height;
    if (!!(k.width && k.height && (E || !x.internals.handleBounds || m.force))) {
      const M = m.nodeElement.getBoundingClientRect(), R = vo(x.extent) ? x.extent : c;
      let { positionAbsolute: S } = x.internals;
      x.parentId && x.extent === "parent" ? S = Uh(S, k, r.get(x.parentId)) : R && (S = Lr(S, R, k));
      const P = {
        ...x,
        measured: k,
        internals: {
          ...x.internals,
          positionAbsolute: S,
          handleBounds: {
            source: yp("source", m.nodeElement, M, g, x.id),
            target: yp("target", m.nodeElement, M, g, x.id)
          }
        }
      };
      r.set(x.id, P), x.parentId && dc(P, r, i, { nodeOrigin: u }), p = !0, E && (h.push({
        id: x.id,
        type: "dimensions",
        dimensions: k
      }), x.expandParent && x.parentId && v.push({
        id: x.id,
        parentId: x.parentId,
        rect: yo(P, u)
      }));
    }
  }
  if (v.length > 0) {
    const m = pc(v, r, i, u);
    h.push(...m);
  }
  return { changes: h, updatedInternals: p };
}
async function b1({ delta: t, panZoom: r, transform: i, translateExtent: l, width: u, height: c }) {
  if (!r || !t.x && !t.y)
    return Promise.resolve(!1);
  const f = await r.setViewportConstrained({
    x: i[0] + t.x,
    y: i[1] + t.y,
    zoom: i[2]
  }, [
    [0, 0],
    [u, c]
  ], l), p = !!f && (f.x !== i[0] || f.y !== i[1] || f.k !== i[2]);
  return Promise.resolve(p);
}
function kp(t, r, i, l, u, c) {
  let f = u;
  const p = l.get(f) || /* @__PURE__ */ new Map();
  l.set(f, p.set(i, r)), f = `${u}-${t}`;
  const h = l.get(f) || /* @__PURE__ */ new Map();
  if (l.set(f, h.set(i, r)), c) {
    f = `${u}-${t}-${c}`;
    const y = l.get(f) || /* @__PURE__ */ new Map();
    l.set(f, y.set(i, r));
  }
}
function nm(t, r, i) {
  t.clear(), r.clear();
  for (const l of i) {
    const { source: u, target: c, sourceHandle: f = null, targetHandle: p = null } = l, h = { edgeId: l.id, source: u, target: c, sourceHandle: f, targetHandle: p }, y = `${u}-${f}--${c}-${p}`, g = `${c}-${p}--${u}-${f}`;
    kp("source", h, g, t, u, f), kp("target", h, y, t, c, p), r.set(l.id, l);
  }
}
function rm(t, r) {
  if (!t.parentId)
    return !1;
  const i = r.get(t.parentId);
  return i ? i.selected ? !0 : rm(i, r) : !1;
}
function Np(t, r, i) {
  var u;
  let l = t;
  do {
    if ((u = l == null ? void 0 : l.matches) != null && u.call(l, r))
      return !0;
    if (l === i)
      return !1;
    l = l == null ? void 0 : l.parentElement;
  } while (l);
  return !1;
}
function H1(t, r, i, l) {
  const u = /* @__PURE__ */ new Map();
  for (const [c, f] of t)
    if ((f.selected || f.id === l) && (!f.parentId || !rm(f, t)) && (f.draggable || r && typeof f.draggable > "u")) {
      const p = t.get(c);
      p && u.set(c, {
        id: c,
        position: p.position || { x: 0, y: 0 },
        distance: {
          x: i.x - p.internals.positionAbsolute.x,
          y: i.y - p.internals.positionAbsolute.y
        },
        extent: p.extent,
        parentId: p.parentId,
        origin: p.origin,
        expandParent: p.expandParent,
        internals: {
          positionAbsolute: p.internals.positionAbsolute || { x: 0, y: 0 }
        },
        measured: {
          width: p.measured.width ?? 0,
          height: p.measured.height ?? 0
        }
      });
    }
  return u;
}
function Pa({ nodeId: t, dragItems: r, nodeLookup: i, dragging: l = !0 }) {
  var f, p, h;
  const u = [];
  for (const [y, g] of r) {
    const v = (f = i.get(y)) == null ? void 0 : f.internals.userNode;
    v && u.push({
      ...v,
      position: g.position,
      dragging: l
    });
  }
  if (!t)
    return [u[0], u];
  const c = (p = i.get(t)) == null ? void 0 : p.internals.userNode;
  return [
    c ? {
      ...c,
      position: ((h = r.get(t)) == null ? void 0 : h.position) || c.position,
      dragging: l
    } : u[0],
    u
  ];
}
function B1({ onNodeMouseDown: t, getStoreItems: r, onDragStart: i, onDrag: l, onDragStop: u }) {
  let c = { x: null, y: null }, f = 0, p = /* @__PURE__ */ new Map(), h = !1, y = { x: 0, y: 0 }, g = null, v = !1, m = null, x = !1, k = !1;
  function E({ noDragClassName: M, handleSelector: R, domNode: S, isSelectable: P, nodeId: A, nodeClickDistance: b = 0 }) {
    m = Ft(S);
    function B({ x: Z, y: te }, J) {
      const { nodeLookup: C, nodeExtent: H, snapGrid: D, snapToGrid: j, nodeOrigin: z, onNodeDrag: L, onSelectionDrag: O, onError: _, updateNodePositions: F } = r();
      c = { x: Z, y: te };
      let K = !1, X = { x: 0, y: 0, x2: 0, y2: 0 };
      if (p.size > 1 && H) {
        const ue = Pi(p);
        X = Wa(ue);
      }
      for (const [ue, ce] of p) {
        if (!C.has(ue))
          continue;
        let fe = { x: Z - ce.distance.x, y: te - ce.distance.y };
        j && (fe = _l(fe, D));
        let se = [
          [H[0][0], H[0][1]],
          [H[1][0], H[1][1]]
        ];
        if (p.size > 1 && H && !ce.extent) {
          const { positionAbsolute: Pe } = ce.internals, xe = Pe.x - X.x + H[0][0], ke = Pe.x + ce.measured.width - X.x2 + H[1][0], Se = Pe.y - X.y + H[0][1], ze = Pe.y + ce.measured.height - X.y2 + H[1][1];
          se = [
            [xe, Se],
            [ke, ze]
          ];
        }
        const { position: de, positionAbsolute: Ne } = Vh({
          nodeId: ue,
          nextPosition: fe,
          nodeLookup: C,
          nodeExtent: se,
          nodeOrigin: z,
          onError: _
        });
        K = K || ce.position.x !== de.x || ce.position.y !== de.y, ce.position = de, ce.internals.positionAbsolute = Ne;
      }
      if (k = k || K, !!K && (F(p, !0), J && (l || L || !A && O))) {
        const [ue, ce] = Pa({
          nodeId: A,
          dragItems: p,
          nodeLookup: C
        });
        l == null || l(J, p, ue, ce), L == null || L(J, ue, ce), A || O == null || O(J, ce);
      }
    }
    async function V() {
      if (!g)
        return;
      const { transform: Z, panBy: te, autoPanSpeed: J, autoPanOnNodeDrag: C } = r();
      if (!C) {
        h = !1, cancelAnimationFrame(f);
        return;
      }
      const [H, D] = Wh(y, g, J);
      (H !== 0 || D !== 0) && (c.x = (c.x ?? 0) - H / Z[2], c.y = (c.y ?? 0) - D / Z[2], await te({ x: H, y: D }) && B(c, null)), f = requestAnimationFrame(V);
    }
    function ee(Z) {
      var K;
      const { nodeLookup: te, multiSelectionActive: J, nodesDraggable: C, transform: H, snapGrid: D, snapToGrid: j, selectNodesOnDrag: z, onNodeDragStart: L, onSelectionDragStart: O, unselectNodesAndEdges: _ } = r();
      v = !0, (!z || !P) && !J && A && ((K = te.get(A)) != null && K.selected || _()), P && z && A && (t == null || t(A));
      const F = di(Z.sourceEvent, { transform: H, snapGrid: D, snapToGrid: j, containerBounds: g });
      if (c = F, p = H1(te, C, F, A), p.size > 0 && (i || L || !A && O)) {
        const [X, ue] = Pa({
          nodeId: A,
          dragItems: p,
          nodeLookup: te
        });
        i == null || i(Z.sourceEvent, p, X, ue), L == null || L(Z.sourceEvent, X, ue), A || O == null || O(Z.sourceEvent, ue);
      }
    }
    const oe = Eh().clickDistance(b).on("start", (Z) => {
      const { domNode: te, nodeDragThreshold: J, transform: C, snapGrid: H, snapToGrid: D } = r();
      g = (te == null ? void 0 : te.getBoundingClientRect()) || null, x = !1, k = !1, J === 0 && ee(Z), c = di(Z.sourceEvent, { transform: C, snapGrid: H, snapToGrid: D, containerBounds: g }), y = gn(Z.sourceEvent, g);
    }).on("drag", (Z) => {
      const { autoPanOnNodeDrag: te, transform: J, snapGrid: C, snapToGrid: H, nodeDragThreshold: D, nodeLookup: j } = r(), z = di(Z.sourceEvent, { transform: J, snapGrid: C, snapToGrid: H, containerBounds: g });
      if ((Z.sourceEvent.type === "touchmove" && Z.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      A && !j.has(A)) && (x = !0), !x) {
        if (!h && te && v && (h = !0, V()), !v) {
          const L = z.xSnapped - (c.x ?? 0), O = z.ySnapped - (c.y ?? 0);
          Math.sqrt(L * L + O * O) > D && ee(Z);
        }
        (c.x !== z.xSnapped || c.y !== z.ySnapped) && p && v && (y = gn(Z.sourceEvent, g), B(z, Z.sourceEvent));
      }
    }).on("end", (Z) => {
      if (!(!v || x) && (h = !1, v = !1, cancelAnimationFrame(f), p.size > 0)) {
        const { nodeLookup: te, updateNodePositions: J, onNodeDragStop: C, onSelectionDragStop: H } = r();
        if (k && (J(p, !1), k = !1), u || C || !A && H) {
          const [D, j] = Pa({
            nodeId: A,
            dragItems: p,
            nodeLookup: te,
            dragging: !1
          });
          u == null || u(Z.sourceEvent, p, D, j), C == null || C(Z.sourceEvent, D, j), A || H == null || H(Z.sourceEvent, j);
        }
      }
    }).filter((Z) => {
      const te = Z.target;
      return !Z.button && (!M || !Np(te, `.${M}`, S)) && (!R || Np(te, R, S));
    });
    m.call(oe);
  }
  function N() {
    m == null || m.on(".drag", null);
  }
  return {
    update: E,
    destroy: N
  };
}
function V1(t, r, i) {
  const l = [], u = {
    x: t.x - i,
    y: t.y - i,
    width: i * 2,
    height: i * 2
  };
  for (const c of r.values())
    Si(u, yo(c)) > 0 && l.push(c);
  return l;
}
const U1 = 250;
function W1(t, r, i, l) {
  var p, h;
  let u = [], c = 1 / 0;
  const f = V1(t, i, r + U1);
  for (const y of f) {
    const g = [...((p = y.internals.handleBounds) == null ? void 0 : p.source) ?? [], ...((h = y.internals.handleBounds) == null ? void 0 : h.target) ?? []];
    for (const v of g) {
      if (l.nodeId === v.nodeId && l.type === v.type && l.id === v.id)
        continue;
      const { x: m, y: x } = Ei(y, v, v.position, !0), k = Math.sqrt(Math.pow(m - t.x, 2) + Math.pow(x - t.y, 2));
      k > r || (k < c ? (u = [{ ...v, x: m, y: x }], c = k) : k === c && u.push({ ...v, x: m, y: x }));
    }
  }
  if (!u.length)
    return null;
  if (u.length > 1) {
    const y = l.type === "source" ? "target" : "source";
    return u.find((g) => g.type === y) ?? u[0];
  }
  return u[0];
}
function om(t, r, i, l, u, c = !1) {
  var y, g, v;
  const f = l.get(t);
  if (!f)
    return null;
  const p = u === "strict" ? (y = f.internals.handleBounds) == null ? void 0 : y[r] : [...((g = f.internals.handleBounds) == null ? void 0 : g.source) ?? [], ...((v = f.internals.handleBounds) == null ? void 0 : v.target) ?? []], h = (i ? p == null ? void 0 : p.find((m) => m.id === i) : p == null ? void 0 : p[0]) ?? null;
  return h && c ? { ...h, ...Ei(f, h, h.position, !0) } : h;
}
function im(t, r) {
  return t || (r != null && r.classList.contains("target") ? "target" : r != null && r.classList.contains("source") ? "source" : null);
}
function Y1(t, r) {
  let i = null;
  return r ? i = !0 : t && !r && (i = !1), i;
}
const sm = () => !0;
function X1(t, { connectionMode: r, connectionRadius: i, handleId: l, nodeId: u, edgeUpdaterType: c, isTarget: f, domNode: p, nodeLookup: h, lib: y, autoPanOnConnect: g, flowId: v, panBy: m, cancelConnection: x, onConnectStart: k, onConnect: E, onConnectEnd: N, isValidConnection: M = sm, onReconnectEnd: R, updateConnection: S, getTransform: P, getFromHandle: A, autoPanSpeed: b, dragThreshold: B = 1 }) {
  const V = Qh(t.target);
  let ee = 0, oe;
  const { x: Z, y: te } = gn(t), J = V == null ? void 0 : V.elementFromPoint(Z, te), C = im(c, J), H = p == null ? void 0 : p.getBoundingClientRect();
  let D = !1;
  if (!H || !C)
    return;
  const j = om(u, C, l, h, r);
  if (!j)
    return;
  let z = gn(t, H), L = !1, O = null, _ = !1, F = null;
  function K() {
    if (!g || !H)
      return;
    const [Pe, xe] = Wh(z, H, b);
    m({ x: Pe, y: xe }), ee = requestAnimationFrame(K);
  }
  const X = {
    ...j,
    nodeId: u,
    type: C,
    position: j.position
  }, ue = h.get(u);
  let fe = {
    inProgress: !0,
    isValid: null,
    from: Ei(ue, X, we.Left, !0),
    fromHandle: X,
    fromPosition: X.position,
    fromNode: ue,
    to: z,
    toHandle: null,
    toPosition: pp[X.position],
    toNode: null
  };
  function se() {
    S(fe), k == null || k(t, { nodeId: u, handleId: l, handleType: C });
  }
  B === 0 && se();
  function de(Pe) {
    if (!D) {
      const { x: ze, y: Fe } = gn(Pe), vt = ze - Z, Kt = Fe - te, bt = vt * vt + Kt * Kt > B * B;
      if (!bt)
        return;
      se(), D = bt;
    }
    if (!A() || !X) {
      Ne(Pe);
      return;
    }
    const xe = P();
    z = gn(Pe, H), oe = W1(Ti(z, xe, !1, [1, 1]), i, h, X), L || (K(), L = !0);
    const ke = lm(Pe, {
      handle: oe,
      connectionMode: r,
      fromNodeId: u,
      fromHandleId: l,
      fromType: f ? "target" : "source",
      isValidConnection: M,
      doc: V,
      lib: y,
      flowId: v,
      nodeLookup: h
    });
    F = ke.handleDomNode, O = ke.connection, _ = Y1(!!oe, ke.isValid);
    const Se = {
      // from stays the same
      ...fe,
      isValid: _,
      to: ke.toHandle && _ ? pl({ x: ke.toHandle.x, y: ke.toHandle.y }, xe) : z,
      toHandle: ke.toHandle,
      toPosition: _ && ke.toHandle ? ke.toHandle.position : pp[X.position],
      toNode: ke.toHandle ? h.get(ke.toHandle.nodeId) : null
    };
    _ && oe && fe.toHandle && Se.toHandle && fe.toHandle.type === Se.toHandle.type && fe.toHandle.nodeId === Se.toHandle.nodeId && fe.toHandle.id === Se.toHandle.id && fe.to.x === Se.to.x && fe.to.y === Se.to.y || (S(Se), fe = Se);
  }
  function Ne(Pe) {
    (oe || F) && O && _ && (E == null || E(O));
    const { inProgress: xe, ...ke } = fe, Se = {
      ...ke,
      toPosition: fe.toHandle ? fe.toPosition : null
    };
    N == null || N(Pe, Se), c && (R == null || R(Pe, Se)), x(), cancelAnimationFrame(ee), L = !1, _ = !1, O = null, F = null, V.removeEventListener("mousemove", de), V.removeEventListener("mouseup", Ne), V.removeEventListener("touchmove", de), V.removeEventListener("touchend", Ne);
  }
  V.addEventListener("mousemove", de), V.addEventListener("mouseup", Ne), V.addEventListener("touchmove", de), V.addEventListener("touchend", Ne);
}
function lm(t, { handle: r, connectionMode: i, fromNodeId: l, fromHandleId: u, fromType: c, doc: f, lib: p, flowId: h, isValidConnection: y = sm, nodeLookup: g }) {
  const v = c === "target", m = r ? f.querySelector(`.${p}-flow__handle[data-id="${h}-${r == null ? void 0 : r.nodeId}-${r == null ? void 0 : r.id}-${r == null ? void 0 : r.type}"]`) : null, { x, y: k } = gn(t), E = f.elementFromPoint(x, k), N = E != null && E.classList.contains(`${p}-flow__handle`) ? E : m, M = {
    handleDomNode: N,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (N) {
    const R = im(void 0, N), S = N.getAttribute("data-nodeid"), P = N.getAttribute("data-handleid"), A = N.classList.contains("connectable"), b = N.classList.contains("connectableend");
    if (!S || !R)
      return M;
    const B = {
      source: v ? S : l,
      sourceHandle: v ? P : u,
      target: v ? l : S,
      targetHandle: v ? u : P
    };
    M.connection = B;
    const ee = A && b && (i === mo.Strict ? v && R === "source" || !v && R === "target" : S !== l || P !== u);
    M.isValid = ee && y(B), M.toHandle = om(S, R, P, g, i, !0);
  }
  return M;
}
const Qa = {
  onPointerDown: X1,
  isValid: lm
};
function K1({ domNode: t, panZoom: r, getTransform: i, getViewScale: l }) {
  const u = Ft(t);
  function c({ translateExtent: p, width: h, height: y, zoomStep: g = 10, pannable: v = !0, zoomable: m = !0, inversePan: x = !1 }) {
    const k = (S) => {
      const P = i();
      if (S.sourceEvent.type !== "wheel" || !r)
        return;
      const A = -S.sourceEvent.deltaY * (S.sourceEvent.deltaMode === 1 ? 0.05 : S.sourceEvent.deltaMode ? 1 : 2e-3) * g, b = P[2] * Math.pow(2, A);
      r.scaleTo(b);
    };
    let E = [0, 0];
    const N = (S) => {
      (S.sourceEvent.type === "mousedown" || S.sourceEvent.type === "touchstart") && (E = [
        S.sourceEvent.clientX ?? S.sourceEvent.touches[0].clientX,
        S.sourceEvent.clientY ?? S.sourceEvent.touches[0].clientY
      ]);
    }, M = (S) => {
      const P = i();
      if (S.sourceEvent.type !== "mousemove" && S.sourceEvent.type !== "touchmove" || !r)
        return;
      const A = [
        S.sourceEvent.clientX ?? S.sourceEvent.touches[0].clientX,
        S.sourceEvent.clientY ?? S.sourceEvent.touches[0].clientY
      ], b = [A[0] - E[0], A[1] - E[1]];
      E = A;
      const B = l() * Math.max(P[2], Math.log(P[2])) * (x ? -1 : 1), V = {
        x: P[0] - b[0] * B,
        y: P[1] - b[1] * B
      }, ee = [
        [0, 0],
        [h, y]
      ];
      r.setViewportConstrained({
        x: V.x,
        y: V.y,
        zoom: P[2]
      }, ee, p);
    }, R = Oh().on("start", N).on("zoom", v ? M : null).on("zoom.wheel", m ? k : null);
    u.call(R, {});
  }
  function f() {
    u.on("zoom", null);
  }
  return {
    update: c,
    destroy: f,
    pointer: rn
  };
}
const Q1 = (t, r) => t.x !== r.x || t.y !== r.y || t.zoom !== r.k, kl = (t) => ({
  x: t.x,
  y: t.y,
  zoom: t.k
}), Ta = ({ x: t, y: r, zoom: i }) => xl.translate(t, r).scale(i), uo = (t, r) => t.target.closest(`.${r}`), um = (t, r) => r === 2 && Array.isArray(t) && t.includes(2), G1 = (t) => ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2, La = (t, r = 0, i = G1, l = () => {
}) => {
  const u = typeof r == "number" && r > 0;
  return u || l(), u ? t.transition().duration(r).ease(i).on("end", l) : t;
}, am = (t) => {
  const r = t.ctrlKey && hl() ? 10 : 1;
  return -t.deltaY * (t.deltaMode === 1 ? 0.05 : t.deltaMode ? 1 : 2e-3) * r;
};
function q1({ zoomPanValues: t, noWheelClassName: r, d3Selection: i, d3Zoom: l, panOnScrollMode: u, panOnScrollSpeed: c, zoomOnPinch: f, onPanZoomStart: p, onPanZoom: h, onPanZoomEnd: y }) {
  return (g) => {
    if (uo(g, r))
      return !1;
    g.preventDefault(), g.stopImmediatePropagation();
    const v = i.property("__zoom").k || 1;
    if (g.ctrlKey && f) {
      const N = rn(g), M = am(g), R = v * Math.pow(2, M);
      l.scaleTo(i, R, N, g);
      return;
    }
    const m = g.deltaMode === 1 ? 20 : 1;
    let x = u === Mr.Vertical ? 0 : g.deltaX * m, k = u === Mr.Horizontal ? 0 : g.deltaY * m;
    !hl() && g.shiftKey && u !== Mr.Vertical && (x = g.deltaY * m, k = 0), l.translateBy(
      i,
      -(x / v) * c,
      -(k / v) * c,
      // @ts-ignore
      { internal: !0 }
    );
    const E = kl(i.property("__zoom"));
    clearTimeout(t.panScrollTimeout), t.isPanScrolling || (t.isPanScrolling = !0, p == null || p(g, E)), t.isPanScrolling && (h == null || h(g, E), t.panScrollTimeout = setTimeout(() => {
      y == null || y(g, E), t.isPanScrolling = !1;
    }, 150));
  };
}
function Z1({ noWheelClassName: t, preventScrolling: r, d3ZoomHandler: i }) {
  return function(l, u) {
    const c = l.type === "wheel", f = !r && c && !l.ctrlKey, p = uo(l, t);
    if (l.ctrlKey && c && p && l.preventDefault(), f || p)
      return null;
    l.preventDefault(), i.call(this, l, u);
  };
}
function J1({ zoomPanValues: t, onDraggingChange: r, onPanZoomStart: i }) {
  return (l) => {
    var c, f, p;
    if ((c = l.sourceEvent) != null && c.internal)
      return;
    const u = kl(l.transform);
    t.mouseButton = ((f = l.sourceEvent) == null ? void 0 : f.button) || 0, t.isZoomingOrPanning = !0, t.prevViewport = u, ((p = l.sourceEvent) == null ? void 0 : p.type) === "mousedown" && r(!0), i && (i == null || i(l.sourceEvent, u));
  };
}
function ex({ zoomPanValues: t, panOnDrag: r, onPaneContextMenu: i, onTransformChange: l, onPanZoom: u }) {
  return (c) => {
    var f, p;
    t.usedRightMouseButton = !!(i && um(r, t.mouseButton ?? 0)), (f = c.sourceEvent) != null && f.sync || l([c.transform.x, c.transform.y, c.transform.k]), u && !((p = c.sourceEvent) != null && p.internal) && (u == null || u(c.sourceEvent, kl(c.transform)));
  };
}
function tx({ zoomPanValues: t, panOnDrag: r, panOnScroll: i, onDraggingChange: l, onPanZoomEnd: u, onPaneContextMenu: c }) {
  return (f) => {
    var p;
    if (!((p = f.sourceEvent) != null && p.internal) && (t.isZoomingOrPanning = !1, c && um(r, t.mouseButton ?? 0) && !t.usedRightMouseButton && f.sourceEvent && c(f.sourceEvent), t.usedRightMouseButton = !1, l(!1), u && Q1(t.prevViewport, f.transform))) {
      const h = kl(f.transform);
      t.prevViewport = h, clearTimeout(t.timerId), t.timerId = setTimeout(
        () => {
          u == null || u(f.sourceEvent, h);
        },
        // we need a setTimeout for panOnScroll to supress multiple end events fired during scroll
        i ? 150 : 0
      );
    }
  };
}
function nx({ zoomActivationKeyPressed: t, zoomOnScroll: r, zoomOnPinch: i, panOnDrag: l, panOnScroll: u, zoomOnDoubleClick: c, userSelectionActive: f, noWheelClassName: p, noPanClassName: h, lib: y }) {
  return (g) => {
    var k;
    const v = t || r, m = i && g.ctrlKey;
    if (g.button === 1 && g.type === "mousedown" && (uo(g, `${y}-flow__node`) || uo(g, `${y}-flow__edge`)))
      return !0;
    if (!l && !v && !u && !c && !i || f || uo(g, p) && g.type === "wheel" || uo(g, h) && (g.type !== "wheel" || u && g.type === "wheel" && !t) || !i && g.ctrlKey && g.type === "wheel")
      return !1;
    if (!i && g.type === "touchstart" && ((k = g.touches) == null ? void 0 : k.length) > 1)
      return g.preventDefault(), !1;
    if (!v && !u && !m && g.type === "wheel" || !l && (g.type === "mousedown" || g.type === "touchstart") || Array.isArray(l) && !l.includes(g.button) && g.type === "mousedown")
      return !1;
    const x = Array.isArray(l) && l.includes(g.button) || !g.button || g.button <= 1;
    return (!g.ctrlKey || g.type === "wheel") && x;
  };
}
function rx({ domNode: t, minZoom: r, maxZoom: i, paneClickDistance: l, translateExtent: u, viewport: c, onPanZoom: f, onPanZoomStart: p, onPanZoomEnd: h, onDraggingChange: y }) {
  const g = {
    isZoomingOrPanning: !1,
    usedRightMouseButton: !1,
    prevViewport: { x: 0, y: 0, zoom: 0 },
    mouseButton: 0,
    timerId: void 0,
    panScrollTimeout: void 0,
    isPanScrolling: !1
  }, v = t.getBoundingClientRect(), m = Oh().clickDistance(!sn(l) || l < 0 ? 0 : l).scaleExtent([r, i]).translateExtent(u), x = Ft(t).call(m);
  S({
    x: c.x,
    y: c.y,
    zoom: go(c.zoom, r, i)
  }, [
    [0, 0],
    [v.width, v.height]
  ], u);
  const k = x.on("wheel.zoom"), E = x.on("dblclick.zoom");
  m.wheelDelta(am);
  function N(te, J) {
    return x ? new Promise((C) => {
      m == null || m.interpolate((J == null ? void 0 : J.interpolate) === "linear" ? fi : el).transform(La(x, J == null ? void 0 : J.duration, J == null ? void 0 : J.ease, () => C(!0)), te);
    }) : Promise.resolve(!1);
  }
  function M({ noWheelClassName: te, noPanClassName: J, onPaneContextMenu: C, userSelectionActive: H, panOnScroll: D, panOnDrag: j, panOnScrollMode: z, panOnScrollSpeed: L, preventScrolling: O, zoomOnPinch: _, zoomOnScroll: F, zoomOnDoubleClick: K, zoomActivationKeyPressed: X, lib: ue, onTransformChange: ce }) {
    H && !g.isZoomingOrPanning && R();
    const se = D && !X && !H ? q1({
      zoomPanValues: g,
      noWheelClassName: te,
      d3Selection: x,
      d3Zoom: m,
      panOnScrollMode: z,
      panOnScrollSpeed: L,
      zoomOnPinch: _,
      onPanZoomStart: p,
      onPanZoom: f,
      onPanZoomEnd: h
    }) : Z1({
      noWheelClassName: te,
      preventScrolling: O,
      d3ZoomHandler: k
    });
    if (x.on("wheel.zoom", se, { passive: !1 }), !H) {
      const Ne = J1({
        zoomPanValues: g,
        onDraggingChange: y,
        onPanZoomStart: p
      });
      m.on("start", Ne);
      const Pe = ex({
        zoomPanValues: g,
        panOnDrag: j,
        onPaneContextMenu: !!C,
        onPanZoom: f,
        onTransformChange: ce
      });
      m.on("zoom", Pe);
      const xe = tx({
        zoomPanValues: g,
        panOnDrag: j,
        panOnScroll: D,
        onPaneContextMenu: C,
        onPanZoomEnd: h,
        onDraggingChange: y
      });
      m.on("end", xe);
    }
    const de = nx({
      zoomActivationKeyPressed: X,
      panOnDrag: j,
      zoomOnScroll: F,
      panOnScroll: D,
      zoomOnDoubleClick: K,
      zoomOnPinch: _,
      userSelectionActive: H,
      noPanClassName: J,
      noWheelClassName: te,
      lib: ue
    });
    m.filter(de), K ? x.on("dblclick.zoom", E) : x.on("dblclick.zoom", null);
  }
  function R() {
    m.on("zoom", null);
  }
  async function S(te, J, C) {
    const H = Ta(te), D = m == null ? void 0 : m.constrain()(H, J, C);
    return D && await N(D), new Promise((j) => j(D));
  }
  async function P(te, J) {
    const C = Ta(te);
    return await N(C, J), new Promise((H) => H(C));
  }
  function A(te) {
    if (x) {
      const J = Ta(te), C = x.property("__zoom");
      (C.k !== te.zoom || C.x !== te.x || C.y !== te.y) && (m == null || m.transform(x, J, null, { sync: !0 }));
    }
  }
  function b() {
    const te = x ? Dh(x.node()) : { x: 0, y: 0, k: 1 };
    return { x: te.x, y: te.y, zoom: te.k };
  }
  function B(te, J) {
    return x ? new Promise((C) => {
      m == null || m.interpolate((J == null ? void 0 : J.interpolate) === "linear" ? fi : el).scaleTo(La(x, J == null ? void 0 : J.duration, J == null ? void 0 : J.ease, () => C(!0)), te);
    }) : Promise.resolve(!1);
  }
  function V(te, J) {
    return x ? new Promise((C) => {
      m == null || m.interpolate((J == null ? void 0 : J.interpolate) === "linear" ? fi : el).scaleBy(La(x, J == null ? void 0 : J.duration, J == null ? void 0 : J.ease, () => C(!0)), te);
    }) : Promise.resolve(!1);
  }
  function ee(te) {
    m == null || m.scaleExtent(te);
  }
  function oe(te) {
    m == null || m.translateExtent(te);
  }
  function Z(te) {
    const J = !sn(te) || te < 0 ? 0 : te;
    m == null || m.clickDistance(J);
  }
  return {
    update: M,
    destroy: R,
    setViewport: P,
    setViewportConstrained: S,
    getViewport: b,
    scaleTo: B,
    scaleBy: V,
    setScaleExtent: ee,
    setTranslateExtent: oe,
    syncViewport: A,
    setClickDistance: Z
  };
}
var wo;
(function(t) {
  t.Line = "line", t.Handle = "handle";
})(wo || (wo = {}));
function ox({ width: t, prevWidth: r, height: i, prevHeight: l, affectsX: u, affectsY: c }) {
  const f = t - r, p = i - l, h = [f > 0 ? 1 : f < 0 ? -1 : 0, p > 0 ? 1 : p < 0 ? -1 : 0];
  return f && u && (h[0] = h[0] * -1), p && c && (h[1] = h[1] * -1), h;
}
function ix(t) {
  const r = t.includes("right") || t.includes("left"), i = t.includes("bottom") || t.includes("top"), l = t.includes("left"), u = t.includes("top");
  return {
    isHorizontal: r,
    isVertical: i,
    affectsX: l,
    affectsY: u
  };
}
function tr(t, r) {
  return Math.max(0, r - t);
}
function nr(t, r) {
  return Math.max(0, t - r);
}
function Qs(t, r, i) {
  return Math.max(0, r - t, t - i);
}
function Cp(t, r) {
  return t ? !r : r;
}
function sx(t, r, i, l, u, c, f, p) {
  let { affectsX: h, affectsY: y } = r;
  const { isHorizontal: g, isVertical: v } = r, m = g && v, { xSnapped: x, ySnapped: k } = i, { minWidth: E, maxWidth: N, minHeight: M, maxHeight: R } = l, { x: S, y: P, width: A, height: b, aspectRatio: B } = t;
  let V = Math.floor(g ? x - t.pointerX : 0), ee = Math.floor(v ? k - t.pointerY : 0);
  const oe = A + (h ? -V : V), Z = b + (y ? -ee : ee), te = -c[0] * A, J = -c[1] * b;
  let C = Qs(oe, E, N), H = Qs(Z, M, R);
  if (f) {
    let z = 0, L = 0;
    h && V < 0 ? z = tr(S + V + te, f[0][0]) : !h && V > 0 && (z = nr(S + oe + te, f[1][0])), y && ee < 0 ? L = tr(P + ee + J, f[0][1]) : !y && ee > 0 && (L = nr(P + Z + J, f[1][1])), C = Math.max(C, z), H = Math.max(H, L);
  }
  if (p) {
    let z = 0, L = 0;
    h && V > 0 ? z = nr(S + V, p[0][0]) : !h && V < 0 && (z = tr(S + oe, p[1][0])), y && ee > 0 ? L = nr(P + ee, p[0][1]) : !y && ee < 0 && (L = tr(P + Z, p[1][1])), C = Math.max(C, z), H = Math.max(H, L);
  }
  if (u) {
    if (g) {
      const z = Qs(oe / B, M, R) * B;
      if (C = Math.max(C, z), f) {
        let L = 0;
        !h && !y || h && !y && m ? L = nr(P + J + oe / B, f[1][1]) * B : L = tr(P + J + (h ? V : -V) / B, f[0][1]) * B, C = Math.max(C, L);
      }
      if (p) {
        let L = 0;
        !h && !y || h && !y && m ? L = tr(P + oe / B, p[1][1]) * B : L = nr(P + (h ? V : -V) / B, p[0][1]) * B, C = Math.max(C, L);
      }
    }
    if (v) {
      const z = Qs(Z * B, E, N) / B;
      if (H = Math.max(H, z), f) {
        let L = 0;
        !h && !y || y && !h && m ? L = nr(S + Z * B + te, f[1][0]) / B : L = tr(S + (y ? ee : -ee) * B + te, f[0][0]) / B, H = Math.max(H, L);
      }
      if (p) {
        let L = 0;
        !h && !y || y && !h && m ? L = tr(S + Z * B, p[1][0]) / B : L = nr(S + (y ? ee : -ee) * B, p[0][0]) / B, H = Math.max(H, L);
      }
    }
  }
  ee = ee + (ee < 0 ? H : -H), V = V + (V < 0 ? C : -C), u && (m ? oe > Z * B ? ee = (Cp(h, y) ? -V : V) / B : V = (Cp(h, y) ? -ee : ee) * B : g ? (ee = V / B, y = h) : (V = ee * B, h = y));
  const D = h ? S + V : S, j = y ? P + ee : P;
  return {
    width: A + (h ? -V : V),
    height: b + (y ? -ee : ee),
    x: c[0] * V * (h ? -1 : 1) + D,
    y: c[1] * ee * (y ? -1 : 1) + j
  };
}
const cm = { width: 0, height: 0, x: 0, y: 0 }, lx = {
  ...cm,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function ux(t) {
  return [
    [0, 0],
    [t.measured.width, t.measured.height]
  ];
}
function ax(t, r, i) {
  const l = r.position.x + t.position.x, u = r.position.y + t.position.y, c = t.measured.width ?? 0, f = t.measured.height ?? 0, p = i[0] * c, h = i[1] * f;
  return [
    [l - p, u - h],
    [l + c - p, u + f - h]
  ];
}
function cx({ domNode: t, nodeId: r, getStoreItems: i, onChange: l, onEnd: u }) {
  const c = Ft(t);
  function f({ controlPosition: h, boundaries: y, keepAspectRatio: g, resizeDirection: v, onResizeStart: m, onResize: x, onResizeEnd: k, shouldResize: E }) {
    let N = { ...cm }, M = { ...lx };
    const R = ix(h);
    let S, P = null, A = [], b, B, V;
    const ee = Eh().on("start", (oe) => {
      const { nodeLookup: Z, transform: te, snapGrid: J, snapToGrid: C, nodeOrigin: H, paneDomNode: D } = i();
      if (S = Z.get(r), !S)
        return;
      P = (D == null ? void 0 : D.getBoundingClientRect()) ?? null;
      const { xSnapped: j, ySnapped: z } = di(oe.sourceEvent, {
        transform: te,
        snapGrid: J,
        snapToGrid: C,
        containerBounds: P
      });
      N = {
        width: S.measured.width ?? 0,
        height: S.measured.height ?? 0,
        x: S.position.x ?? 0,
        y: S.position.y ?? 0
      }, M = {
        ...N,
        pointerX: j,
        pointerY: z,
        aspectRatio: N.width / N.height
      }, b = void 0, S.parentId && (S.extent === "parent" || S.expandParent) && (b = Z.get(S.parentId), B = b && S.extent === "parent" ? ux(b) : void 0), A = [], V = void 0;
      for (const [L, O] of Z)
        if (O.parentId === r && (A.push({
          id: L,
          position: { ...O.position },
          extent: O.extent
        }), O.extent === "parent" || O.expandParent)) {
          const _ = ax(O, S, O.origin ?? H);
          V ? V = [
            [Math.min(_[0][0], V[0][0]), Math.min(_[0][1], V[0][1])],
            [Math.max(_[1][0], V[1][0]), Math.max(_[1][1], V[1][1])]
          ] : V = _;
        }
      m == null || m(oe, { ...N });
    }).on("drag", (oe) => {
      const { transform: Z, snapGrid: te, snapToGrid: J, nodeOrigin: C } = i(), H = di(oe.sourceEvent, {
        transform: Z,
        snapGrid: te,
        snapToGrid: J,
        containerBounds: P
      }), D = [];
      if (!S)
        return;
      const { x: j, y: z, width: L, height: O } = N, _ = {}, F = S.origin ?? C, { width: K, height: X, x: ue, y: ce } = sx(M, R, H, y, g, F, B, V), fe = K !== L, se = X !== O, de = ue !== j && fe, Ne = ce !== z && se;
      if (!de && !Ne && !fe && !se)
        return;
      if ((de || Ne || F[0] === 1 || F[1] === 1) && (_.x = de ? ue : N.x, _.y = Ne ? ce : N.y, N.x = _.x, N.y = _.y, A.length > 0)) {
        const Se = ue - j, ze = ce - z;
        for (const Fe of A)
          Fe.position = {
            x: Fe.position.x - Se + F[0] * (K - L),
            y: Fe.position.y - ze + F[1] * (X - O)
          }, D.push(Fe);
      }
      if ((fe || se) && (_.width = fe && (!v || v === "horizontal") ? K : N.width, _.height = se && (!v || v === "vertical") ? X : N.height, N.width = _.width, N.height = _.height), b && S.expandParent) {
        const Se = F[0] * (_.width ?? 0);
        _.x && _.x < Se && (N.x = Se, M.x = M.x - (_.x - Se));
        const ze = F[1] * (_.height ?? 0);
        _.y && _.y < ze && (N.y = ze, M.y = M.y - (_.y - ze));
      }
      const Pe = ox({
        width: N.width,
        prevWidth: L,
        height: N.height,
        prevHeight: O,
        affectsX: R.affectsX,
        affectsY: R.affectsY
      }), xe = { ...N, direction: Pe };
      (E == null ? void 0 : E(oe, xe)) !== !1 && (x == null || x(oe, xe), l(_, D));
    }).on("end", (oe) => {
      k == null || k(oe, { ...N }), u == null || u({ ...N });
    });
    c.call(ee);
  }
  function p() {
    c.on(".drag", null);
  }
  return {
    update: f,
    destroy: p
  };
}
var Ia = { exports: {} }, za = {}, Ra = { exports: {} }, Aa = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mp;
function fx() {
  if (Mp) return Aa;
  Mp = 1;
  var t = ki();
  function r(v, m) {
    return v === m && (v !== 0 || 1 / v === 1 / m) || v !== v && m !== m;
  }
  var i = typeof Object.is == "function" ? Object.is : r, l = t.useState, u = t.useEffect, c = t.useLayoutEffect, f = t.useDebugValue;
  function p(v, m) {
    var x = m(), k = l({ inst: { value: x, getSnapshot: m } }), E = k[0].inst, N = k[1];
    return c(
      function() {
        E.value = x, E.getSnapshot = m, h(E) && N({ inst: E });
      },
      [v, x, m]
    ), u(
      function() {
        return h(E) && N({ inst: E }), v(function() {
          h(E) && N({ inst: E });
        });
      },
      [v]
    ), f(x), x;
  }
  function h(v) {
    var m = v.getSnapshot;
    v = v.value;
    try {
      var x = m();
      return !i(v, x);
    } catch {
      return !0;
    }
  }
  function y(v, m) {
    return m();
  }
  var g = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? y : p;
  return Aa.useSyncExternalStore = t.useSyncExternalStore !== void 0 ? t.useSyncExternalStore : g, Aa;
}
var Pp;
function dx() {
  return Pp || (Pp = 1, Ra.exports = fx()), Ra.exports;
}
/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Tp;
function px() {
  if (Tp) return za;
  Tp = 1;
  var t = ki(), r = dx();
  function i(y, g) {
    return y === g && (y !== 0 || 1 / y === 1 / g) || y !== y && g !== g;
  }
  var l = typeof Object.is == "function" ? Object.is : i, u = r.useSyncExternalStore, c = t.useRef, f = t.useEffect, p = t.useMemo, h = t.useDebugValue;
  return za.useSyncExternalStoreWithSelector = function(y, g, v, m, x) {
    var k = c(null);
    if (k.current === null) {
      var E = { hasValue: !1, value: null };
      k.current = E;
    } else E = k.current;
    k = p(
      function() {
        function M(b) {
          if (!R) {
            if (R = !0, S = b, b = m(b), x !== void 0 && E.hasValue) {
              var B = E.value;
              if (x(B, b))
                return P = B;
            }
            return P = b;
          }
          if (B = P, l(S, b)) return B;
          var V = m(b);
          return x !== void 0 && x(B, V) ? (S = b, B) : (S = b, P = V);
        }
        var R = !1, S, P, A = v === void 0 ? null : v;
        return [
          function() {
            return M(g());
          },
          A === null ? void 0 : function() {
            return M(A());
          }
        ];
      },
      [g, v, m, x]
    );
    var N = u(y, k[0], k[1]);
    return f(
      function() {
        E.hasValue = !0, E.value = N;
      },
      [N]
    ), h(N), N;
  }, za;
}
var Lp;
function hx() {
  return Lp || (Lp = 1, Ia.exports = px()), Ia.exports;
}
var mx = hx();
const gx = /* @__PURE__ */ sh(mx), yx = {}, Ip = (t) => {
  let r;
  const i = /* @__PURE__ */ new Set(), l = (g, v) => {
    const m = typeof g == "function" ? g(r) : g;
    if (!Object.is(m, r)) {
      const x = r;
      r = v ?? (typeof m != "object" || m === null) ? m : Object.assign({}, r, m), i.forEach((k) => k(r, x));
    }
  }, u = () => r, h = { setState: l, getState: u, getInitialState: () => y, subscribe: (g) => (i.add(g), () => i.delete(g)), destroy: () => {
    (yx ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), i.clear();
  } }, y = r = t(l, u, h);
  return h;
}, vx = (t) => t ? Ip(t) : Ip, { useDebugValue: wx } = W, { useSyncExternalStoreWithSelector: xx } = gx, Sx = (t) => t;
function fm(t, r = Sx, i) {
  const l = xx(
    t.subscribe,
    t.getState,
    t.getServerState || t.getInitialState,
    r,
    i
  );
  return wx(l), l;
}
const zp = (t, r) => {
  const i = vx(t), l = (u, c = r) => fm(i, u, c);
  return Object.assign(l, i), l;
}, Ex = (t, r) => t ? zp(t, r) : zp;
function Qe(t, r) {
  if (Object.is(t, r))
    return !0;
  if (typeof t != "object" || t === null || typeof r != "object" || r === null)
    return !1;
  if (t instanceof Map && r instanceof Map) {
    if (t.size !== r.size) return !1;
    for (const [l, u] of t)
      if (!Object.is(u, r.get(l)))
        return !1;
    return !0;
  }
  if (t instanceof Set && r instanceof Set) {
    if (t.size !== r.size) return !1;
    for (const l of t)
      if (!r.has(l))
        return !1;
    return !0;
  }
  const i = Object.keys(t);
  if (i.length !== Object.keys(r).length)
    return !1;
  for (const l of i)
    if (!Object.prototype.hasOwnProperty.call(r, l) || !Object.is(t[l], r[l]))
      return !1;
  return !0;
}
const Nl = G.createContext(null), _x = Nl.Provider, dm = vn.error001();
function Ie(t, r) {
  const i = G.useContext(Nl);
  if (i === null)
    throw new Error(dm);
  return fm(i, t, r);
}
function We() {
  const t = G.useContext(Nl);
  if (t === null)
    throw new Error(dm);
  return G.useMemo(() => ({
    getState: t.getState,
    setState: t.setState,
    subscribe: t.subscribe
  }), [t]);
}
const Rp = { display: "none" }, kx = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, pm = "react-flow__node-desc", hm = "react-flow__edge-desc", Nx = "react-flow__aria-live", Cx = (t) => t.ariaLiveMessage, Mx = (t) => t.ariaLabelConfig;
function Px({ rfId: t }) {
  const r = Ie(Cx);
  return q.jsx("div", { id: `${Nx}-${t}`, "aria-live": "assertive", "aria-atomic": "true", style: kx, children: r });
}
function Tx({ rfId: t, disableKeyboardA11y: r }) {
  const i = Ie(Mx);
  return q.jsxs(q.Fragment, { children: [q.jsx("div", { id: `${pm}-${t}`, style: Rp, children: r ? i["node.a11yDescription.default"] : i["node.a11yDescription.keyboardDisabled"] }), q.jsx("div", { id: `${hm}-${t}`, style: Rp, children: i["edge.a11yDescription.default"] }), !r && q.jsx(Px, { rfId: t })] });
}
const Cl = G.forwardRef(({ position: t = "top-left", children: r, className: i, style: l, ...u }, c) => {
  const f = `${t}`.split("-");
  return q.jsx("div", { className: tt(["react-flow__panel", i, ...f]), style: l, ref: c, ...u, children: r });
});
Cl.displayName = "Panel";
function Lx({ proOptions: t, position: r = "bottom-right" }) {
  return t != null && t.hideAttribution ? null : q.jsx(Cl, { position: r, className: "react-flow__attribution", "data-message": "Please only hide this attribution when you are subscribed to React Flow Pro: https://pro.reactflow.dev", children: q.jsx("a", { href: "https://reactflow.dev", target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const Ix = (t) => {
  const r = [], i = [];
  for (const [, l] of t.nodeLookup)
    l.selected && r.push(l.internals.userNode);
  for (const [, l] of t.edgeLookup)
    l.selected && i.push(l);
  return { selectedNodes: r, selectedEdges: i };
}, Gs = (t) => t.id;
function zx(t, r) {
  return Qe(t.selectedNodes.map(Gs), r.selectedNodes.map(Gs)) && Qe(t.selectedEdges.map(Gs), r.selectedEdges.map(Gs));
}
function Rx({ onSelectionChange: t }) {
  const r = We(), { selectedNodes: i, selectedEdges: l } = Ie(Ix, zx);
  return G.useEffect(() => {
    const u = { nodes: i, edges: l };
    t == null || t(u), r.getState().onSelectionChangeHandlers.forEach((c) => c(u));
  }, [i, l, t]), null;
}
const Ax = (t) => !!t.onSelectionChangeHandlers;
function $x({ onSelectionChange: t }) {
  const r = Ie(Ax);
  return t || r ? q.jsx(Rx, { onSelectionChange: t }) : null;
}
const mm = [0, 0], Dx = { x: 0, y: 0, zoom: 1 }, Ox = [
  "nodes",
  "edges",
  "defaultNodes",
  "defaultEdges",
  "onConnect",
  "onConnectStart",
  "onConnectEnd",
  "onClickConnectStart",
  "onClickConnectEnd",
  "nodesDraggable",
  "autoPanOnNodeFocus",
  "nodesConnectable",
  "nodesFocusable",
  "edgesFocusable",
  "edgesReconnectable",
  "elevateNodesOnSelect",
  "elevateEdgesOnSelect",
  "minZoom",
  "maxZoom",
  "nodeExtent",
  "onNodesChange",
  "onEdgesChange",
  "elementsSelectable",
  "connectionMode",
  "snapGrid",
  "snapToGrid",
  "translateExtent",
  "connectOnClick",
  "defaultEdgeOptions",
  "fitView",
  "fitViewOptions",
  "onNodesDelete",
  "onEdgesDelete",
  "onDelete",
  "onNodeDrag",
  "onNodeDragStart",
  "onNodeDragStop",
  "onSelectionDrag",
  "onSelectionDragStart",
  "onSelectionDragStop",
  "onMoveStart",
  "onMove",
  "onMoveEnd",
  "noPanClassName",
  "nodeOrigin",
  "autoPanOnConnect",
  "autoPanOnNodeDrag",
  "onError",
  "connectionRadius",
  "isValidConnection",
  "selectNodesOnDrag",
  "nodeDragThreshold",
  "connectionDragThreshold",
  "onBeforeDelete",
  "debug",
  "autoPanSpeed",
  "paneClickDistance",
  "ariaLabelConfig"
], Ap = [...Ox, "rfId"], Fx = (t) => ({
  setNodes: t.setNodes,
  setEdges: t.setEdges,
  setMinZoom: t.setMinZoom,
  setMaxZoom: t.setMaxZoom,
  setTranslateExtent: t.setTranslateExtent,
  setNodeExtent: t.setNodeExtent,
  reset: t.reset,
  setDefaultNodesAndEdges: t.setDefaultNodesAndEdges,
  setPaneClickDistance: t.setPaneClickDistance
}), $p = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: vi,
  nodeOrigin: mm,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1",
  paneClickDistance: 0
};
function jx(t) {
  const { setNodes: r, setEdges: i, setMinZoom: l, setMaxZoom: u, setTranslateExtent: c, setNodeExtent: f, reset: p, setDefaultNodesAndEdges: h, setPaneClickDistance: y } = Ie(Fx, Qe), g = We();
  G.useEffect(() => (h(t.defaultNodes, t.defaultEdges), () => {
    v.current = $p, p();
  }), []);
  const v = G.useRef($p);
  return G.useEffect(
    () => {
      for (const m of Ap) {
        const x = t[m], k = v.current[m];
        x !== k && (typeof t[m] > "u" || (m === "nodes" ? r(x) : m === "edges" ? i(x) : m === "minZoom" ? l(x) : m === "maxZoom" ? u(x) : m === "translateExtent" ? c(x) : m === "nodeExtent" ? f(x) : m === "paneClickDistance" ? y(x) : m === "ariaLabelConfig" ? g.setState({ ariaLabelConfig: _1(x) }) : m === "fitView" ? g.setState({ fitViewQueued: x }) : m === "fitViewOptions" ? g.setState({ fitViewOptions: x }) : g.setState({ [m]: x })));
      }
      v.current = t;
    },
    // Only re-run the effect if one of the fields we track changes
    Ap.map((m) => t[m])
  ), null;
}
function Dp() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function bx(t) {
  var l;
  const [r, i] = G.useState(t === "system" ? null : t);
  return G.useEffect(() => {
    if (t !== "system") {
      i(t);
      return;
    }
    const u = Dp(), c = () => i(u != null && u.matches ? "dark" : "light");
    return c(), u == null || u.addEventListener("change", c), () => {
      u == null || u.removeEventListener("change", c);
    };
  }, [t]), r !== null ? r : (l = Dp()) != null && l.matches ? "dark" : "light";
}
const Op = typeof document < "u" ? document : null;
function _i(t = null, r = { target: Op, actInsideInputWithModifier: !0 }) {
  const [i, l] = G.useState(!1), u = G.useRef(!1), c = G.useRef(/* @__PURE__ */ new Set([])), [f, p] = G.useMemo(() => {
    if (t !== null) {
      const y = (Array.isArray(t) ? t : [t]).filter((v) => typeof v == "string").map((v) => v.replace("+", `
`).replace(`

`, `
+`).split(`
`)), g = y.reduce((v, m) => v.concat(...m), []);
      return [y, g];
    }
    return [[], []];
  }, [t]);
  return G.useEffect(() => {
    const h = (r == null ? void 0 : r.target) ?? Op, y = (r == null ? void 0 : r.actInsideInputWithModifier) ?? !0;
    if (t !== null) {
      const g = (x) => {
        var N, M;
        if (u.current = x.ctrlKey || x.metaKey || x.shiftKey || x.altKey, (!u.current || u.current && !y) && Gh(x))
          return !1;
        const E = jp(x.code, p);
        if (c.current.add(x[E]), Fp(f, c.current, !1)) {
          const R = ((M = (N = x.composedPath) == null ? void 0 : N.call(x)) == null ? void 0 : M[0]) || x.target, S = (R == null ? void 0 : R.nodeName) === "BUTTON" || (R == null ? void 0 : R.nodeName) === "A";
          r.preventDefault !== !1 && (u.current || !S) && x.preventDefault(), l(!0);
        }
      }, v = (x) => {
        const k = jp(x.code, p);
        Fp(f, c.current, !0) ? (l(!1), c.current.clear()) : c.current.delete(x[k]), x.key === "Meta" && c.current.clear(), u.current = !1;
      }, m = () => {
        c.current.clear(), l(!1);
      };
      return h == null || h.addEventListener("keydown", g), h == null || h.addEventListener("keyup", v), window.addEventListener("blur", m), window.addEventListener("contextmenu", m), () => {
        h == null || h.removeEventListener("keydown", g), h == null || h.removeEventListener("keyup", v), window.removeEventListener("blur", m), window.removeEventListener("contextmenu", m);
      };
    }
  }, [t, l]), i;
}
function Fp(t, r, i) {
  return t.filter((l) => i || l.length === r.size).some((l) => l.every((u) => r.has(u)));
}
function jp(t, r) {
  return r.includes(t) ? "code" : "key";
}
const Hx = () => {
  const t = We();
  return G.useMemo(() => ({
    zoomIn: (r) => {
      const { panZoom: i } = t.getState();
      return i ? i.scaleBy(1.2, { duration: r == null ? void 0 : r.duration }) : Promise.resolve(!1);
    },
    zoomOut: (r) => {
      const { panZoom: i } = t.getState();
      return i ? i.scaleBy(1 / 1.2, { duration: r == null ? void 0 : r.duration }) : Promise.resolve(!1);
    },
    zoomTo: (r, i) => {
      const { panZoom: l } = t.getState();
      return l ? l.scaleTo(r, { duration: i == null ? void 0 : i.duration }) : Promise.resolve(!1);
    },
    getZoom: () => t.getState().transform[2],
    setViewport: async (r, i) => {
      const { transform: [l, u, c], panZoom: f } = t.getState();
      return f ? (await f.setViewport({
        x: r.x ?? l,
        y: r.y ?? u,
        zoom: r.zoom ?? c
      }, i), Promise.resolve(!0)) : Promise.resolve(!1);
    },
    getViewport: () => {
      const [r, i, l] = t.getState().transform;
      return { x: r, y: i, zoom: l };
    },
    setCenter: async (r, i, l) => t.getState().setCenter(r, i, l),
    fitBounds: async (r, i) => {
      const { width: l, height: u, minZoom: c, maxZoom: f, panZoom: p } = t.getState(), h = lc(r, l, u, c, f, (i == null ? void 0 : i.padding) ?? 0.1);
      return p ? (await p.setViewport(h, {
        duration: i == null ? void 0 : i.duration,
        ease: i == null ? void 0 : i.ease,
        interpolate: i == null ? void 0 : i.interpolate
      }), Promise.resolve(!0)) : Promise.resolve(!1);
    },
    screenToFlowPosition: (r, i = {}) => {
      const { transform: l, snapGrid: u, snapToGrid: c, domNode: f } = t.getState();
      if (!f)
        return r;
      const { x: p, y: h } = f.getBoundingClientRect(), y = {
        x: r.x - p,
        y: r.y - h
      }, g = i.snapGrid ?? u, v = i.snapToGrid ?? c;
      return Ti(y, l, v, g);
    },
    flowToScreenPosition: (r) => {
      const { transform: i, domNode: l } = t.getState();
      if (!l)
        return r;
      const { x: u, y: c } = l.getBoundingClientRect(), f = pl(r, i);
      return {
        x: f.x + u,
        y: f.y + c
      };
    }
  }), []);
};
function gm(t, r) {
  const i = [], l = /* @__PURE__ */ new Map(), u = [];
  for (const c of t)
    if (c.type === "add") {
      u.push(c);
      continue;
    } else if (c.type === "remove" || c.type === "replace")
      l.set(c.id, [c]);
    else {
      const f = l.get(c.id);
      f ? f.push(c) : l.set(c.id, [c]);
    }
  for (const c of r) {
    const f = l.get(c.id);
    if (!f) {
      i.push(c);
      continue;
    }
    if (f[0].type === "remove")
      continue;
    if (f[0].type === "replace") {
      i.push({ ...f[0].item });
      continue;
    }
    const p = { ...c };
    for (const h of f)
      Bx(h, p);
    i.push(p);
  }
  return u.length && u.forEach((c) => {
    c.index !== void 0 ? i.splice(c.index, 0, { ...c.item }) : i.push({ ...c.item });
  }), i;
}
function Bx(t, r) {
  switch (t.type) {
    case "select": {
      r.selected = t.selected;
      break;
    }
    case "position": {
      typeof t.position < "u" && (r.position = t.position), typeof t.dragging < "u" && (r.dragging = t.dragging);
      break;
    }
    case "dimensions": {
      typeof t.dimensions < "u" && (r.measured ?? (r.measured = {}), r.measured.width = t.dimensions.width, r.measured.height = t.dimensions.height, t.setAttributes && ((t.setAttributes === !0 || t.setAttributes === "width") && (r.width = t.dimensions.width), (t.setAttributes === !0 || t.setAttributes === "height") && (r.height = t.dimensions.height))), typeof t.resizing == "boolean" && (r.resizing = t.resizing);
      break;
    }
  }
}
function Vx(t, r) {
  return gm(t, r);
}
function Ux(t, r) {
  return gm(t, r);
}
function kr(t, r) {
  return {
    id: t,
    type: "select",
    selected: r
  };
}
function ao(t, r = /* @__PURE__ */ new Set(), i = !1) {
  const l = [];
  for (const [u, c] of t) {
    const f = r.has(u);
    !(c.selected === void 0 && !f) && c.selected !== f && (i && (c.selected = f), l.push(kr(c.id, f)));
  }
  return l;
}
function bp({ items: t = [], lookup: r }) {
  var u;
  const i = [], l = new Map(t.map((c) => [c.id, c]));
  for (const [c, f] of t.entries()) {
    const p = r.get(f.id), h = ((u = p == null ? void 0 : p.internals) == null ? void 0 : u.userNode) ?? p;
    h !== void 0 && h !== f && i.push({ id: f.id, item: f, type: "replace" }), h === void 0 && i.push({ item: f, type: "add", index: c });
  }
  for (const [c] of r)
    l.get(c) === void 0 && i.push({ id: c, type: "remove" });
  return i;
}
function Hp(t) {
  return {
    id: t.id,
    type: "remove"
  };
}
const Bp = (t) => p1(t), Wx = (t) => Bh(t);
function ym(t) {
  return G.forwardRef(t);
}
const Yx = typeof window < "u" ? G.useLayoutEffect : G.useEffect;
function Vp(t) {
  const [r, i] = G.useState(BigInt(0)), [l] = G.useState(() => Xx(() => i((u) => u + BigInt(1))));
  return Yx(() => {
    const u = l.get();
    u.length && (t(u), l.reset());
  }, [r]), l;
}
function Xx(t) {
  let r = [];
  return {
    get: () => r,
    reset: () => {
      r = [];
    },
    push: (i) => {
      r.push(i), t();
    }
  };
}
const vm = G.createContext(null);
function Kx({ children: t }) {
  const r = We(), i = G.useCallback((p) => {
    const { nodes: h = [], setNodes: y, hasDefaultNodes: g, onNodesChange: v, nodeLookup: m, fitViewQueued: x } = r.getState();
    let k = h;
    for (const N of p)
      k = typeof N == "function" ? N(k) : N;
    const E = bp({
      items: k,
      lookup: m
    });
    g && y(k), E.length > 0 ? v == null || v(E) : x && window.requestAnimationFrame(() => {
      const { fitViewQueued: N, nodes: M, setNodes: R } = r.getState();
      N && R(M);
    });
  }, []), l = Vp(i), u = G.useCallback((p) => {
    const { edges: h = [], setEdges: y, hasDefaultEdges: g, onEdgesChange: v, edgeLookup: m } = r.getState();
    let x = h;
    for (const k of p)
      x = typeof k == "function" ? k(x) : k;
    g ? y(x) : v && v(bp({
      items: x,
      lookup: m
    }));
  }, []), c = Vp(u), f = G.useMemo(() => ({ nodeQueue: l, edgeQueue: c }), []);
  return q.jsx(vm.Provider, { value: f, children: t });
}
function Qx() {
  const t = G.useContext(vm);
  if (!t)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return t;
}
const Gx = (t) => !!t.panZoom;
function hc() {
  const t = Hx(), r = We(), i = Qx(), l = Ie(Gx), u = G.useMemo(() => {
    const c = (v) => r.getState().nodeLookup.get(v), f = (v) => {
      i.nodeQueue.push(v);
    }, p = (v) => {
      i.edgeQueue.push(v);
    }, h = (v) => {
      var M, R;
      const { nodeLookup: m, nodeOrigin: x } = r.getState(), k = Bp(v) ? v : m.get(v.id), E = k.parentId ? Kh(k.position, k.measured, k.parentId, m, x) : k.position, N = {
        ...k,
        position: E,
        width: ((M = k.measured) == null ? void 0 : M.width) ?? k.width,
        height: ((R = k.measured) == null ? void 0 : R.height) ?? k.height
      };
      return yo(N);
    }, y = (v, m, x = { replace: !1 }) => {
      f((k) => k.map((E) => {
        if (E.id === v) {
          const N = typeof m == "function" ? m(E) : m;
          return x.replace && Bp(N) ? N : { ...E, ...N };
        }
        return E;
      }));
    }, g = (v, m, x = { replace: !1 }) => {
      p((k) => k.map((E) => {
        if (E.id === v) {
          const N = typeof m == "function" ? m(E) : m;
          return x.replace && Wx(N) ? N : { ...E, ...N };
        }
        return E;
      }));
    };
    return {
      getNodes: () => r.getState().nodes.map((v) => ({ ...v })),
      getNode: (v) => {
        var m;
        return (m = c(v)) == null ? void 0 : m.internals.userNode;
      },
      getInternalNode: c,
      getEdges: () => {
        const { edges: v = [] } = r.getState();
        return v.map((m) => ({ ...m }));
      },
      getEdge: (v) => r.getState().edgeLookup.get(v),
      setNodes: f,
      setEdges: p,
      addNodes: (v) => {
        const m = Array.isArray(v) ? v : [v];
        i.nodeQueue.push((x) => [...x, ...m]);
      },
      addEdges: (v) => {
        const m = Array.isArray(v) ? v : [v];
        i.edgeQueue.push((x) => [...x, ...m]);
      },
      toObject: () => {
        const { nodes: v = [], edges: m = [], transform: x } = r.getState(), [k, E, N] = x;
        return {
          nodes: v.map((M) => ({ ...M })),
          edges: m.map((M) => ({ ...M })),
          viewport: {
            x: k,
            y: E,
            zoom: N
          }
        };
      },
      deleteElements: async ({ nodes: v = [], edges: m = [] }) => {
        const { nodes: x, edges: k, onNodesDelete: E, onEdgesDelete: N, triggerNodeChanges: M, triggerEdgeChanges: R, onDelete: S, onBeforeDelete: P } = r.getState(), { nodes: A, edges: b } = await v1({
          nodesToRemove: v,
          edgesToRemove: m,
          nodes: x,
          edges: k,
          onBeforeDelete: P
        }), B = b.length > 0, V = A.length > 0;
        if (B) {
          const ee = b.map(Hp);
          N == null || N(b), R(ee);
        }
        if (V) {
          const ee = A.map(Hp);
          E == null || E(A), M(ee);
        }
        return (V || B) && (S == null || S({ nodes: A, edges: b })), { deletedNodes: A, deletedEdges: b };
      },
      getIntersectingNodes: (v, m = !0, x) => {
        const k = mp(v), E = k ? v : h(v), N = x !== void 0;
        return E ? (x || r.getState().nodes).filter((M) => {
          const R = r.getState().nodeLookup.get(M.id);
          if (R && !k && (M.id === v.id || !R.internals.positionAbsolute))
            return !1;
          const S = yo(N ? M : R), P = Si(S, E);
          return m && P > 0 || P >= E.width * E.height;
        }) : [];
      },
      isNodeIntersecting: (v, m, x = !0) => {
        const E = mp(v) ? v : h(v);
        if (!E)
          return !1;
        const N = Si(E, m);
        return x && N > 0 || N >= E.width * E.height;
      },
      updateNode: y,
      updateNodeData: (v, m, x = { replace: !1 }) => {
        y(v, (k) => {
          const E = typeof m == "function" ? m(k) : m;
          return x.replace ? { ...k, data: E } : { ...k, data: { ...k.data, ...E } };
        }, x);
      },
      updateEdge: g,
      updateEdgeData: (v, m, x = { replace: !1 }) => {
        g(v, (k) => {
          const E = typeof m == "function" ? m(k) : m;
          return x.replace ? { ...k, data: E } : { ...k, data: { ...k.data, ...E } };
        }, x);
      },
      getNodesBounds: (v) => {
        const { nodeLookup: m, nodeOrigin: x } = r.getState();
        return h1(v, { nodeLookup: m, nodeOrigin: x });
      },
      getHandleConnections: ({ type: v, id: m, nodeId: x }) => {
        var k;
        return Array.from(((k = r.getState().connectionLookup.get(`${x}-${v}${m ? `-${m}` : ""}`)) == null ? void 0 : k.values()) ?? []);
      },
      getNodeConnections: ({ type: v, handleId: m, nodeId: x }) => {
        var k;
        return Array.from(((k = r.getState().connectionLookup.get(`${x}${v ? m ? `-${v}-${m}` : `-${v}` : ""}`)) == null ? void 0 : k.values()) ?? []);
      },
      fitView: async (v) => {
        const m = r.getState().fitViewResolver ?? E1();
        return r.setState({ fitViewQueued: !0, fitViewOptions: v, fitViewResolver: m }), i.nodeQueue.push((x) => [...x]), m.promise;
      }
    };
  }, []);
  return G.useMemo(() => ({
    ...u,
    ...t,
    viewportInitialized: l
  }), [l]);
}
const Up = (t) => t.selected, qx = typeof window < "u" ? window : void 0;
function Zx({ deleteKeyCode: t, multiSelectionKeyCode: r }) {
  const i = We(), { deleteElements: l } = hc(), u = _i(t, { actInsideInputWithModifier: !1 }), c = _i(r, { target: qx });
  G.useEffect(() => {
    if (u) {
      const { edges: f, nodes: p } = i.getState();
      l({ nodes: p.filter(Up), edges: f.filter(Up) }), i.setState({ nodesSelectionActive: !1 });
    }
  }, [u]), G.useEffect(() => {
    i.setState({ multiSelectionActive: c });
  }, [c]);
}
function Jx(t) {
  const r = We();
  G.useEffect(() => {
    const i = () => {
      var u, c;
      if (!t.current)
        return !1;
      const l = uc(t.current);
      (l.height === 0 || l.width === 0) && ((c = (u = r.getState()).onError) == null || c.call(u, "004", vn.error004())), r.setState({ width: l.width || 500, height: l.height || 500 });
    };
    if (t.current) {
      i(), window.addEventListener("resize", i);
      const l = new ResizeObserver(() => i());
      return l.observe(t.current), () => {
        window.removeEventListener("resize", i), l && t.current && l.unobserve(t.current);
      };
    }
  }, []);
}
const Ml = {
  position: "absolute",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0
}, eS = (t) => ({
  userSelectionActive: t.userSelectionActive,
  lib: t.lib
});
function tS({ onPaneContextMenu: t, zoomOnScroll: r = !0, zoomOnPinch: i = !0, panOnScroll: l = !1, panOnScrollSpeed: u = 0.5, panOnScrollMode: c = Mr.Free, zoomOnDoubleClick: f = !0, panOnDrag: p = !0, defaultViewport: h, translateExtent: y, minZoom: g, maxZoom: v, zoomActivationKeyCode: m, preventScrolling: x = !0, children: k, noWheelClassName: E, noPanClassName: N, onViewportChange: M, isControlledViewport: R, paneClickDistance: S }) {
  const P = We(), A = G.useRef(null), { userSelectionActive: b, lib: B } = Ie(eS, Qe), V = _i(m), ee = G.useRef();
  Jx(A);
  const oe = G.useCallback((Z) => {
    M == null || M({ x: Z[0], y: Z[1], zoom: Z[2] }), R || P.setState({ transform: Z });
  }, [M, R]);
  return G.useEffect(() => {
    if (A.current) {
      ee.current = rx({
        domNode: A.current,
        minZoom: g,
        maxZoom: v,
        translateExtent: y,
        viewport: h,
        paneClickDistance: S,
        onDraggingChange: (C) => P.setState({ paneDragging: C }),
        onPanZoomStart: (C, H) => {
          const { onViewportChangeStart: D, onMoveStart: j } = P.getState();
          j == null || j(C, H), D == null || D(H);
        },
        onPanZoom: (C, H) => {
          const { onViewportChange: D, onMove: j } = P.getState();
          j == null || j(C, H), D == null || D(H);
        },
        onPanZoomEnd: (C, H) => {
          const { onViewportChangeEnd: D, onMoveEnd: j } = P.getState();
          j == null || j(C, H), D == null || D(H);
        }
      });
      const { x: Z, y: te, zoom: J } = ee.current.getViewport();
      return P.setState({
        panZoom: ee.current,
        transform: [Z, te, J],
        domNode: A.current.closest(".react-flow")
      }), () => {
        var C;
        (C = ee.current) == null || C.destroy();
      };
    }
  }, []), G.useEffect(() => {
    var Z;
    (Z = ee.current) == null || Z.update({
      onPaneContextMenu: t,
      zoomOnScroll: r,
      zoomOnPinch: i,
      panOnScroll: l,
      panOnScrollSpeed: u,
      panOnScrollMode: c,
      zoomOnDoubleClick: f,
      panOnDrag: p,
      zoomActivationKeyPressed: V,
      preventScrolling: x,
      noPanClassName: N,
      userSelectionActive: b,
      noWheelClassName: E,
      lib: B,
      onTransformChange: oe
    });
  }, [
    t,
    r,
    i,
    l,
    u,
    c,
    f,
    p,
    V,
    x,
    N,
    b,
    E,
    B,
    oe
  ]), q.jsx("div", { className: "react-flow__renderer", ref: A, style: Ml, children: k });
}
const nS = (t) => ({
  userSelectionActive: t.userSelectionActive,
  userSelectionRect: t.userSelectionRect
});
function rS() {
  const { userSelectionActive: t, userSelectionRect: r } = Ie(nS, Qe);
  return t && r ? q.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: r.width,
    height: r.height,
    transform: `translate(${r.x}px, ${r.y}px)`
  } }) : null;
}
const $a = (t, r) => (i) => {
  i.target === r.current && (t == null || t(i));
}, oS = (t) => ({
  userSelectionActive: t.userSelectionActive,
  elementsSelectable: t.elementsSelectable,
  connectionInProgress: t.connection.inProgress,
  dragging: t.paneDragging
});
function iS({ isSelecting: t, selectionKeyPressed: r, selectionMode: i = wi.Full, panOnDrag: l, selectionOnDrag: u, onSelectionStart: c, onSelectionEnd: f, onPaneClick: p, onPaneContextMenu: h, onPaneScroll: y, onPaneMouseEnter: g, onPaneMouseMove: v, onPaneMouseLeave: m, children: x }) {
  const k = We(), { userSelectionActive: E, elementsSelectable: N, dragging: M, connectionInProgress: R } = Ie(oS, Qe), S = N && (t || E), P = G.useRef(null), A = G.useRef(), b = G.useRef(/* @__PURE__ */ new Set()), B = G.useRef(/* @__PURE__ */ new Set()), V = G.useRef(!1), ee = G.useRef(!1), oe = (j) => {
    if (V.current || R) {
      V.current = !1;
      return;
    }
    p == null || p(j), k.getState().resetSelectedElements(), k.setState({ nodesSelectionActive: !1 });
  }, Z = (j) => {
    if (Array.isArray(l) && (l != null && l.includes(2))) {
      j.preventDefault();
      return;
    }
    h == null || h(j);
  }, te = y ? (j) => y(j) : void 0, J = (j) => {
    var F, K;
    const { resetSelectedElements: z, domNode: L } = k.getState();
    if (A.current = L == null ? void 0 : L.getBoundingClientRect(), !N || !t || j.button !== 0 || j.target !== P.current || !A.current)
      return;
    (K = (F = j.target) == null ? void 0 : F.setPointerCapture) == null || K.call(F, j.pointerId), ee.current = !0, V.current = !1;
    const { x: O, y: _ } = gn(j.nativeEvent, A.current);
    z(), k.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: O,
        startY: _,
        x: O,
        y: _
      }
    }), c == null || c(j);
  }, C = (j) => {
    const { userSelectionRect: z, transform: L, nodeLookup: O, edgeLookup: _, connectionLookup: F, triggerNodeChanges: K, triggerEdgeChanges: X, defaultEdgeOptions: ue } = k.getState();
    if (!A.current || !z)
      return;
    V.current = !0;
    const { x: ce, y: fe } = gn(j.nativeEvent, A.current), { startX: se, startY: de } = z, Ne = {
      startX: se,
      startY: de,
      x: ce < se ? ce : se,
      y: fe < de ? fe : de,
      width: Math.abs(ce - se),
      height: Math.abs(fe - de)
    }, Pe = b.current, xe = B.current;
    b.current = new Set(sc(O, Ne, L, i === wi.Partial, !0).map((Se) => Se.id)), B.current = /* @__PURE__ */ new Set();
    const ke = (ue == null ? void 0 : ue.selectable) ?? !0;
    for (const Se of b.current) {
      const ze = F.get(Se);
      if (ze)
        for (const { edgeId: Fe } of ze.values()) {
          const vt = _.get(Fe);
          vt && (vt.selectable ?? ke) && B.current.add(Fe);
        }
    }
    if (!gp(Pe, b.current)) {
      const Se = ao(O, b.current, !0);
      K(Se);
    }
    if (!gp(xe, B.current)) {
      const Se = ao(_, B.current);
      X(Se);
    }
    k.setState({
      userSelectionRect: Ne,
      userSelectionActive: !0,
      nodesSelectionActive: !1
    });
  }, H = (j) => {
    var L, O;
    if (j.button !== 0 || !ee.current)
      return;
    (O = (L = j.target) == null ? void 0 : L.releasePointerCapture) == null || O.call(L, j.pointerId);
    const { userSelectionRect: z } = k.getState();
    !E && z && j.target === P.current && (oe == null || oe(j)), k.setState({
      userSelectionActive: !1,
      userSelectionRect: null,
      nodesSelectionActive: b.current.size > 0
    }), f == null || f(j), (r || u) && (V.current = !1), ee.current = !1;
  }, D = l === !0 || Array.isArray(l) && l.includes(0);
  return q.jsxs("div", { className: tt(["react-flow__pane", { draggable: D, dragging: M, selection: t }]), onClick: S ? void 0 : $a(oe, P), onContextMenu: $a(Z, P), onWheel: $a(te, P), onPointerEnter: S ? void 0 : g, onPointerDown: S ? J : v, onPointerMove: S ? C : v, onPointerUp: S ? H : void 0, onPointerLeave: m, ref: P, style: Ml, children: [x, q.jsx(rS, {})] });
}
function Ga({ id: t, store: r, unselect: i = !1, nodeRef: l }) {
  const { addSelectedNodes: u, unselectNodesAndEdges: c, multiSelectionActive: f, nodeLookup: p, onError: h } = r.getState(), y = p.get(t);
  if (!y) {
    h == null || h("012", vn.error012(t));
    return;
  }
  r.setState({ nodesSelectionActive: !1 }), y.selected ? (i || y.selected && f) && (c({ nodes: [y], edges: [] }), requestAnimationFrame(() => {
    var g;
    return (g = l == null ? void 0 : l.current) == null ? void 0 : g.blur();
  })) : u([t]);
}
function wm({ nodeRef: t, disabled: r = !1, noDragClassName: i, handleSelector: l, nodeId: u, isSelectable: c, nodeClickDistance: f }) {
  const p = We(), [h, y] = G.useState(!1), g = G.useRef();
  return G.useEffect(() => {
    g.current = B1({
      getStoreItems: () => p.getState(),
      onNodeMouseDown: (v) => {
        Ga({
          id: v,
          store: p,
          nodeRef: t
        });
      },
      onDragStart: () => {
        y(!0);
      },
      onDragStop: () => {
        y(!1);
      }
    });
  }, []), G.useEffect(() => {
    var v, m;
    if (r)
      (v = g.current) == null || v.destroy();
    else if (t.current)
      return (m = g.current) == null || m.update({
        noDragClassName: i,
        handleSelector: l,
        domNode: t.current,
        isSelectable: c,
        nodeId: u,
        nodeClickDistance: f
      }), () => {
        var x;
        (x = g.current) == null || x.destroy();
      };
  }, [i, l, r, c, t, u]), h;
}
const sS = (t) => (r) => r.selected && (r.draggable || t && typeof r.draggable > "u");
function xm() {
  const t = We();
  return G.useCallback((i) => {
    const { nodeExtent: l, snapToGrid: u, snapGrid: c, nodesDraggable: f, onError: p, updateNodePositions: h, nodeLookup: y, nodeOrigin: g } = t.getState(), v = /* @__PURE__ */ new Map(), m = sS(f), x = u ? c[0] : 5, k = u ? c[1] : 5, E = i.direction.x * x * i.factor, N = i.direction.y * k * i.factor;
    for (const [, M] of y) {
      if (!m(M))
        continue;
      let R = {
        x: M.internals.positionAbsolute.x + E,
        y: M.internals.positionAbsolute.y + N
      };
      u && (R = _l(R, c));
      const { position: S, positionAbsolute: P } = Vh({
        nodeId: M.id,
        nextPosition: R,
        nodeLookup: y,
        nodeExtent: l,
        nodeOrigin: g,
        onError: p
      });
      M.position = S, M.internals.positionAbsolute = P, v.set(M.id, M);
    }
    h(v);
  }, []);
}
const mc = G.createContext(null), lS = mc.Provider;
mc.Consumer;
const Sm = () => G.useContext(mc), uS = (t) => ({
  connectOnClick: t.connectOnClick,
  noPanClassName: t.noPanClassName,
  rfId: t.rfId
}), aS = (t, r, i) => (l) => {
  const { connectionClickStartHandle: u, connectionMode: c, connection: f } = l, { fromHandle: p, toHandle: h, isValid: y } = f, g = (h == null ? void 0 : h.nodeId) === t && (h == null ? void 0 : h.id) === r && (h == null ? void 0 : h.type) === i;
  return {
    connectingFrom: (p == null ? void 0 : p.nodeId) === t && (p == null ? void 0 : p.id) === r && (p == null ? void 0 : p.type) === i,
    connectingTo: g,
    clickConnecting: (u == null ? void 0 : u.nodeId) === t && (u == null ? void 0 : u.id) === r && (u == null ? void 0 : u.type) === i,
    isPossibleEndHandle: c === mo.Strict ? (p == null ? void 0 : p.type) !== i : t !== (p == null ? void 0 : p.nodeId) || r !== (p == null ? void 0 : p.id),
    connectionInProcess: !!p,
    clickConnectionInProcess: !!u,
    valid: g && y
  };
};
function cS({ type: t = "source", position: r = we.Top, isValidConnection: i, isConnectable: l = !0, isConnectableStart: u = !0, isConnectableEnd: c = !0, id: f, onConnect: p, children: h, className: y, onMouseDown: g, onTouchStart: v, ...m }, x) {
  var H, D;
  const k = f || null, E = t === "target", N = We(), M = Sm(), { connectOnClick: R, noPanClassName: S, rfId: P } = Ie(uS, Qe), { connectingFrom: A, connectingTo: b, clickConnecting: B, isPossibleEndHandle: V, connectionInProcess: ee, clickConnectionInProcess: oe, valid: Z } = Ie(aS(M, k, t), Qe);
  M || (D = (H = N.getState()).onError) == null || D.call(H, "010", vn.error010());
  const te = (j) => {
    const { defaultEdgeOptions: z, onConnect: L, hasDefaultEdges: O } = N.getState(), _ = {
      ...z,
      ...j
    };
    if (O) {
      const { edges: F, setEdges: K } = N.getState();
      K(T1(_, F));
    }
    L == null || L(_), p == null || p(_);
  }, J = (j) => {
    if (!M)
      return;
    const z = qh(j.nativeEvent);
    if (u && (z && j.button === 0 || !z)) {
      const L = N.getState();
      Qa.onPointerDown(j.nativeEvent, {
        autoPanOnConnect: L.autoPanOnConnect,
        connectionMode: L.connectionMode,
        connectionRadius: L.connectionRadius,
        domNode: L.domNode,
        nodeLookup: L.nodeLookup,
        lib: L.lib,
        isTarget: E,
        handleId: k,
        nodeId: M,
        flowId: L.rfId,
        panBy: L.panBy,
        cancelConnection: L.cancelConnection,
        onConnectStart: L.onConnectStart,
        onConnectEnd: L.onConnectEnd,
        updateConnection: L.updateConnection,
        onConnect: te,
        isValidConnection: i || L.isValidConnection,
        getTransform: () => N.getState().transform,
        getFromHandle: () => N.getState().connection.fromHandle,
        autoPanSpeed: L.autoPanSpeed,
        dragThreshold: L.connectionDragThreshold
      });
    }
    z ? g == null || g(j) : v == null || v(j);
  }, C = (j) => {
    const { onClickConnectStart: z, onClickConnectEnd: L, connectionClickStartHandle: O, connectionMode: _, isValidConnection: F, lib: K, rfId: X, nodeLookup: ue, connection: ce } = N.getState();
    if (!M || !O && !u)
      return;
    if (!O) {
      z == null || z(j.nativeEvent, { nodeId: M, handleId: k, handleType: t }), N.setState({ connectionClickStartHandle: { nodeId: M, type: t, id: k } });
      return;
    }
    const fe = Qh(j.target), se = i || F, { connection: de, isValid: Ne } = Qa.isValid(j.nativeEvent, {
      handle: {
        nodeId: M,
        id: k,
        type: t
      },
      connectionMode: _,
      fromNodeId: O.nodeId,
      fromHandleId: O.id || null,
      fromType: O.type,
      isValidConnection: se,
      flowId: X,
      doc: fe,
      lib: K,
      nodeLookup: ue
    });
    Ne && de && te(de);
    const Pe = structuredClone(ce);
    delete Pe.inProgress, Pe.toPosition = Pe.toHandle ? Pe.toHandle.position : null, L == null || L(j, Pe), N.setState({ connectionClickStartHandle: null });
  };
  return q.jsx("div", { "data-handleid": k, "data-nodeid": M, "data-handlepos": r, "data-id": `${P}-${M}-${k}-${t}`, className: tt([
    "react-flow__handle",
    `react-flow__handle-${r}`,
    "nodrag",
    S,
    y,
    {
      source: !E,
      target: E,
      connectable: l,
      connectablestart: u,
      connectableend: c,
      clickconnecting: B,
      connectingfrom: A,
      connectingto: b,
      valid: Z,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: l && (!ee || V) && (ee || oe ? c : u)
    }
  ]), onMouseDown: J, onTouchStart: J, onClick: R ? C : void 0, ref: x, ...m, children: h });
}
const xo = G.memo(ym(cS));
function fS({ data: t, isConnectable: r, sourcePosition: i = we.Bottom }) {
  return q.jsxs(q.Fragment, { children: [t == null ? void 0 : t.label, q.jsx(xo, { type: "source", position: i, isConnectable: r })] });
}
function dS({ data: t, isConnectable: r, targetPosition: i = we.Top, sourcePosition: l = we.Bottom }) {
  return q.jsxs(q.Fragment, { children: [q.jsx(xo, { type: "target", position: i, isConnectable: r }), t == null ? void 0 : t.label, q.jsx(xo, { type: "source", position: l, isConnectable: r })] });
}
function pS() {
  return null;
}
function hS({ data: t, isConnectable: r, targetPosition: i = we.Top }) {
  return q.jsxs(q.Fragment, { children: [q.jsx(xo, { type: "target", position: i, isConnectable: r }), t == null ? void 0 : t.label] });
}
const ml = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, Wp = {
  input: fS,
  default: dS,
  output: hS,
  group: pS
};
function mS(t) {
  var r, i, l, u;
  return t.internals.handleBounds === void 0 ? {
    width: t.width ?? t.initialWidth ?? ((r = t.style) == null ? void 0 : r.width),
    height: t.height ?? t.initialHeight ?? ((i = t.style) == null ? void 0 : i.height)
  } : {
    width: t.width ?? ((l = t.style) == null ? void 0 : l.width),
    height: t.height ?? ((u = t.style) == null ? void 0 : u.height)
  };
}
const gS = (t) => {
  const { width: r, height: i, x: l, y: u } = Pi(t.nodeLookup, {
    filter: (c) => !!c.selected
  });
  return {
    width: sn(r) ? r : null,
    height: sn(i) ? i : null,
    userSelectionActive: t.userSelectionActive,
    transformString: `translate(${t.transform[0]}px,${t.transform[1]}px) scale(${t.transform[2]}) translate(${l}px,${u}px)`
  };
};
function yS({ onSelectionContextMenu: t, noPanClassName: r, disableKeyboardA11y: i }) {
  const l = We(), { width: u, height: c, transformString: f, userSelectionActive: p } = Ie(gS, Qe), h = xm(), y = G.useRef(null);
  if (G.useEffect(() => {
    var m;
    i || (m = y.current) == null || m.focus({
      preventScroll: !0
    });
  }, [i]), wm({
    nodeRef: y
  }), p || !u || !c)
    return null;
  const g = t ? (m) => {
    const x = l.getState().nodes.filter((k) => k.selected);
    t(m, x);
  } : void 0, v = (m) => {
    Object.prototype.hasOwnProperty.call(ml, m.key) && (m.preventDefault(), h({
      direction: ml[m.key],
      factor: m.shiftKey ? 4 : 1
    }));
  };
  return q.jsx("div", { className: tt(["react-flow__nodesselection", "react-flow__container", r]), style: {
    transform: f
  }, children: q.jsx("div", { ref: y, className: "react-flow__nodesselection-rect", onContextMenu: g, tabIndex: i ? void 0 : -1, onKeyDown: i ? void 0 : v, style: {
    width: u,
    height: c
  } }) });
}
const Yp = typeof window < "u" ? window : void 0, vS = (t) => ({ nodesSelectionActive: t.nodesSelectionActive, userSelectionActive: t.userSelectionActive });
function Em({ children: t, onPaneClick: r, onPaneMouseEnter: i, onPaneMouseMove: l, onPaneMouseLeave: u, onPaneContextMenu: c, onPaneScroll: f, paneClickDistance: p, deleteKeyCode: h, selectionKeyCode: y, selectionOnDrag: g, selectionMode: v, onSelectionStart: m, onSelectionEnd: x, multiSelectionKeyCode: k, panActivationKeyCode: E, zoomActivationKeyCode: N, elementsSelectable: M, zoomOnScroll: R, zoomOnPinch: S, panOnScroll: P, panOnScrollSpeed: A, panOnScrollMode: b, zoomOnDoubleClick: B, panOnDrag: V, defaultViewport: ee, translateExtent: oe, minZoom: Z, maxZoom: te, preventScrolling: J, onSelectionContextMenu: C, noWheelClassName: H, noPanClassName: D, disableKeyboardA11y: j, onViewportChange: z, isControlledViewport: L }) {
  const { nodesSelectionActive: O, userSelectionActive: _ } = Ie(vS), F = _i(y, { target: Yp }), K = _i(E, { target: Yp }), X = K || V, ue = K || P, ce = g && X !== !0, fe = F || _ || ce;
  return Zx({ deleteKeyCode: h, multiSelectionKeyCode: k }), q.jsx(tS, { onPaneContextMenu: c, elementsSelectable: M, zoomOnScroll: R, zoomOnPinch: S, panOnScroll: ue, panOnScrollSpeed: A, panOnScrollMode: b, zoomOnDoubleClick: B, panOnDrag: !F && X, defaultViewport: ee, translateExtent: oe, minZoom: Z, maxZoom: te, zoomActivationKeyCode: N, preventScrolling: J, noWheelClassName: H, noPanClassName: D, onViewportChange: z, isControlledViewport: L, paneClickDistance: p, children: q.jsxs(iS, { onSelectionStart: m, onSelectionEnd: x, onPaneClick: r, onPaneMouseEnter: i, onPaneMouseMove: l, onPaneMouseLeave: u, onPaneContextMenu: c, onPaneScroll: f, panOnDrag: X, isSelecting: !!fe, selectionMode: v, selectionKeyPressed: F, selectionOnDrag: ce, children: [t, O && q.jsx(yS, { onSelectionContextMenu: C, noPanClassName: D, disableKeyboardA11y: j })] }) });
}
Em.displayName = "FlowRenderer";
const wS = G.memo(Em), xS = (t) => (r) => t ? sc(r.nodeLookup, { x: 0, y: 0, width: r.width, height: r.height }, r.transform, !0).map((i) => i.id) : Array.from(r.nodeLookup.keys());
function SS(t) {
  return Ie(G.useCallback(xS(t), [t]), Qe);
}
const ES = (t) => t.updateNodeInternals;
function _S() {
  const t = Ie(ES), [r] = G.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((i) => {
    const l = /* @__PURE__ */ new Map();
    i.forEach((u) => {
      const c = u.target.getAttribute("data-id");
      l.set(c, {
        id: c,
        nodeElement: u.target,
        force: !0
      });
    }), t(l);
  }));
  return G.useEffect(() => () => {
    r == null || r.disconnect();
  }, [r]), r;
}
function kS({ node: t, nodeType: r, hasDimensions: i, resizeObserver: l }) {
  const u = We(), c = G.useRef(null), f = G.useRef(null), p = G.useRef(t.sourcePosition), h = G.useRef(t.targetPosition), y = G.useRef(r), g = i && !!t.internals.handleBounds;
  return G.useEffect(() => {
    c.current && !t.hidden && (!g || f.current !== c.current) && (f.current && (l == null || l.unobserve(f.current)), l == null || l.observe(c.current), f.current = c.current);
  }, [g, t.hidden]), G.useEffect(() => () => {
    f.current && (l == null || l.unobserve(f.current), f.current = null);
  }, []), G.useEffect(() => {
    if (c.current) {
      const v = y.current !== r, m = p.current !== t.sourcePosition, x = h.current !== t.targetPosition;
      (v || m || x) && (y.current = r, p.current = t.sourcePosition, h.current = t.targetPosition, u.getState().updateNodeInternals(/* @__PURE__ */ new Map([[t.id, { id: t.id, nodeElement: c.current, force: !0 }]])));
    }
  }, [t.id, r, t.sourcePosition, t.targetPosition]), c;
}
function NS({ id: t, onClick: r, onMouseEnter: i, onMouseMove: l, onMouseLeave: u, onContextMenu: c, onDoubleClick: f, nodesDraggable: p, elementsSelectable: h, nodesConnectable: y, nodesFocusable: g, resizeObserver: v, noDragClassName: m, noPanClassName: x, disableKeyboardA11y: k, rfId: E, nodeTypes: N, nodeClickDistance: M, onError: R }) {
  const { node: S, internals: P, isParent: A } = Ie((se) => {
    const de = se.nodeLookup.get(t), Ne = se.parentLookup.has(t);
    return {
      node: de,
      internals: de.internals,
      isParent: Ne
    };
  }, Qe);
  let b = S.type || "default", B = (N == null ? void 0 : N[b]) || Wp[b];
  B === void 0 && (R == null || R("003", vn.error003(b)), b = "default", B = Wp.default);
  const V = !!(S.draggable || p && typeof S.draggable > "u"), ee = !!(S.selectable || h && typeof S.selectable > "u"), oe = !!(S.connectable || y && typeof S.connectable > "u"), Z = !!(S.focusable || g && typeof S.focusable > "u"), te = We(), J = Xh(S), C = kS({ node: S, nodeType: b, hasDimensions: J, resizeObserver: v }), H = wm({
    nodeRef: C,
    disabled: S.hidden || !V,
    noDragClassName: m,
    handleSelector: S.dragHandle,
    nodeId: t,
    isSelectable: ee,
    nodeClickDistance: M
  }), D = xm();
  if (S.hidden)
    return null;
  const j = zn(S), z = mS(S), L = ee || V || r || i || l || u, O = i ? (se) => i(se, { ...P.userNode }) : void 0, _ = l ? (se) => l(se, { ...P.userNode }) : void 0, F = u ? (se) => u(se, { ...P.userNode }) : void 0, K = c ? (se) => c(se, { ...P.userNode }) : void 0, X = f ? (se) => f(se, { ...P.userNode }) : void 0, ue = (se) => {
    const { selectNodesOnDrag: de, nodeDragThreshold: Ne } = te.getState();
    ee && (!de || !V || Ne > 0) && Ga({
      id: t,
      store: te,
      nodeRef: C
    }), r && r(se, { ...P.userNode });
  }, ce = (se) => {
    if (!(Gh(se.nativeEvent) || k)) {
      if (Fh.includes(se.key) && ee) {
        const de = se.key === "Escape";
        Ga({
          id: t,
          store: te,
          unselect: de,
          nodeRef: C
        });
      } else if (V && S.selected && Object.prototype.hasOwnProperty.call(ml, se.key)) {
        se.preventDefault();
        const { ariaLabelConfig: de } = te.getState();
        te.setState({
          ariaLiveMessage: de["node.a11yDescription.ariaLiveMessage"]({
            direction: se.key.replace("Arrow", "").toLowerCase(),
            x: ~~P.positionAbsolute.x,
            y: ~~P.positionAbsolute.y
          })
        }), D({
          direction: ml[se.key],
          factor: se.shiftKey ? 4 : 1
        });
      }
    }
  }, fe = () => {
    var Se;
    if (k || !((Se = C.current) != null && Se.matches(":focus-visible")))
      return;
    const { transform: se, width: de, height: Ne, autoPanOnNodeFocus: Pe, setCenter: xe } = te.getState();
    if (!Pe)
      return;
    sc(/* @__PURE__ */ new Map([[t, S]]), { x: 0, y: 0, width: de, height: Ne }, se, !0).length > 0 || xe(S.position.x + j.width / 2, S.position.y + j.height / 2, {
      zoom: se[2]
    });
  };
  return q.jsx("div", { className: tt([
    "react-flow__node",
    `react-flow__node-${b}`,
    {
      // this is overwritable by passing `nopan` as a class name
      [x]: V
    },
    S.className,
    {
      selected: S.selected,
      selectable: ee,
      parent: A,
      draggable: V,
      dragging: H
    }
  ]), ref: C, style: {
    zIndex: P.z,
    transform: `translate(${P.positionAbsolute.x}px,${P.positionAbsolute.y}px)`,
    pointerEvents: L ? "all" : "none",
    visibility: J ? "visible" : "hidden",
    ...S.style,
    ...z
  }, "data-id": t, "data-testid": `rf__node-${t}`, onMouseEnter: O, onMouseMove: _, onMouseLeave: F, onContextMenu: K, onClick: ue, onDoubleClick: X, onKeyDown: Z ? ce : void 0, tabIndex: Z ? 0 : void 0, onFocus: Z ? fe : void 0, role: S.ariaRole ?? (Z ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": k ? void 0 : `${pm}-${E}`, "aria-label": S.ariaLabel, ...S.domAttributes, children: q.jsx(lS, { value: t, children: q.jsx(B, { id: t, data: S.data, type: b, positionAbsoluteX: P.positionAbsolute.x, positionAbsoluteY: P.positionAbsolute.y, selected: S.selected ?? !1, selectable: ee, draggable: V, deletable: S.deletable ?? !0, isConnectable: oe, sourcePosition: S.sourcePosition, targetPosition: S.targetPosition, dragging: H, dragHandle: S.dragHandle, zIndex: P.z, parentId: S.parentId, ...j }) }) });
}
const CS = (t) => ({
  nodesDraggable: t.nodesDraggable,
  nodesConnectable: t.nodesConnectable,
  nodesFocusable: t.nodesFocusable,
  elementsSelectable: t.elementsSelectable,
  onError: t.onError
});
function _m(t) {
  const { nodesDraggable: r, nodesConnectable: i, nodesFocusable: l, elementsSelectable: u, onError: c } = Ie(CS, Qe), f = SS(t.onlyRenderVisibleElements), p = _S();
  return q.jsx("div", { className: "react-flow__nodes", style: Ml, children: f.map((h) => (
    /*
     * The split of responsibilities between NodeRenderer and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For example, when you’re dragging a single node, that node gets
     * updated multiple times per second. If `NodeRenderer` were to update
     * every time, it would have to re-run the `nodes.map()` loop every
     * time. This gets pricey with hundreds of nodes, especially if every
     * loop cycle does more than just rendering a JSX element!
     *
     * As a result of this choice, we took the following implementation
     * decisions:
     * - NodeRenderer subscribes *only* to node IDs – and therefore
     *   rerender *only* when visible nodes are added or removed.
     * - NodeRenderer performs all operations the result of which can be
     *   shared between nodes (such as creating the `ResizeObserver`
     *   instance, or subscribing to `selector`). This means extra prop
     *   drilling into `NodeComponentWrapper`, but it means we need to run
     *   these operations only once – instead of once per node.
     * - Any operations that you’d normally write inside `nodes.map` are
     *   moved into `NodeComponentWrapper`. This ensures they are
     *   memorized – so if `NodeRenderer` *has* to rerender, it only
     *   needs to regenerate the list of nodes, nothing else.
     */
    q.jsx(NS, { id: h, nodeTypes: t.nodeTypes, nodeExtent: t.nodeExtent, onClick: t.onNodeClick, onMouseEnter: t.onNodeMouseEnter, onMouseMove: t.onNodeMouseMove, onMouseLeave: t.onNodeMouseLeave, onContextMenu: t.onNodeContextMenu, onDoubleClick: t.onNodeDoubleClick, noDragClassName: t.noDragClassName, noPanClassName: t.noPanClassName, rfId: t.rfId, disableKeyboardA11y: t.disableKeyboardA11y, resizeObserver: p, nodesDraggable: r, nodesConnectable: i, nodesFocusable: l, elementsSelectable: u, nodeClickDistance: t.nodeClickDistance, onError: c }, h)
  )) });
}
_m.displayName = "NodeRenderer";
const MS = G.memo(_m);
function PS(t) {
  return Ie(G.useCallback((i) => {
    if (!t)
      return i.edges.map((u) => u.id);
    const l = [];
    if (i.width && i.height)
      for (const u of i.edges) {
        const c = i.nodeLookup.get(u.source), f = i.nodeLookup.get(u.target);
        c && f && C1({
          sourceNode: c,
          targetNode: f,
          width: i.width,
          height: i.height,
          transform: i.transform
        }) && l.push(u.id);
      }
    return l;
  }, [t]), Qe);
}
const TS = ({ color: t = "none", strokeWidth: r = 1 }) => q.jsx("polyline", { style: {
  stroke: t,
  strokeWidth: r
}, strokeLinecap: "round", strokeLinejoin: "round", fill: "none", points: "-5,-4 0,0 -5,4" }), LS = ({ color: t = "none", strokeWidth: r = 1 }) => q.jsx("polyline", { style: {
  stroke: t,
  fill: t,
  strokeWidth: r
}, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" }), Xp = {
  [xi.Arrow]: TS,
  [xi.ArrowClosed]: LS
};
function IS(t) {
  const r = We();
  return G.useMemo(() => {
    var u, c;
    return Object.prototype.hasOwnProperty.call(Xp, t) ? Xp[t] : ((c = (u = r.getState()).onError) == null || c.call(u, "009", vn.error009(t)), null);
  }, [t]);
}
const zS = ({ id: t, type: r, color: i, width: l = 12.5, height: u = 12.5, markerUnits: c = "strokeWidth", strokeWidth: f, orient: p = "auto-start-reverse" }) => {
  const h = IS(r);
  return h ? q.jsx("marker", { className: "react-flow__arrowhead", id: t, markerWidth: `${l}`, markerHeight: `${u}`, viewBox: "-10 -10 20 20", markerUnits: c, orient: p, refX: "0", refY: "0", children: q.jsx(h, { color: i, strokeWidth: f }) }) : null;
}, km = ({ defaultColor: t, rfId: r }) => {
  const i = Ie((c) => c.edges), l = Ie((c) => c.defaultEdgeOptions), u = G.useMemo(() => A1(i, {
    id: r,
    defaultColor: t,
    defaultMarkerStart: l == null ? void 0 : l.markerStart,
    defaultMarkerEnd: l == null ? void 0 : l.markerEnd
  }), [i, l, r, t]);
  return u.length ? q.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: q.jsx("defs", { children: u.map((c) => q.jsx(zS, { id: c.id, type: c.type, color: c.color, width: c.width, height: c.height, markerUnits: c.markerUnits, strokeWidth: c.strokeWidth, orient: c.orient }, c.id)) }) }) : null;
};
km.displayName = "MarkerDefinitions";
var RS = G.memo(km);
function Nm({ x: t, y: r, label: i, labelStyle: l, labelShowBg: u = !0, labelBgStyle: c, labelBgPadding: f = [2, 4], labelBgBorderRadius: p = 2, children: h, className: y, ...g }) {
  const [v, m] = G.useState({ x: 1, y: 0, width: 0, height: 0 }), x = tt(["react-flow__edge-textwrapper", y]), k = G.useRef(null);
  return G.useEffect(() => {
    if (k.current) {
      const E = k.current.getBBox();
      m({
        x: E.x,
        y: E.y,
        width: E.width,
        height: E.height
      });
    }
  }, [i]), i ? q.jsxs("g", { transform: `translate(${t - v.width / 2} ${r - v.height / 2})`, className: x, visibility: v.width ? "visible" : "hidden", ...g, children: [u && q.jsx("rect", { width: v.width + 2 * f[0], x: -f[0], y: -f[1], height: v.height + 2 * f[1], className: "react-flow__edge-textbg", style: c, rx: p, ry: p }), q.jsx("text", { className: "react-flow__edge-text", y: v.height / 2, dy: "0.3em", ref: k, style: l, children: i }), h] }) : null;
}
Nm.displayName = "EdgeText";
const AS = G.memo(Nm);
function Li({ path: t, labelX: r, labelY: i, label: l, labelStyle: u, labelShowBg: c, labelBgStyle: f, labelBgPadding: p, labelBgBorderRadius: h, interactionWidth: y = 20, ...g }) {
  return q.jsxs(q.Fragment, { children: [q.jsx("path", { ...g, d: t, fill: "none", className: tt(["react-flow__edge-path", g.className]) }), y && q.jsx("path", { d: t, fill: "none", strokeOpacity: 0, strokeWidth: y, className: "react-flow__edge-interaction" }), l && sn(r) && sn(i) ? q.jsx(AS, { x: r, y: i, label: l, labelStyle: u, labelShowBg: c, labelBgStyle: f, labelBgPadding: p, labelBgBorderRadius: h }) : null] });
}
function Kp({ pos: t, x1: r, y1: i, x2: l, y2: u }) {
  return t === we.Left || t === we.Right ? [0.5 * (r + l), i] : [r, 0.5 * (i + u)];
}
function Cm({ sourceX: t, sourceY: r, sourcePosition: i = we.Bottom, targetX: l, targetY: u, targetPosition: c = we.Top }) {
  const [f, p] = Kp({
    pos: i,
    x1: t,
    y1: r,
    x2: l,
    y2: u
  }), [h, y] = Kp({
    pos: c,
    x1: l,
    y1: u,
    x2: t,
    y2: r
  }), [g, v, m, x] = Zh({
    sourceX: t,
    sourceY: r,
    targetX: l,
    targetY: u,
    sourceControlX: f,
    sourceControlY: p,
    targetControlX: h,
    targetControlY: y
  });
  return [
    `M${t},${r} C${f},${p} ${h},${y} ${l},${u}`,
    g,
    v,
    m,
    x
  ];
}
function Mm(t) {
  return G.memo(({ id: r, sourceX: i, sourceY: l, targetX: u, targetY: c, sourcePosition: f, targetPosition: p, label: h, labelStyle: y, labelShowBg: g, labelBgStyle: v, labelBgPadding: m, labelBgBorderRadius: x, style: k, markerEnd: E, markerStart: N, interactionWidth: M }) => {
    const [R, S, P] = Cm({
      sourceX: i,
      sourceY: l,
      sourcePosition: f,
      targetX: u,
      targetY: c,
      targetPosition: p
    }), A = t.isInternal ? void 0 : r;
    return q.jsx(Li, { id: A, path: R, labelX: S, labelY: P, label: h, labelStyle: y, labelShowBg: g, labelBgStyle: v, labelBgPadding: m, labelBgBorderRadius: x, style: k, markerEnd: E, markerStart: N, interactionWidth: M });
  });
}
const $S = Mm({ isInternal: !1 }), Pm = Mm({ isInternal: !0 });
$S.displayName = "SimpleBezierEdge";
Pm.displayName = "SimpleBezierEdgeInternal";
function Tm(t) {
  return G.memo(({ id: r, sourceX: i, sourceY: l, targetX: u, targetY: c, label: f, labelStyle: p, labelShowBg: h, labelBgStyle: y, labelBgPadding: g, labelBgBorderRadius: v, style: m, sourcePosition: x = we.Bottom, targetPosition: k = we.Top, markerEnd: E, markerStart: N, pathOptions: M, interactionWidth: R }) => {
    const [S, P, A] = Ya({
      sourceX: i,
      sourceY: l,
      sourcePosition: x,
      targetX: u,
      targetY: c,
      targetPosition: k,
      borderRadius: M == null ? void 0 : M.borderRadius,
      offset: M == null ? void 0 : M.offset
    }), b = t.isInternal ? void 0 : r;
    return q.jsx(Li, { id: b, path: S, labelX: P, labelY: A, label: f, labelStyle: p, labelShowBg: h, labelBgStyle: y, labelBgPadding: g, labelBgBorderRadius: v, style: m, markerEnd: E, markerStart: N, interactionWidth: R });
  });
}
const Lm = Tm({ isInternal: !1 }), Im = Tm({ isInternal: !0 });
Lm.displayName = "SmoothStepEdge";
Im.displayName = "SmoothStepEdgeInternal";
function zm(t) {
  return G.memo(({ id: r, ...i }) => {
    var u;
    const l = t.isInternal ? void 0 : r;
    return q.jsx(Lm, { ...i, id: l, pathOptions: G.useMemo(() => {
      var c;
      return { borderRadius: 0, offset: (c = i.pathOptions) == null ? void 0 : c.offset };
    }, [(u = i.pathOptions) == null ? void 0 : u.offset]) });
  });
}
const DS = zm({ isInternal: !1 }), Rm = zm({ isInternal: !0 });
DS.displayName = "StepEdge";
Rm.displayName = "StepEdgeInternal";
function Am(t) {
  return G.memo(({ id: r, sourceX: i, sourceY: l, targetX: u, targetY: c, label: f, labelStyle: p, labelShowBg: h, labelBgStyle: y, labelBgPadding: g, labelBgBorderRadius: v, style: m, markerEnd: x, markerStart: k, interactionWidth: E }) => {
    const [N, M, R] = em({ sourceX: i, sourceY: l, targetX: u, targetY: c }), S = t.isInternal ? void 0 : r;
    return q.jsx(Li, { id: S, path: N, labelX: M, labelY: R, label: f, labelStyle: p, labelShowBg: h, labelBgStyle: y, labelBgPadding: g, labelBgBorderRadius: v, style: m, markerEnd: x, markerStart: k, interactionWidth: E });
  });
}
const OS = Am({ isInternal: !1 }), $m = Am({ isInternal: !0 });
OS.displayName = "StraightEdge";
$m.displayName = "StraightEdgeInternal";
function Dm(t) {
  return G.memo(({ id: r, sourceX: i, sourceY: l, targetX: u, targetY: c, sourcePosition: f = we.Bottom, targetPosition: p = we.Top, label: h, labelStyle: y, labelShowBg: g, labelBgStyle: v, labelBgPadding: m, labelBgBorderRadius: x, style: k, markerEnd: E, markerStart: N, pathOptions: M, interactionWidth: R }) => {
    const [S, P, A] = ac({
      sourceX: i,
      sourceY: l,
      sourcePosition: f,
      targetX: u,
      targetY: c,
      targetPosition: p,
      curvature: M == null ? void 0 : M.curvature
    }), b = t.isInternal ? void 0 : r;
    return q.jsx(Li, { id: b, path: S, labelX: P, labelY: A, label: h, labelStyle: y, labelShowBg: g, labelBgStyle: v, labelBgPadding: m, labelBgBorderRadius: x, style: k, markerEnd: E, markerStart: N, interactionWidth: R });
  });
}
const FS = Dm({ isInternal: !1 }), Om = Dm({ isInternal: !0 });
FS.displayName = "BezierEdge";
Om.displayName = "BezierEdgeInternal";
const Qp = {
  default: Om,
  straight: $m,
  step: Rm,
  smoothstep: Im,
  simplebezier: Pm
}, Gp = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null
}, jS = (t, r, i) => i === we.Left ? t - r : i === we.Right ? t + r : t, bS = (t, r, i) => i === we.Top ? t - r : i === we.Bottom ? t + r : t, qp = "react-flow__edgeupdater";
function Zp({ position: t, centerX: r, centerY: i, radius: l = 10, onMouseDown: u, onMouseEnter: c, onMouseOut: f, type: p }) {
  return q.jsx("circle", { onMouseDown: u, onMouseEnter: c, onMouseOut: f, className: tt([qp, `${qp}-${p}`]), cx: jS(r, l, t), cy: bS(i, l, t), r: l, stroke: "transparent", fill: "transparent" });
}
function HS({ isReconnectable: t, reconnectRadius: r, edge: i, sourceX: l, sourceY: u, targetX: c, targetY: f, sourcePosition: p, targetPosition: h, onReconnect: y, onReconnectStart: g, onReconnectEnd: v, setReconnecting: m, setUpdateHover: x }) {
  const k = We(), E = (P, A) => {
    if (P.button !== 0)
      return;
    const { autoPanOnConnect: b, domNode: B, isValidConnection: V, connectionMode: ee, connectionRadius: oe, lib: Z, onConnectStart: te, onConnectEnd: J, cancelConnection: C, nodeLookup: H, rfId: D, panBy: j, updateConnection: z } = k.getState(), L = A.type === "target", O = (K, X) => {
      m(!1), v == null || v(K, i, A.type, X);
    }, _ = (K) => y == null ? void 0 : y(i, K), F = (K, X) => {
      m(!0), g == null || g(P, i, A.type), te == null || te(K, X);
    };
    Qa.onPointerDown(P.nativeEvent, {
      autoPanOnConnect: b,
      connectionMode: ee,
      connectionRadius: oe,
      domNode: B,
      handleId: A.id,
      nodeId: A.nodeId,
      nodeLookup: H,
      isTarget: L,
      edgeUpdaterType: A.type,
      lib: Z,
      flowId: D,
      cancelConnection: C,
      panBy: j,
      isValidConnection: V,
      onConnect: _,
      onConnectStart: F,
      onConnectEnd: J,
      onReconnectEnd: O,
      updateConnection: z,
      getTransform: () => k.getState().transform,
      getFromHandle: () => k.getState().connection.fromHandle,
      dragThreshold: k.getState().connectionDragThreshold
    });
  }, N = (P) => E(P, { nodeId: i.target, id: i.targetHandle ?? null, type: "target" }), M = (P) => E(P, { nodeId: i.source, id: i.sourceHandle ?? null, type: "source" }), R = () => x(!0), S = () => x(!1);
  return q.jsxs(q.Fragment, { children: [(t === !0 || t === "source") && q.jsx(Zp, { position: p, centerX: l, centerY: u, radius: r, onMouseDown: N, onMouseEnter: R, onMouseOut: S, type: "source" }), (t === !0 || t === "target") && q.jsx(Zp, { position: h, centerX: c, centerY: f, radius: r, onMouseDown: M, onMouseEnter: R, onMouseOut: S, type: "target" })] });
}
function BS({ id: t, edgesFocusable: r, edgesReconnectable: i, elementsSelectable: l, onClick: u, onDoubleClick: c, onContextMenu: f, onMouseEnter: p, onMouseMove: h, onMouseLeave: y, reconnectRadius: g, onReconnect: v, onReconnectStart: m, onReconnectEnd: x, rfId: k, edgeTypes: E, noPanClassName: N, onError: M, disableKeyboardA11y: R }) {
  let S = Ie((xe) => xe.edgeLookup.get(t));
  const P = Ie((xe) => xe.defaultEdgeOptions);
  S = P ? { ...P, ...S } : S;
  let A = S.type || "default", b = (E == null ? void 0 : E[A]) || Qp[A];
  b === void 0 && (M == null || M("011", vn.error011(A)), A = "default", b = Qp.default);
  const B = !!(S.focusable || r && typeof S.focusable > "u"), V = typeof v < "u" && (S.reconnectable || i && typeof S.reconnectable > "u"), ee = !!(S.selectable || l && typeof S.selectable > "u"), oe = G.useRef(null), [Z, te] = G.useState(!1), [J, C] = G.useState(!1), H = We(), { zIndex: D, sourceX: j, sourceY: z, targetX: L, targetY: O, sourcePosition: _, targetPosition: F } = Ie(G.useCallback((xe) => {
    const ke = xe.nodeLookup.get(S.source), Se = xe.nodeLookup.get(S.target);
    if (!ke || !Se)
      return {
        zIndex: S.zIndex,
        ...Gp
      };
    const ze = R1({
      id: t,
      sourceNode: ke,
      targetNode: Se,
      sourceHandle: S.sourceHandle || null,
      targetHandle: S.targetHandle || null,
      connectionMode: xe.connectionMode,
      onError: M
    });
    return {
      zIndex: N1({
        selected: S.selected,
        zIndex: S.zIndex,
        sourceNode: ke,
        targetNode: Se,
        elevateOnSelect: xe.elevateEdgesOnSelect
      }),
      ...ze || Gp
    };
  }, [S.source, S.target, S.sourceHandle, S.targetHandle, S.selected, S.zIndex]), Qe), K = G.useMemo(() => S.markerStart ? `url('#${Xa(S.markerStart, k)}')` : void 0, [S.markerStart, k]), X = G.useMemo(() => S.markerEnd ? `url('#${Xa(S.markerEnd, k)}')` : void 0, [S.markerEnd, k]);
  if (S.hidden || j === null || z === null || L === null || O === null)
    return null;
  const ue = (xe) => {
    var Fe;
    const { addSelectedEdges: ke, unselectNodesAndEdges: Se, multiSelectionActive: ze } = H.getState();
    ee && (H.setState({ nodesSelectionActive: !1 }), S.selected && ze ? (Se({ nodes: [], edges: [S] }), (Fe = oe.current) == null || Fe.blur()) : ke([t])), u && u(xe, S);
  }, ce = c ? (xe) => {
    c(xe, { ...S });
  } : void 0, fe = f ? (xe) => {
    f(xe, { ...S });
  } : void 0, se = p ? (xe) => {
    p(xe, { ...S });
  } : void 0, de = h ? (xe) => {
    h(xe, { ...S });
  } : void 0, Ne = y ? (xe) => {
    y(xe, { ...S });
  } : void 0, Pe = (xe) => {
    var ke;
    if (!R && Fh.includes(xe.key) && ee) {
      const { unselectNodesAndEdges: Se, addSelectedEdges: ze } = H.getState();
      xe.key === "Escape" ? ((ke = oe.current) == null || ke.blur(), Se({ edges: [S] })) : ze([t]);
    }
  };
  return q.jsx("svg", { style: { zIndex: D }, children: q.jsxs("g", { className: tt([
    "react-flow__edge",
    `react-flow__edge-${A}`,
    S.className,
    N,
    {
      selected: S.selected,
      animated: S.animated,
      inactive: !ee && !u,
      updating: Z,
      selectable: ee
    }
  ]), onClick: ue, onDoubleClick: ce, onContextMenu: fe, onMouseEnter: se, onMouseMove: de, onMouseLeave: Ne, onKeyDown: B ? Pe : void 0, tabIndex: B ? 0 : void 0, role: S.ariaRole ?? (B ? "group" : "img"), "aria-roledescription": "edge", "data-id": t, "data-testid": `rf__edge-${t}`, "aria-label": S.ariaLabel === null ? void 0 : S.ariaLabel || `Edge from ${S.source} to ${S.target}`, "aria-describedby": B ? `${hm}-${k}` : void 0, ref: oe, ...S.domAttributes, children: [!J && q.jsx(b, { id: t, source: S.source, target: S.target, type: S.type, selected: S.selected, animated: S.animated, selectable: ee, deletable: S.deletable ?? !0, label: S.label, labelStyle: S.labelStyle, labelShowBg: S.labelShowBg, labelBgStyle: S.labelBgStyle, labelBgPadding: S.labelBgPadding, labelBgBorderRadius: S.labelBgBorderRadius, sourceX: j, sourceY: z, targetX: L, targetY: O, sourcePosition: _, targetPosition: F, data: S.data, style: S.style, sourceHandleId: S.sourceHandle, targetHandleId: S.targetHandle, markerStart: K, markerEnd: X, pathOptions: "pathOptions" in S ? S.pathOptions : void 0, interactionWidth: S.interactionWidth }), V && q.jsx(HS, { edge: S, isReconnectable: V, reconnectRadius: g, onReconnect: v, onReconnectStart: m, onReconnectEnd: x, sourceX: j, sourceY: z, targetX: L, targetY: O, sourcePosition: _, targetPosition: F, setUpdateHover: te, setReconnecting: C })] }) });
}
const VS = (t) => ({
  edgesFocusable: t.edgesFocusable,
  edgesReconnectable: t.edgesReconnectable,
  elementsSelectable: t.elementsSelectable,
  connectionMode: t.connectionMode,
  onError: t.onError
});
function Fm({ defaultMarkerColor: t, onlyRenderVisibleElements: r, rfId: i, edgeTypes: l, noPanClassName: u, onReconnect: c, onEdgeContextMenu: f, onEdgeMouseEnter: p, onEdgeMouseMove: h, onEdgeMouseLeave: y, onEdgeClick: g, reconnectRadius: v, onEdgeDoubleClick: m, onReconnectStart: x, onReconnectEnd: k, disableKeyboardA11y: E }) {
  const { edgesFocusable: N, edgesReconnectable: M, elementsSelectable: R, onError: S } = Ie(VS, Qe), P = PS(r);
  return q.jsxs("div", { className: "react-flow__edges", children: [q.jsx(RS, { defaultColor: t, rfId: i }), P.map((A) => q.jsx(BS, { id: A, edgesFocusable: N, edgesReconnectable: M, elementsSelectable: R, noPanClassName: u, onReconnect: c, onContextMenu: f, onMouseEnter: p, onMouseMove: h, onMouseLeave: y, onClick: g, reconnectRadius: v, onDoubleClick: m, onReconnectStart: x, onReconnectEnd: k, rfId: i, onError: S, edgeTypes: l, disableKeyboardA11y: E }, A))] });
}
Fm.displayName = "EdgeRenderer";
const US = G.memo(Fm), WS = (t) => `translate(${t.transform[0]}px,${t.transform[1]}px) scale(${t.transform[2]})`;
function YS({ children: t }) {
  const r = Ie(WS);
  return q.jsx("div", { className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: r }, children: t });
}
function XS(t) {
  const r = hc(), i = G.useRef(!1);
  G.useEffect(() => {
    !i.current && r.viewportInitialized && t && (setTimeout(() => t(r), 1), i.current = !0);
  }, [t, r.viewportInitialized]);
}
const KS = (t) => {
  var r;
  return (r = t.panZoom) == null ? void 0 : r.syncViewport;
};
function QS(t) {
  const r = Ie(KS), i = We();
  return G.useEffect(() => {
    t && (r == null || r(t), i.setState({ transform: [t.x, t.y, t.zoom] }));
  }, [t, r]), null;
}
function GS(t) {
  return t.connection.inProgress ? { ...t.connection, to: Ti(t.connection.to, t.transform) } : { ...t.connection };
}
function qS(t) {
  return GS;
}
function ZS(t) {
  const r = qS();
  return Ie(r, Qe);
}
const JS = (t) => ({
  nodesConnectable: t.nodesConnectable,
  isValid: t.connection.isValid,
  inProgress: t.connection.inProgress,
  width: t.width,
  height: t.height
});
function eE({ containerStyle: t, style: r, type: i, component: l }) {
  const { nodesConnectable: u, width: c, height: f, isValid: p, inProgress: h } = Ie(JS, Qe);
  return !(c && u && h) ? null : q.jsx("svg", { style: t, width: c, height: f, className: "react-flow__connectionline react-flow__container", children: q.jsx("g", { className: tt(["react-flow__connection", Hh(p)]), children: q.jsx(jm, { style: r, type: i, CustomComponent: l, isValid: p }) }) });
}
const jm = ({ style: t, type: r = rr.Bezier, CustomComponent: i, isValid: l }) => {
  const { inProgress: u, from: c, fromNode: f, fromHandle: p, fromPosition: h, to: y, toNode: g, toHandle: v, toPosition: m } = ZS();
  if (!u)
    return;
  if (i)
    return q.jsx(i, { connectionLineType: r, connectionLineStyle: t, fromNode: f, fromHandle: p, fromX: c.x, fromY: c.y, toX: y.x, toY: y.y, fromPosition: h, toPosition: m, connectionStatus: Hh(l), toNode: g, toHandle: v });
  let x = "";
  const k = {
    sourceX: c.x,
    sourceY: c.y,
    sourcePosition: h,
    targetX: y.x,
    targetY: y.y,
    targetPosition: m
  };
  switch (r) {
    case rr.Bezier:
      [x] = ac(k);
      break;
    case rr.SimpleBezier:
      [x] = Cm(k);
      break;
    case rr.Step:
      [x] = Ya({
        ...k,
        borderRadius: 0
      });
      break;
    case rr.SmoothStep:
      [x] = Ya(k);
      break;
    default:
      [x] = em(k);
  }
  return q.jsx("path", { d: x, fill: "none", className: "react-flow__connection-path", style: t });
};
jm.displayName = "ConnectionLine";
const tE = {};
function Jp(t = tE) {
  G.useRef(t), We(), G.useEffect(() => {
  }, [t]);
}
function nE() {
  We(), G.useRef(!1), G.useEffect(() => {
  }, []);
}
function bm({ nodeTypes: t, edgeTypes: r, onInit: i, onNodeClick: l, onEdgeClick: u, onNodeDoubleClick: c, onEdgeDoubleClick: f, onNodeMouseEnter: p, onNodeMouseMove: h, onNodeMouseLeave: y, onNodeContextMenu: g, onSelectionContextMenu: v, onSelectionStart: m, onSelectionEnd: x, connectionLineType: k, connectionLineStyle: E, connectionLineComponent: N, connectionLineContainerStyle: M, selectionKeyCode: R, selectionOnDrag: S, selectionMode: P, multiSelectionKeyCode: A, panActivationKeyCode: b, zoomActivationKeyCode: B, deleteKeyCode: V, onlyRenderVisibleElements: ee, elementsSelectable: oe, defaultViewport: Z, translateExtent: te, minZoom: J, maxZoom: C, preventScrolling: H, defaultMarkerColor: D, zoomOnScroll: j, zoomOnPinch: z, panOnScroll: L, panOnScrollSpeed: O, panOnScrollMode: _, zoomOnDoubleClick: F, panOnDrag: K, onPaneClick: X, onPaneMouseEnter: ue, onPaneMouseMove: ce, onPaneMouseLeave: fe, onPaneScroll: se, onPaneContextMenu: de, paneClickDistance: Ne, nodeClickDistance: Pe, onEdgeContextMenu: xe, onEdgeMouseEnter: ke, onEdgeMouseMove: Se, onEdgeMouseLeave: ze, reconnectRadius: Fe, onReconnect: vt, onReconnectStart: Kt, onReconnectEnd: bt, noDragClassName: Tt, noWheelClassName: St, noPanClassName: ne, disableKeyboardA11y: pe, nodeExtent: Me, rfId: Te, viewport: $e, onViewportChange: Oe }) {
  return Jp(t), Jp(r), nE(), XS(i), QS($e), q.jsx(wS, { onPaneClick: X, onPaneMouseEnter: ue, onPaneMouseMove: ce, onPaneMouseLeave: fe, onPaneContextMenu: de, onPaneScroll: se, paneClickDistance: Ne, deleteKeyCode: V, selectionKeyCode: R, selectionOnDrag: S, selectionMode: P, onSelectionStart: m, onSelectionEnd: x, multiSelectionKeyCode: A, panActivationKeyCode: b, zoomActivationKeyCode: B, elementsSelectable: oe, zoomOnScroll: j, zoomOnPinch: z, zoomOnDoubleClick: F, panOnScroll: L, panOnScrollSpeed: O, panOnScrollMode: _, panOnDrag: K, defaultViewport: Z, translateExtent: te, minZoom: J, maxZoom: C, onSelectionContextMenu: v, preventScrolling: H, noDragClassName: Tt, noWheelClassName: St, noPanClassName: ne, disableKeyboardA11y: pe, onViewportChange: Oe, isControlledViewport: !!$e, children: q.jsxs(YS, { children: [q.jsx(US, { edgeTypes: r, onEdgeClick: u, onEdgeDoubleClick: f, onReconnect: vt, onReconnectStart: Kt, onReconnectEnd: bt, onlyRenderVisibleElements: ee, onEdgeContextMenu: xe, onEdgeMouseEnter: ke, onEdgeMouseMove: Se, onEdgeMouseLeave: ze, reconnectRadius: Fe, defaultMarkerColor: D, noPanClassName: ne, disableKeyboardA11y: pe, rfId: Te }), q.jsx(eE, { style: E, type: k, component: N, containerStyle: M }), q.jsx("div", { className: "react-flow__edgelabel-renderer" }), q.jsx(MS, { nodeTypes: t, onNodeClick: l, onNodeDoubleClick: c, onNodeMouseEnter: p, onNodeMouseMove: h, onNodeMouseLeave: y, onNodeContextMenu: g, nodeClickDistance: Pe, onlyRenderVisibleElements: ee, noPanClassName: ne, noDragClassName: Tt, disableKeyboardA11y: pe, nodeExtent: Me, rfId: Te }), q.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
bm.displayName = "GraphView";
const rE = G.memo(bm), eh = ({ nodes: t, edges: r, defaultNodes: i, defaultEdges: l, width: u, height: c, fitView: f, fitViewOptions: p, minZoom: h = 0.5, maxZoom: y = 2, nodeOrigin: g, nodeExtent: v } = {}) => {
  const m = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), N = l ?? r ?? [], M = i ?? t ?? [], R = g ?? [0, 0], S = v ?? vi;
  nm(k, E, N);
  const P = Ka(M, m, x, {
    nodeOrigin: R,
    nodeExtent: S,
    elevateNodesOnSelect: !1
  });
  let A = [0, 0, 1];
  if (f && u && c) {
    const b = Pi(m, {
      filter: (oe) => !!((oe.width || oe.initialWidth) && (oe.height || oe.initialHeight))
    }), { x: B, y: V, zoom: ee } = lc(b, u, c, h, y, (p == null ? void 0 : p.padding) ?? 0.1);
    A = [B, V, ee];
  }
  return {
    rfId: "1",
    width: 0,
    height: 0,
    transform: A,
    nodes: M,
    nodesInitialized: P,
    nodeLookup: m,
    parentLookup: x,
    edges: N,
    edgeLookup: E,
    connectionLookup: k,
    onNodesChange: null,
    onEdgesChange: null,
    hasDefaultNodes: i !== void 0,
    hasDefaultEdges: l !== void 0,
    panZoom: null,
    minZoom: h,
    maxZoom: y,
    translateExtent: vi,
    nodeExtent: S,
    nodesSelectionActive: !1,
    userSelectionActive: !1,
    userSelectionRect: null,
    connectionMode: mo.Strict,
    domNode: null,
    paneDragging: !1,
    noPanClassName: "nopan",
    nodeOrigin: R,
    nodeDragThreshold: 1,
    connectionDragThreshold: 1,
    snapGrid: [15, 15],
    snapToGrid: !1,
    nodesDraggable: !0,
    nodesConnectable: !0,
    nodesFocusable: !0,
    edgesFocusable: !0,
    edgesReconnectable: !0,
    elementsSelectable: !0,
    elevateNodesOnSelect: !0,
    elevateEdgesOnSelect: !1,
    selectNodesOnDrag: !0,
    multiSelectionActive: !1,
    fitViewQueued: f ?? !1,
    fitViewOptions: p,
    fitViewResolver: null,
    connection: { ...bh },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: w1,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: jh
  };
}, oE = ({ nodes: t, edges: r, defaultNodes: i, defaultEdges: l, width: u, height: c, fitView: f, fitViewOptions: p, minZoom: h, maxZoom: y, nodeOrigin: g, nodeExtent: v }) => Ex((m, x) => {
  async function k() {
    const { nodeLookup: E, panZoom: N, fitViewOptions: M, fitViewResolver: R, width: S, height: P, minZoom: A, maxZoom: b } = x();
    N && (await y1({
      nodes: E,
      width: S,
      height: P,
      panZoom: N,
      minZoom: A,
      maxZoom: b
    }, M), R == null || R.resolve(!0), m({ fitViewResolver: null }));
  }
  return {
    ...eh({
      nodes: t,
      edges: r,
      width: u,
      height: c,
      fitView: f,
      fitViewOptions: p,
      minZoom: h,
      maxZoom: y,
      nodeOrigin: g,
      nodeExtent: v,
      defaultNodes: i,
      defaultEdges: l
    }),
    setNodes: (E) => {
      const { nodeLookup: N, parentLookup: M, nodeOrigin: R, elevateNodesOnSelect: S, fitViewQueued: P } = x(), A = Ka(E, N, M, {
        nodeOrigin: R,
        nodeExtent: v,
        elevateNodesOnSelect: S,
        checkEquality: !0
      });
      P && A ? (k(), m({ nodes: E, nodesInitialized: A, fitViewQueued: !1, fitViewOptions: void 0 })) : m({ nodes: E, nodesInitialized: A });
    },
    setEdges: (E) => {
      const { connectionLookup: N, edgeLookup: M } = x();
      nm(N, M, E), m({ edges: E });
    },
    setDefaultNodesAndEdges: (E, N) => {
      if (E) {
        const { setNodes: M } = x();
        M(E), m({ hasDefaultNodes: !0 });
      }
      if (N) {
        const { setEdges: M } = x();
        M(N), m({ hasDefaultEdges: !0 });
      }
    },
    /*
     * Every node gets registerd at a ResizeObserver. Whenever a node
     * changes its dimensions, this function is called to measure the
     * new dimensions and update the nodes.
     */
    updateNodeInternals: (E) => {
      const { triggerNodeChanges: N, nodeLookup: M, parentLookup: R, domNode: S, nodeOrigin: P, nodeExtent: A, debug: b, fitViewQueued: B } = x(), { changes: V, updatedInternals: ee } = j1(E, M, R, S, P, A);
      ee && (D1(M, R, { nodeOrigin: P, nodeExtent: A }), B ? (k(), m({ fitViewQueued: !1, fitViewOptions: void 0 })) : m({}), (V == null ? void 0 : V.length) > 0 && (b && console.log("React Flow: trigger node changes", V), N == null || N(V)));
    },
    updateNodePositions: (E, N = !1) => {
      const M = [], R = [], { nodeLookup: S, triggerNodeChanges: P } = x();
      for (const [A, b] of E) {
        const B = S.get(A), V = !!(B != null && B.expandParent && (B != null && B.parentId) && (b != null && b.position)), ee = {
          id: A,
          type: "position",
          position: V ? {
            x: Math.max(0, b.position.x),
            y: Math.max(0, b.position.y)
          } : b.position,
          dragging: N
        };
        V && B.parentId && M.push({
          id: A,
          parentId: B.parentId,
          rect: {
            ...b.internals.positionAbsolute,
            width: b.measured.width ?? 0,
            height: b.measured.height ?? 0
          }
        }), R.push(ee);
      }
      if (M.length > 0) {
        const { parentLookup: A, nodeOrigin: b } = x(), B = pc(M, S, A, b);
        R.push(...B);
      }
      P(R);
    },
    triggerNodeChanges: (E) => {
      const { onNodesChange: N, setNodes: M, nodes: R, hasDefaultNodes: S, debug: P } = x();
      if (E != null && E.length) {
        if (S) {
          const A = Vx(E, R);
          M(A);
        }
        P && console.log("React Flow: trigger node changes", E), N == null || N(E);
      }
    },
    triggerEdgeChanges: (E) => {
      const { onEdgesChange: N, setEdges: M, edges: R, hasDefaultEdges: S, debug: P } = x();
      if (E != null && E.length) {
        if (S) {
          const A = Ux(E, R);
          M(A);
        }
        P && console.log("React Flow: trigger edge changes", E), N == null || N(E);
      }
    },
    addSelectedNodes: (E) => {
      const { multiSelectionActive: N, edgeLookup: M, nodeLookup: R, triggerNodeChanges: S, triggerEdgeChanges: P } = x();
      if (N) {
        const A = E.map((b) => kr(b, !0));
        S(A);
        return;
      }
      S(ao(R, /* @__PURE__ */ new Set([...E]), !0)), P(ao(M));
    },
    addSelectedEdges: (E) => {
      const { multiSelectionActive: N, edgeLookup: M, nodeLookup: R, triggerNodeChanges: S, triggerEdgeChanges: P } = x();
      if (N) {
        const A = E.map((b) => kr(b, !0));
        P(A);
        return;
      }
      P(ao(M, /* @__PURE__ */ new Set([...E]))), S(ao(R, /* @__PURE__ */ new Set(), !0));
    },
    unselectNodesAndEdges: ({ nodes: E, edges: N } = {}) => {
      const { edges: M, nodes: R, nodeLookup: S, triggerNodeChanges: P, triggerEdgeChanges: A } = x(), b = E || R, B = N || M, V = b.map((oe) => {
        const Z = S.get(oe.id);
        return Z && (Z.selected = !1), kr(oe.id, !1);
      }), ee = B.map((oe) => kr(oe.id, !1));
      P(V), A(ee);
    },
    setMinZoom: (E) => {
      const { panZoom: N, maxZoom: M } = x();
      N == null || N.setScaleExtent([E, M]), m({ minZoom: E });
    },
    setMaxZoom: (E) => {
      const { panZoom: N, minZoom: M } = x();
      N == null || N.setScaleExtent([M, E]), m({ maxZoom: E });
    },
    setTranslateExtent: (E) => {
      var N;
      (N = x().panZoom) == null || N.setTranslateExtent(E), m({ translateExtent: E });
    },
    setPaneClickDistance: (E) => {
      var N;
      (N = x().panZoom) == null || N.setClickDistance(E);
    },
    resetSelectedElements: () => {
      const { edges: E, nodes: N, triggerNodeChanges: M, triggerEdgeChanges: R, elementsSelectable: S } = x();
      if (!S)
        return;
      const P = N.reduce((b, B) => B.selected ? [...b, kr(B.id, !1)] : b, []), A = E.reduce((b, B) => B.selected ? [...b, kr(B.id, !1)] : b, []);
      M(P), R(A);
    },
    setNodeExtent: (E) => {
      const { nodes: N, nodeLookup: M, parentLookup: R, nodeOrigin: S, elevateNodesOnSelect: P, nodeExtent: A } = x();
      E[0][0] === A[0][0] && E[0][1] === A[0][1] && E[1][0] === A[1][0] && E[1][1] === A[1][1] || (Ka(N, M, R, {
        nodeOrigin: S,
        nodeExtent: E,
        elevateNodesOnSelect: P,
        checkEquality: !1
      }), m({ nodeExtent: E }));
    },
    panBy: (E) => {
      const { transform: N, width: M, height: R, panZoom: S, translateExtent: P } = x();
      return b1({ delta: E, panZoom: S, transform: N, translateExtent: P, width: M, height: R });
    },
    setCenter: async (E, N, M) => {
      const { width: R, height: S, maxZoom: P, panZoom: A } = x();
      if (!A)
        return Promise.resolve(!1);
      const b = typeof (M == null ? void 0 : M.zoom) < "u" ? M.zoom : P;
      return await A.setViewport({
        x: R / 2 - E * b,
        y: S / 2 - N * b,
        zoom: b
      }, { duration: M == null ? void 0 : M.duration, ease: M == null ? void 0 : M.ease, interpolate: M == null ? void 0 : M.interpolate }), Promise.resolve(!0);
    },
    cancelConnection: () => {
      m({
        connection: { ...bh }
      });
    },
    updateConnection: (E) => {
      m({ connection: E });
    },
    reset: () => m({ ...eh() })
  };
}, Object.is);
function iE({ initialNodes: t, initialEdges: r, defaultNodes: i, defaultEdges: l, initialWidth: u, initialHeight: c, initialMinZoom: f, initialMaxZoom: p, initialFitViewOptions: h, fitView: y, nodeOrigin: g, nodeExtent: v, children: m }) {
  const [x] = G.useState(() => oE({
    nodes: t,
    edges: r,
    defaultNodes: i,
    defaultEdges: l,
    width: u,
    height: c,
    fitView: y,
    minZoom: f,
    maxZoom: p,
    fitViewOptions: h,
    nodeOrigin: g,
    nodeExtent: v
  }));
  return q.jsx(_x, { value: x, children: q.jsx(Kx, { children: m }) });
}
function sE({ children: t, nodes: r, edges: i, defaultNodes: l, defaultEdges: u, width: c, height: f, fitView: p, fitViewOptions: h, minZoom: y, maxZoom: g, nodeOrigin: v, nodeExtent: m }) {
  return G.useContext(Nl) ? q.jsx(q.Fragment, { children: t }) : q.jsx(iE, { initialNodes: r, initialEdges: i, defaultNodes: l, defaultEdges: u, initialWidth: c, initialHeight: f, fitView: p, initialFitViewOptions: h, initialMinZoom: y, initialMaxZoom: g, nodeOrigin: v, nodeExtent: m, children: t });
}
const lE = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function uE({ nodes: t, edges: r, defaultNodes: i, defaultEdges: l, className: u, nodeTypes: c, edgeTypes: f, onNodeClick: p, onEdgeClick: h, onInit: y, onMove: g, onMoveStart: v, onMoveEnd: m, onConnect: x, onConnectStart: k, onConnectEnd: E, onClickConnectStart: N, onClickConnectEnd: M, onNodeMouseEnter: R, onNodeMouseMove: S, onNodeMouseLeave: P, onNodeContextMenu: A, onNodeDoubleClick: b, onNodeDragStart: B, onNodeDrag: V, onNodeDragStop: ee, onNodesDelete: oe, onEdgesDelete: Z, onDelete: te, onSelectionChange: J, onSelectionDragStart: C, onSelectionDrag: H, onSelectionDragStop: D, onSelectionContextMenu: j, onSelectionStart: z, onSelectionEnd: L, onBeforeDelete: O, connectionMode: _, connectionLineType: F = rr.Bezier, connectionLineStyle: K, connectionLineComponent: X, connectionLineContainerStyle: ue, deleteKeyCode: ce = "Backspace", selectionKeyCode: fe = "Shift", selectionOnDrag: se = !1, selectionMode: de = wi.Full, panActivationKeyCode: Ne = "Space", multiSelectionKeyCode: Pe = hl() ? "Meta" : "Control", zoomActivationKeyCode: xe = hl() ? "Meta" : "Control", snapToGrid: ke, snapGrid: Se, onlyRenderVisibleElements: ze = !1, selectNodesOnDrag: Fe, nodesDraggable: vt, autoPanOnNodeFocus: Kt, nodesConnectable: bt, nodesFocusable: Tt, nodeOrigin: St = mm, edgesFocusable: ne, edgesReconnectable: pe, elementsSelectable: Me = !0, defaultViewport: Te = Dx, minZoom: $e = 0.5, maxZoom: Oe = 2, translateExtent: st = vi, preventScrolling: Lt = !0, nodeExtent: nt, defaultMarkerColor: be = "#b1b1b7", zoomOnScroll: Je = !0, zoomOnPinch: un = !0, panOnScroll: It = !1, panOnScrollSpeed: rt = 0.5, panOnScrollMode: Qt = Mr.Free, zoomOnDoubleClick: ft = !0, panOnDrag: Rn = !0, onPaneClick: ir, onPaneMouseEnter: An, onPaneMouseMove: Gt, onPaneMouseLeave: lt, onPaneScroll: zt, onPaneContextMenu: Ir, paneClickDistance: So = 0, nodeClickDistance: Ii = 0, children: zi, onReconnect: Eo, onReconnectStart: Ri, onReconnectEnd: sr, onEdgeContextMenu: _o, onEdgeDoubleClick: lr, onEdgeMouseEnter: Pl, onEdgeMouseMove: ur, onEdgeMouseLeave: zr, reconnectRadius: Rr = 10, onNodesChange: ko, onEdgesChange: Tl, noDragClassName: Ll = "nodrag", noWheelClassName: Il = "nowheel", noPanClassName: an = "nopan", fitView: No, fitViewOptions: Co, connectOnClick: zl, attributionPosition: Ai, proOptions: $i, defaultEdgeOptions: Di, elevateNodesOnSelect: Oi, elevateEdgesOnSelect: Rl, disableKeyboardA11y: Fi = !1, autoPanOnConnect: Ye, autoPanOnNodeDrag: Al, autoPanSpeed: Mo, connectionRadius: ji, isValidConnection: Ar, onError: $l, style: bi, id: ar, nodeDragThreshold: Ht, connectionDragThreshold: Dl, viewport: Rt, onViewportChange: Ol, width: Fl, height: jl, colorMode: $r = "light", debug: Dr, onScroll: cn, ariaLabelConfig: Or, ...bl }, Hl) {
  const cr = ar || "1", Hi = bx($r), Po = G.useCallback(($n) => {
    $n.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), cn == null || cn($n);
  }, [cn]);
  return q.jsx("div", { "data-testid": "rf__wrapper", ...bl, onScroll: Po, style: { ...bi, ...lE }, ref: Hl, className: tt(["react-flow", u, Hi]), id: ar, role: "application", children: q.jsxs(sE, { nodes: t, edges: r, width: Fl, height: jl, fitView: No, fitViewOptions: Co, minZoom: $e, maxZoom: Oe, nodeOrigin: St, nodeExtent: nt, children: [q.jsx(rE, { onInit: y, onNodeClick: p, onEdgeClick: h, onNodeMouseEnter: R, onNodeMouseMove: S, onNodeMouseLeave: P, onNodeContextMenu: A, onNodeDoubleClick: b, nodeTypes: c, edgeTypes: f, connectionLineType: F, connectionLineStyle: K, connectionLineComponent: X, connectionLineContainerStyle: ue, selectionKeyCode: fe, selectionOnDrag: se, selectionMode: de, deleteKeyCode: ce, multiSelectionKeyCode: Pe, panActivationKeyCode: Ne, zoomActivationKeyCode: xe, onlyRenderVisibleElements: ze, defaultViewport: Te, translateExtent: st, minZoom: $e, maxZoom: Oe, preventScrolling: Lt, zoomOnScroll: Je, zoomOnPinch: un, zoomOnDoubleClick: ft, panOnScroll: It, panOnScrollSpeed: rt, panOnScrollMode: Qt, panOnDrag: Rn, onPaneClick: ir, onPaneMouseEnter: An, onPaneMouseMove: Gt, onPaneMouseLeave: lt, onPaneScroll: zt, onPaneContextMenu: Ir, paneClickDistance: So, nodeClickDistance: Ii, onSelectionContextMenu: j, onSelectionStart: z, onSelectionEnd: L, onReconnect: Eo, onReconnectStart: Ri, onReconnectEnd: sr, onEdgeContextMenu: _o, onEdgeDoubleClick: lr, onEdgeMouseEnter: Pl, onEdgeMouseMove: ur, onEdgeMouseLeave: zr, reconnectRadius: Rr, defaultMarkerColor: be, noDragClassName: Ll, noWheelClassName: Il, noPanClassName: an, rfId: cr, disableKeyboardA11y: Fi, nodeExtent: nt, viewport: Rt, onViewportChange: Ol }), q.jsx(jx, { nodes: t, edges: r, defaultNodes: i, defaultEdges: l, onConnect: x, onConnectStart: k, onConnectEnd: E, onClickConnectStart: N, onClickConnectEnd: M, nodesDraggable: vt, autoPanOnNodeFocus: Kt, nodesConnectable: bt, nodesFocusable: Tt, edgesFocusable: ne, edgesReconnectable: pe, elementsSelectable: Me, elevateNodesOnSelect: Oi, elevateEdgesOnSelect: Rl, minZoom: $e, maxZoom: Oe, nodeExtent: nt, onNodesChange: ko, onEdgesChange: Tl, snapToGrid: ke, snapGrid: Se, connectionMode: _, translateExtent: st, connectOnClick: zl, defaultEdgeOptions: Di, fitView: No, fitViewOptions: Co, onNodesDelete: oe, onEdgesDelete: Z, onDelete: te, onNodeDragStart: B, onNodeDrag: V, onNodeDragStop: ee, onSelectionDrag: H, onSelectionDragStart: C, onSelectionDragStop: D, onMove: g, onMoveStart: v, onMoveEnd: m, noPanClassName: an, nodeOrigin: St, rfId: cr, autoPanOnConnect: Ye, autoPanOnNodeDrag: Al, autoPanSpeed: Mo, onError: $l, connectionRadius: ji, isValidConnection: Ar, selectNodesOnDrag: Fe, nodeDragThreshold: Ht, connectionDragThreshold: Dl, onBeforeDelete: O, paneClickDistance: So, debug: Dr, ariaLabelConfig: Or }), q.jsx($x, { onSelectionChange: J }), zi, q.jsx(Lx, { proOptions: $i, position: Ai }), q.jsx(Tx, { rfId: cr, disableKeyboardA11y: Fi })] }) });
}
var aE = ym(uE);
function cE({ dimensions: t, lineWidth: r, variant: i, className: l }) {
  return q.jsx("path", { strokeWidth: r, d: `M${t[0] / 2} 0 V${t[1]} M0 ${t[1] / 2} H${t[0]}`, className: tt(["react-flow__background-pattern", i, l]) });
}
function fE({ radius: t, className: r }) {
  return q.jsx("circle", { cx: t, cy: t, r: t, className: tt(["react-flow__background-pattern", "dots", r]) });
}
var or;
(function(t) {
  t.Lines = "lines", t.Dots = "dots", t.Cross = "cross";
})(or || (or = {}));
const dE = {
  [or.Dots]: 1,
  [or.Lines]: 1,
  [or.Cross]: 6
}, pE = (t) => ({ transform: t.transform, patternId: `pattern-${t.rfId}` });
function Hm({
  id: t,
  variant: r = or.Dots,
  // only used for dots and cross
  gap: i = 20,
  // only used for lines and cross
  size: l,
  lineWidth: u = 1,
  offset: c = 0,
  color: f,
  bgColor: p,
  style: h,
  className: y,
  patternClassName: g
}) {
  const v = G.useRef(null), { transform: m, patternId: x } = Ie(pE, Qe), k = l || dE[r], E = r === or.Dots, N = r === or.Cross, M = Array.isArray(i) ? i : [i, i], R = [M[0] * m[2] || 1, M[1] * m[2] || 1], S = k * m[2], P = Array.isArray(c) ? c : [c, c], A = N ? [S, S] : R, b = [
    P[0] * m[2] || 1 + A[0] / 2,
    P[1] * m[2] || 1 + A[1] / 2
  ], B = `${x}${t || ""}`;
  return q.jsxs("svg", { className: tt(["react-flow__background", y]), style: {
    ...h,
    ...Ml,
    "--xy-background-color-props": p,
    "--xy-background-pattern-color-props": f
  }, ref: v, "data-testid": "rf__background", children: [q.jsx("pattern", { id: B, x: m[0] % R[0], y: m[1] % R[1], width: R[0], height: R[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${b[0]},-${b[1]})`, children: E ? q.jsx(fE, { radius: S / 2, className: g }) : q.jsx(cE, { dimensions: A, lineWidth: u, variant: r, className: g }) }), q.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${B})` })] });
}
Hm.displayName = "Background";
const hE = G.memo(Hm);
function mE() {
  return q.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: q.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function gE() {
  return q.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: q.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function yE() {
  return q.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: q.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function vE() {
  return q.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: q.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function wE() {
  return q.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: q.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function qs({ children: t, className: r, ...i }) {
  return q.jsx("button", { type: "button", className: tt(["react-flow__controls-button", r]), ...i, children: t });
}
const xE = (t) => ({
  isInteractive: t.nodesDraggable || t.nodesConnectable || t.elementsSelectable,
  minZoomReached: t.transform[2] <= t.minZoom,
  maxZoomReached: t.transform[2] >= t.maxZoom,
  ariaLabelConfig: t.ariaLabelConfig
});
function Bm({ style: t, showZoom: r = !0, showFitView: i = !0, showInteractive: l = !0, fitViewOptions: u, onZoomIn: c, onZoomOut: f, onFitView: p, onInteractiveChange: h, className: y, children: g, position: v = "bottom-left", orientation: m = "vertical", "aria-label": x }) {
  const k = We(), { isInteractive: E, minZoomReached: N, maxZoomReached: M, ariaLabelConfig: R } = Ie(xE, Qe), { zoomIn: S, zoomOut: P, fitView: A } = hc(), b = () => {
    S(), c == null || c();
  }, B = () => {
    P(), f == null || f();
  }, V = () => {
    A(u), p == null || p();
  }, ee = () => {
    k.setState({
      nodesDraggable: !E,
      nodesConnectable: !E,
      elementsSelectable: !E
    }), h == null || h(!E);
  }, oe = m === "horizontal" ? "horizontal" : "vertical";
  return q.jsxs(Cl, { className: tt(["react-flow__controls", oe, y]), position: v, style: t, "data-testid": "rf__controls", "aria-label": x ?? R["controls.ariaLabel"], children: [r && q.jsxs(q.Fragment, { children: [q.jsx(qs, { onClick: b, className: "react-flow__controls-zoomin", title: R["controls.zoomIn.ariaLabel"], "aria-label": R["controls.zoomIn.ariaLabel"], disabled: M, children: q.jsx(mE, {}) }), q.jsx(qs, { onClick: B, className: "react-flow__controls-zoomout", title: R["controls.zoomOut.ariaLabel"], "aria-label": R["controls.zoomOut.ariaLabel"], disabled: N, children: q.jsx(gE, {}) })] }), i && q.jsx(qs, { className: "react-flow__controls-fitview", onClick: V, title: R["controls.fitView.ariaLabel"], "aria-label": R["controls.fitView.ariaLabel"], children: q.jsx(yE, {}) }), l && q.jsx(qs, { className: "react-flow__controls-interactive", onClick: ee, title: R["controls.interactive.ariaLabel"], "aria-label": R["controls.interactive.ariaLabel"], children: E ? q.jsx(wE, {}) : q.jsx(vE, {}) }), g] });
}
Bm.displayName = "Controls";
const SE = G.memo(Bm);
function EE({ id: t, x: r, y: i, width: l, height: u, style: c, color: f, strokeColor: p, strokeWidth: h, className: y, borderRadius: g, shapeRendering: v, selected: m, onClick: x }) {
  const { background: k, backgroundColor: E } = c || {}, N = f || k || E;
  return q.jsx("rect", { className: tt(["react-flow__minimap-node", { selected: m }, y]), x: r, y: i, rx: g, ry: g, width: l, height: u, style: {
    fill: N,
    stroke: p,
    strokeWidth: h
  }, shapeRendering: v, onClick: x ? (M) => x(M, t) : void 0 });
}
const _E = G.memo(EE), kE = (t) => t.nodes.map((r) => r.id), Da = (t) => t instanceof Function ? t : () => t;
function NE({
  nodeStrokeColor: t,
  nodeColor: r,
  nodeClassName: i = "",
  nodeBorderRadius: l = 5,
  nodeStrokeWidth: u,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: c = _E,
  onClick: f
}) {
  const p = Ie(kE, Qe), h = Da(r), y = Da(t), g = Da(i), v = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return q.jsx(q.Fragment, { children: p.map((m) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    q.jsx(ME, { id: m, nodeColorFunc: h, nodeStrokeColorFunc: y, nodeClassNameFunc: g, nodeBorderRadius: l, nodeStrokeWidth: u, NodeComponent: c, onClick: f, shapeRendering: v }, m)
  )) });
}
function CE({ id: t, nodeColorFunc: r, nodeStrokeColorFunc: i, nodeClassNameFunc: l, nodeBorderRadius: u, nodeStrokeWidth: c, shapeRendering: f, NodeComponent: p, onClick: h }) {
  const { node: y, x: g, y: v, width: m, height: x } = Ie((k) => {
    const { internals: E } = k.nodeLookup.get(t), N = E.userNode, { x: M, y: R } = E.positionAbsolute, { width: S, height: P } = zn(N);
    return {
      node: N,
      x: M,
      y: R,
      width: S,
      height: P
    };
  }, Qe);
  return !y || y.hidden || !Xh(y) ? null : q.jsx(p, { x: g, y: v, width: m, height: x, style: y.style, selected: !!y.selected, className: l(y), color: r(y), borderRadius: u, strokeColor: i(y), strokeWidth: c, shapeRendering: f, onClick: h, id: y.id });
}
const ME = G.memo(CE);
var PE = G.memo(NE);
const TE = 200, LE = 150, IE = (t) => !t.hidden, zE = (t) => {
  const r = {
    x: -t.transform[0] / t.transform[2],
    y: -t.transform[1] / t.transform[2],
    width: t.width / t.transform[2],
    height: t.height / t.transform[2]
  };
  return {
    viewBB: r,
    boundingRect: t.nodeLookup.size > 0 ? Yh(Pi(t.nodeLookup, { filter: IE }), r) : r,
    rfId: t.rfId,
    panZoom: t.panZoom,
    translateExtent: t.translateExtent,
    flowWidth: t.width,
    flowHeight: t.height,
    ariaLabelConfig: t.ariaLabelConfig
  };
}, RE = "react-flow__minimap-desc";
function Vm({
  style: t,
  className: r,
  nodeStrokeColor: i,
  nodeColor: l,
  nodeClassName: u = "",
  nodeBorderRadius: c = 5,
  nodeStrokeWidth: f,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: p,
  bgColor: h,
  maskColor: y,
  maskStrokeColor: g,
  maskStrokeWidth: v,
  position: m = "bottom-right",
  onClick: x,
  onNodeClick: k,
  pannable: E = !1,
  zoomable: N = !1,
  ariaLabel: M,
  inversePan: R,
  zoomStep: S = 10,
  offsetScale: P = 5
}) {
  const A = We(), b = G.useRef(null), { boundingRect: B, viewBB: V, rfId: ee, panZoom: oe, translateExtent: Z, flowWidth: te, flowHeight: J, ariaLabelConfig: C } = Ie(zE, Qe), H = (t == null ? void 0 : t.width) ?? TE, D = (t == null ? void 0 : t.height) ?? LE, j = B.width / H, z = B.height / D, L = Math.max(j, z), O = L * H, _ = L * D, F = P * L, K = B.x - (O - B.width) / 2 - F, X = B.y - (_ - B.height) / 2 - F, ue = O + F * 2, ce = _ + F * 2, fe = `${RE}-${ee}`, se = G.useRef(0), de = G.useRef();
  se.current = L, G.useEffect(() => {
    if (b.current && oe)
      return de.current = K1({
        domNode: b.current,
        panZoom: oe,
        getTransform: () => A.getState().transform,
        getViewScale: () => se.current
      }), () => {
        var ke;
        (ke = de.current) == null || ke.destroy();
      };
  }, [oe]), G.useEffect(() => {
    var ke;
    (ke = de.current) == null || ke.update({
      translateExtent: Z,
      width: te,
      height: J,
      inversePan: R,
      pannable: E,
      zoomStep: S,
      zoomable: N
    });
  }, [E, N, R, S, Z, te, J]);
  const Ne = x ? (ke) => {
    var Fe;
    const [Se, ze] = ((Fe = de.current) == null ? void 0 : Fe.pointer(ke)) || [0, 0];
    x(ke, { x: Se, y: ze });
  } : void 0, Pe = k ? G.useCallback((ke, Se) => {
    const ze = A.getState().nodeLookup.get(Se).internals.userNode;
    k(ke, ze);
  }, []) : void 0, xe = M ?? C["minimap.ariaLabel"];
  return q.jsx(Cl, { position: m, style: {
    ...t,
    "--xy-minimap-background-color-props": typeof h == "string" ? h : void 0,
    "--xy-minimap-mask-background-color-props": typeof y == "string" ? y : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof g == "string" ? g : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof v == "number" ? v * L : void 0,
    "--xy-minimap-node-background-color-props": typeof l == "string" ? l : void 0,
    "--xy-minimap-node-stroke-color-props": typeof i == "string" ? i : void 0,
    "--xy-minimap-node-stroke-width-props": typeof f == "number" ? f : void 0
  }, className: tt(["react-flow__minimap", r]), "data-testid": "rf__minimap", children: q.jsxs("svg", { width: H, height: D, viewBox: `${K} ${X} ${ue} ${ce}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": fe, ref: b, onClick: Ne, children: [xe && q.jsx("title", { id: fe, children: xe }), q.jsx(PE, { onClick: Pe, nodeColor: l, nodeStrokeColor: i, nodeBorderRadius: c, nodeClassName: u, nodeStrokeWidth: f, nodeComponent: p }), q.jsx("path", { className: "react-flow__minimap-mask", d: `M${K - F},${X - F}h${ue + F * 2}v${ce + F * 2}h${-ue - F * 2}z
        M${V.x},${V.y}h${V.width}v${V.height}h${-V.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
Vm.displayName = "MiniMap";
G.memo(Vm);
const AE = (t) => (r) => t ? `${Math.max(1 / r.transform[2], 1)}` : void 0, $E = {
  [wo.Line]: "right",
  [wo.Handle]: "bottom-right"
};
function DE({ nodeId: t, position: r, variant: i = wo.Handle, className: l, style: u = void 0, children: c, color: f, minWidth: p = 10, minHeight: h = 10, maxWidth: y = Number.MAX_VALUE, maxHeight: g = Number.MAX_VALUE, keepAspectRatio: v = !1, resizeDirection: m, autoScale: x = !0, shouldResize: k, onResizeStart: E, onResize: N, onResizeEnd: M }) {
  const R = Sm(), S = typeof t == "string" ? t : R, P = We(), A = G.useRef(null), b = i === wo.Handle, B = Ie(G.useCallback(AE(b && x), [b, x]), Qe), V = G.useRef(null), ee = r ?? $E[i];
  G.useEffect(() => {
    if (!(!A.current || !S))
      return V.current || (V.current = cx({
        domNode: A.current,
        nodeId: S,
        getStoreItems: () => {
          const { nodeLookup: Z, transform: te, snapGrid: J, snapToGrid: C, nodeOrigin: H, domNode: D } = P.getState();
          return {
            nodeLookup: Z,
            transform: te,
            snapGrid: J,
            snapToGrid: C,
            nodeOrigin: H,
            paneDomNode: D
          };
        },
        onChange: (Z, te) => {
          const { triggerNodeChanges: J, nodeLookup: C, parentLookup: H, nodeOrigin: D } = P.getState(), j = [], z = { x: Z.x, y: Z.y }, L = C.get(S);
          if (L && L.expandParent && L.parentId) {
            const O = L.origin ?? D, _ = Z.width ?? L.measured.width ?? 0, F = Z.height ?? L.measured.height ?? 0, K = {
              id: L.id,
              parentId: L.parentId,
              rect: {
                width: _,
                height: F,
                ...Kh({
                  x: Z.x ?? L.position.x,
                  y: Z.y ?? L.position.y
                }, { width: _, height: F }, L.parentId, C, O)
              }
            }, X = pc([K], C, H, D);
            j.push(...X), z.x = Z.x ? Math.max(O[0] * _, Z.x) : void 0, z.y = Z.y ? Math.max(O[1] * F, Z.y) : void 0;
          }
          if (z.x !== void 0 && z.y !== void 0) {
            const O = {
              id: S,
              type: "position",
              position: { ...z }
            };
            j.push(O);
          }
          if (Z.width !== void 0 && Z.height !== void 0) {
            const _ = {
              id: S,
              type: "dimensions",
              resizing: !0,
              setAttributes: m ? m === "horizontal" ? "width" : "height" : !0,
              dimensions: {
                width: Z.width,
                height: Z.height
              }
            };
            j.push(_);
          }
          for (const O of te) {
            const _ = {
              ...O,
              type: "position"
            };
            j.push(_);
          }
          J(j);
        },
        onEnd: ({ width: Z, height: te }) => {
          const J = {
            id: S,
            type: "dimensions",
            resizing: !1,
            dimensions: {
              width: Z,
              height: te
            }
          };
          P.getState().triggerNodeChanges([J]);
        }
      })), V.current.update({
        controlPosition: ee,
        boundaries: {
          minWidth: p,
          minHeight: h,
          maxWidth: y,
          maxHeight: g
        },
        keepAspectRatio: v,
        resizeDirection: m,
        onResizeStart: E,
        onResize: N,
        onResizeEnd: M,
        shouldResize: k
      }), () => {
        var Z;
        (Z = V.current) == null || Z.destroy();
      };
  }, [
    ee,
    p,
    h,
    y,
    g,
    v,
    E,
    N,
    M,
    k
  ]);
  const oe = ee.split("-");
  return q.jsx("div", { className: tt(["react-flow__resize-control", "nodrag", ...oe, i, l]), ref: A, style: {
    ...u,
    scale: B,
    ...f && { [b ? "backgroundColor" : "borderColor"]: f }
  }, children: c });
}
G.memo(DE);
function OE(t) {
  const r = Array.isArray(t == null ? void 0 : t.events) ? t.events : [], i = r.filter(lo), l = r.filter((K) => K.type === "mutation"), u = ol(i, lo), c = Math.max(0, ...r.map((K) => Number(K.timeOffsetMs) || 0)), f = i.filter((K) => {
    var X;
    return ((X = K.data) == null ? void 0 : X.eventType) === "click";
  }), p = r.filter((K) => {
    var X;
    return K.type === "event" && ((X = K.data) == null ? void 0 : X.eventType) === "mousemove";
  }), h = i.filter((K) => lo(K) === "input"), y = i.filter((K) => {
    var X;
    return ((X = K.data) == null ? void 0 : X.eventType) === "scroll";
  }), g = r.filter((K) => {
    var X;
    return K.type === "event" && ((X = K.data) == null ? void 0 : X.eventType) === "submit";
  }), v = g.filter((K) => {
    var X;
    return !String(((X = K.data) == null ? void 0 : X.target) || "").includes("dialog");
  }), m = f.filter((K) => {
    var X;
    return /가입하기|이체 확인|이벤트 참여|예상 금액 보기|검색|신청|확인/.test(String(((X = K.data) == null ? void 0 : X.text) || ""));
  }), x = r.filter((K) => {
    var X;
    return K.type === "event" && ((X = K.data) == null ? void 0 : X.eventType) === "navigation_intent";
  }), k = i.filter((K) => lo(K) === "page"), E = YE({ events: r, interactionEvents: i, clicks: f, submits: g, viewStates: k }), N = KE(y, (K) => {
    var X;
    return Number((X = K.data) == null ? void 0 : X.scrollTop) || 0;
  }), M = new Set(i.map((K) => {
    var X;
    return (X = K.data) == null ? void 0 : X.target;
  }).filter(Boolean)).size, R = ol(f, (K) => {
    var X;
    return ((X = K.data) == null ? void 0 : X.target) || "unknown";
  }), S = Object.values(R).filter((K) => K >= 3).length, P = ol(h, (K) => {
    var X;
    return ((X = K.data) == null ? void 0 : X.target) || "unknown";
  }), A = Object.entries(P).sort((K, X) => X[1] - K[1]).slice(0, 5).map(([K, X]) => ({ target: K, count: X })), b = QE(p), B = GE(f, 1400, 3), V = Tn(N / 1800), ee = Tn(c / 9e4), oe = Tn(f.length / 18), Z = Tn(M / 12), te = Tn(l.length / 28), J = Tn(h.length / 8), C = v.length > 0 || m.length > 0 ? 1 : 0, H = Tn(Math.max(x.length, k.length - 1) / 3), D = Tn(B * 0.45 + S * 0.25), j = (c < 12e3 ? 1 : 0) * 0.48 + (i.length < 8 ? 1 : 0) * 0.34 + (N < 250 ? 1 : 0) * 0.18, z = {
    engagementScore: Ze(ee * 0.28 + oe * 0.24 + V * 0.22 + Z * 0.18 + te * 0.08),
    explorationScore: Ze(V * 0.34 + Z * 0.3 + oe * 0.2 + H * 0.16),
    goalIntentScore: Ze(J * 0.34 + C * 0.28 + H * 0.14 + oe * 0.14 + te * 0.1),
    purchaseIntentScore: Ze(J * 0.34 + C * 0.28 + H * 0.14 + oe * 0.14 + te * 0.1),
    frictionScore: Ze(D * 0.44 + (h.length >= 8 && C === 0 ? 1 : 0) * 0.24 + (c > 6e4 && C === 0 ? 1 : 0) * 0.16 + (S > 0 ? 0.16 : 0)),
    formIntentScore: Ze(J * 0.72 + C * 0.28),
    conversionScore: Ze(C * 0.76 + J * 0.24),
    bounceRiskScore: Ze(j * (C ? 0.25 : 1))
  }, L = bE(z, {
    submits: v.length + m.length,
    inputs: h.length,
    rapidClickBursts: B,
    journeyContext: E
  }), O = {
    shortBounce: c < 12e3 && i.length < 8,
    heavyExploration: N > 500 && (k.length >= 3 || p.length > 30),
    formIntent: h.length >= 4,
    completion: C > 0,
    hesitation: h.length >= 8 && C === 0,
    frustration: B > 0
  }, _ = FE(O), F = {
    totalEvents: r.length,
    interactionEvents: i.length,
    mutationEvents: l.length,
    durationMs: c,
    durationSec: th(c / 1e3),
    byEventType: u,
    uniqueTargets: M,
    maxScrollTop: N,
    totalMouseDistance: th(b),
    rapidClickBursts: B,
    repeatedClickTargets: S,
    navigationIntents: x.length,
    journeyContext: E,
    topInputTargets: A,
    submits: g.length,
    meaningfulSubmits: v.length,
    actionClicks: m.length,
    labels: _,
    behaviorSignals: O,
    metrics: z,
    customerType: L
  };
  return {
    summary: F,
    prompt: jE(F)
  };
}
function FE(t) {
  const r = [];
  return t.shortBounce && r.push("short_bounce"), t.heavyExploration && r.push("exploration"), t.formIntent && t.completion ? r.push("goal_completed") : t.formIntent && !t.completion && r.push("goal_attempted_not_completed"), t.hesitation && r.push("hesitation"), t.frustration && r.push("frustration_signal"), r.length || r.push("neutral"), r;
}
function jE(t) {
  return [
    "You are a UX behavior analyst.",
    "Define a precise Korean customer type from this session. Do not choose only from predefined categories.",
    "Avoid abstract labels such as '목적 행동 완료형 고객' or 'goal-directed user'. Name the actual goal shown in the session, such as 이체 완료 고객, 금융상품 가입 검토 고객, 환전 준비 고객, 혜택 이벤트 확인 고객, 카드 사용내역 확인 고객, or 고객센터 문제 해결 고객.",
    "Use marketer-friendly Korean wording. Avoid developer terms unless they are in evidence fields.",
    "Interpret goal intent according to the financial app screen context. For example, transfer form completion is transaction execution intent, not purchase intent.",
    "Use the quantitative metrics, journeyContext, and customerType candidates as strong evidence, but override them if the raw event summary suggests a better interpretation.",
    "Output valid JSON only (no markdown fences).",
    "Schema:",
    '{"customer_type_name":"구체적인 한국어 고객 유형명","customer_type_description":"마케터가 이해할 수 있는 한국어 설명","secondary_traits":["한국어 보조 특성"],"confidence":0-1,"why_this_type":["한국어 판단 이유"],"evidence":["한국어 근거"]}',
    "Session summary:",
    JSON.stringify(t, null, 2)
  ].join(`
`);
}
function bE(t, r) {
  const i = t.goalIntentScore ?? t.purchaseIntentScore, u = [
    VE(t, r, i),
    UE(t, r, i),
    {
      type: "comparison_explorer",
      labelKo: "서비스 비교 탐색 고객",
      score: Ze(t.explorationScore * 0.48 + t.engagementScore * 0.28 + (1 - t.conversionScore) * 0.14 + i * 0.1)
    },
    {
      type: "hesitant_form_user",
      labelKo: "입력 후 망설이는 고객",
      score: Ze(t.formIntentScore * 0.42 + (1 - t.conversionScore) * 0.26 + t.frictionScore * 0.2 + t.engagementScore * 0.12)
    },
    {
      type: "frustrated_user",
      labelKo: "마찰을 겪는 고객",
      score: Ze(t.frictionScore * 0.58 + t.engagementScore * 0.18 + (r.rapidClickBursts > 0 ? 1 : 0) * 0.24)
    },
    {
      type: "low_engagement_bouncer",
      labelKo: "저관여 이탈 위험 고객",
      score: Ze(t.bounceRiskScore * 0.62 + (1 - t.engagementScore) * 0.28 + (1 - i) * 0.1)
    }
  ].filter(Boolean).sort((p, h) => h.score - p.score), c = HE(u), f = c[0] || { type: "neutral", labelKo: "중립 고객", score: 0 };
  return {
    primaryType: f.type,
    primaryLabelKo: f.labelKo,
    confidence: Ze(f.score),
    candidates: c.slice(0, 5),
    reasonCodes: BE(t, r)
  };
}
function HE(t) {
  const r = /* @__PURE__ */ new Set();
  return t.filter((i) => {
    const l = i.labelKo || i.type;
    return r.has(l) ? !1 : (r.add(l), !0);
  });
}
function BE(t, r) {
  var u, c, f, p, h, y, g;
  const i = [];
  return (t.goalIntentScore ?? t.purchaseIntentScore) >= 0.65 && i.push("goal_intent_high"), t.explorationScore >= 0.65 && i.push("exploration_high"), t.frictionScore >= 0.55 && i.push("friction_detected"), t.bounceRiskScore >= 0.6 && i.push("bounce_risk_high"), r.submits > 0 ? i.push("goal_completed") : r.inputs > 0 && i.push("form_started_without_submit"), (u = r.journeyContext) != null && u.isTransferFlow && i.push("transfer_flow"), (c = r.journeyContext) != null && c.isProductFlow && i.push("product_flow"), (f = r.journeyContext) != null && f.isExchangeFlow && i.push("exchange_flow"), (p = r.journeyContext) != null && p.isSupportFlow && i.push("support_flow"), (h = r.journeyContext) != null && h.isBenefitFlow && i.push("benefit_flow"), (y = r.journeyContext) != null && y.isCardFlow && i.push("card_flow"), (g = r.journeyContext) != null && g.isAssetFlow && i.push("asset_flow"), i.length ? i : ["neutral_behavior"];
}
function VE(t, r, i) {
  const l = r.journeyContext || {}, u = r.submits > 0 ? 1 : 0;
  return l.isTransferFlow ? {
    type: u ? "transaction_executor" : "transaction_intent_user",
    labelKo: u ? "이체 완료 고객" : "이체 준비 고객",
    score: Ze(i * 0.34 + t.conversionScore * 0.28 + t.formIntentScore * 0.22 + t.engagementScore * 0.08 + u * 0.08)
  } : l.isExchangeFlow ? {
    type: u ? "exchange_execution_user" : "exchange_planning_user",
    labelKo: u ? "환전 신청 완료 고객" : "환전 준비 고객",
    score: Ze(i * 0.36 + t.formIntentScore * 0.24 + t.conversionScore * 0.22 + t.engagementScore * 0.1 + u * 0.08)
  } : l.isSupportFlow ? {
    type: "support_seeking_user",
    labelKo: "고객센터 문제 해결 고객",
    score: Ze(t.explorationScore * 0.28 + i * 0.24 + t.formIntentScore * 0.22 + t.engagementScore * 0.16 + u * 0.1)
  } : l.isProductFlow ? {
    type: u ? "product_application_intent_user" : "product_consideration_user",
    labelKo: u ? "상품 가입 버튼 클릭 고객" : "상품 비교 검토 고객",
    score: Ze(i * 0.38 + t.explorationScore * 0.22 + t.engagementScore * 0.18 + t.conversionScore * 0.14 + u * 0.08)
  } : l.isBenefitFlow ? {
    type: u ? "benefit_participation_user" : "benefit_event_checking_user",
    labelKo: u ? "이벤트 참여 고객" : "혜택 이벤트 확인 고객",
    score: Ze(i * 0.34 + t.explorationScore * 0.26 + t.engagementScore * 0.18 + t.conversionScore * 0.14 + u * 0.08)
  } : l.isCardFlow ? {
    type: "card_usage_checking_user",
    labelKo: "카드 사용내역 확인 고객",
    score: Ze(t.explorationScore * 0.3 + i * 0.26 + t.engagementScore * 0.24 + t.conversionScore * 0.12 + u * 0.08)
  } : l.isAssetFlow ? {
    type: "spending_insight_checking_user",
    labelKo: "자산·소비 점검 고객",
    score: Ze(t.explorationScore * 0.34 + t.engagementScore * 0.28 + i * 0.2 + t.conversionScore * 0.1 + u * 0.08)
  } : null;
}
function UE(t, r, i) {
  const l = r.submits > 0;
  return {
    type: "goal_directed_completer",
    labelKo: WE(r, l),
    score: Ze(i * 0.42 + t.conversionScore * 0.28 + t.engagementScore * 0.18 + (l ? 1 : 0) * 0.12)
  };
}
function WE(t, r) {
  const i = t.journeyContext || {};
  return i.isTransferFlow ? r ? "이체 완료 고객" : "이체 진행 의도 고객" : i.isExchangeFlow ? r ? "환전 신청 완료 고객" : "환전 준비 고객" : i.isSupportFlow ? r ? "고객 문의 접수 고객" : "고객센터 문제 해결 고객" : i.isProductFlow ? r ? "상품 가입 버튼 클릭 고객" : "금융상품 비교 검토 고객" : i.isBenefitFlow ? r ? "이벤트 참여 고객" : "혜택 이벤트 확인 고객" : i.isCardFlow ? "카드 사용내역 확인 고객" : i.isAssetFlow ? "자산·소비 점검 고객" : r ? "서비스 실행 고객" : "서비스 이용 의도 고객";
}
function YE({ events: t, interactionEvents: r, clicks: i, submits: l, viewStates: u }) {
  const c = u.map((v) => {
    var m;
    return String(((m = v.data) == null ? void 0 : m.screenName) || "").trim();
  }).filter(Boolean), f = c[c.length - 1] || XE({ events: t, interactionEvents: r, clicks: i, submits: l }), p = ol(c, (v) => v), h = i.map((v) => {
    var m;
    return String(((m = v.data) == null ? void 0 : m.text) || "").trim();
  }).filter(Boolean).slice(-12), y = l.map((v) => {
    var m;
    return ((m = v.data) == null ? void 0 : m.target) || "";
  }).filter(Boolean), g = [f, ...c, ...h, ...y].join(" ").toLowerCase();
  return {
    screens: c,
    lastScreen: f,
    screenCounts: p,
    clickTexts: h,
    submitTargets: y,
    isTransferFlow: /transfer|이체|송금/.test(g),
    isProductFlow: /products|product-list|상품|예금|적금|대출|펀드|isa|irp|청약/.test(g),
    isExchangeFlow: /exchange|환전|usd|jpy|eur/.test(g),
    isSupportFlow: /support|고객센터|상담|faq|문의/.test(g),
    isBenefitFlow: /benefits|event-detail|혜택|이벤트|포인트/.test(g),
    isCardFlow: /cards|카드|결제|실적/.test(g),
    isAssetFlow: /assets|자산|소비|지출/.test(g)
  };
}
function XE({ events: t, interactionEvents: r, clicks: i, submits: l }) {
  var c, f;
  const u = [
    ...r.map((p) => {
      var h;
      return ((h = p.data) == null ? void 0 : h.target) || "";
    }),
    ...i.map((p) => {
      var h;
      return ((h = p.data) == null ? void 0 : h.text) || "";
    }),
    ...l.map((p) => {
      var h;
      return ((h = p.data) == null ? void 0 : h.target) || "";
    }),
    ((f = (c = t == null ? void 0 : t[0]) == null ? void 0 : c.data) == null ? void 0 : f.url) || ""
  ].join(" ").toLowerCase();
  return /transfer|이체|송금/.test(u) ? "transfer" : /exchange|환전/.test(u) ? "exchange" : /support|고객센터|상담|faq|문의/.test(u) ? "support" : /benefits|event-detail|혜택|이벤트|포인트/.test(u) ? "benefits" : /cards|카드|결제|실적/.test(u) ? "cards" : /assets|자산|소비|지출/.test(u) ? "assets" : /product|상품|예금|적금|대출|펀드|isa|irp|청약/.test(u) ? "products" : "";
}
function ol(t, r) {
  const i = {};
  return t.forEach((l) => {
    const u = r(l);
    i[u] = (i[u] || 0) + 1;
  }), i;
}
function KE(t, r) {
  let i = 0;
  return t.forEach((l) => {
    const u = r(l);
    u > i && (i = u);
  }), i;
}
function QE(t) {
  if (t.length < 2)
    return 0;
  let r = 0;
  for (let i = 1; i < t.length; i += 1) {
    const l = t[i - 1].data || {}, u = t[i].data || {}, c = (Number(u.x) || 0) - (Number(l.x) || 0), f = (Number(u.y) || 0) - (Number(l.y) || 0);
    r += Math.hypot(c, f);
  }
  return r;
}
function GE(t, r, i) {
  if (t.length < i)
    return 0;
  let l = 0, u = 0;
  for (let c = 0; c < t.length; c += 1) {
    const f = Number(t[c].timeOffsetMs) || 0;
    for (; u < c && f - (Number(t[u].timeOffsetMs) || 0) > r; )
      u += 1;
    c - u + 1 >= i && (l += 1, u = c);
  }
  return l;
}
function th(t) {
  return Number(Number(t).toFixed(2));
}
function Ze(t) {
  return Number(Tn(t).toFixed(2));
}
function Tn(t) {
  const r = Number(t);
  return Number.isFinite(r) ? Math.max(0, Math.min(1, r)) : 0;
}
const qa = ["기준 설정", "로그 분석", "LLM 분석"], Um = { waiting: "대기", running: "실행 중", completed: "완료", failed: "실패" };
function qE({ data: t }) {
  return /* @__PURE__ */ W.createElement("div", { className: `analysis-node ${t.status}` }, /* @__PURE__ */ W.createElement(xo, { type: "target", position: we.Left }), /* @__PURE__ */ W.createElement("div", { className: "an-node-top" }, /* @__PURE__ */ W.createElement("span", null, "STEP 0", t.order), /* @__PURE__ */ W.createElement("b", null, Um[t.status])), /* @__PURE__ */ W.createElement("strong", null, t.label), /* @__PURE__ */ W.createElement("p", null, t.subtitle), /* @__PURE__ */ W.createElement("div", { className: "an-node-bottom" }, t.elapsed ? `${(t.elapsed / 1e3).toFixed(1)}초` : "—", /* @__PURE__ */ W.createElement("span", null, t.status === "completed" ? "✓" : t.status === "running" ? "●" : "○")), /* @__PURE__ */ W.createElement(xo, { type: "source", position: we.Right }));
}
function ZE(t) {
  const [r] = ac(t);
  return /* @__PURE__ */ W.createElement(W.Fragment, null, /* @__PURE__ */ W.createElement(Li, { path: r, markerEnd: t.markerEnd, style: { stroke: t.data.done ? "#28c6a4" : t.data.active ? "#60a5fa" : "#475569", strokeWidth: 2 } }), t.data.active && /* @__PURE__ */ W.createElement(W.Fragment, null, /* @__PURE__ */ W.createElement("path", { d: r, fill: "none", stroke: "#60a5fa", strokeWidth: "3", strokeDasharray: "6 10", className: "analysis-edge" }), /* @__PURE__ */ W.createElement("circle", { r: "4", fill: "#93c5fd" }, /* @__PURE__ */ W.createElement("animateMotion", { dur: "1.4s", repeatCount: "indefinite", path: r }))));
}
const JE = { execution: qE }, e_ = { animated: ZE }, nh = () => qa.map(() => ({ status: "waiting", elapsed: 0 })), _r = () => window.ReplayDetailBridge, rh = window.SessionReplaySDK.getConfig(), Zs = (t) => window.SessionReplaySDK.previewCollection({ eventType: "page", data: { href: t.pagePath, screenName: t.screenName, title: t.screenLabel, activeSelector: t.screenName ? `.screen[data-view=${JSON.stringify(t.screenName)}]` : "document", scrollTop: "<화면 진입 시 스크롤 위치>" } }), pi = (t) => {
  try {
    const r = new URL(t, location.href);
    return r.pathname + r.search + r.hash;
  } catch {
    return "";
  }
}, oh = (t) => `${Math.floor(t / 6e4)}:${String(Math.floor(t / 1e3) % 60).padStart(2, "0")}`;
function t_(t) {
  var i;
  if (t.id) return `#${CSS.escape(t.id)}`;
  for (const l of ["data-testid", "data-test", "data-qa", "data-cy", "name", "aria-label"]) {
    const u = t.getAttribute(l);
    if (!u) continue;
    const c = `${t.tagName.toLowerCase()}[${l}=${JSON.stringify(u)}]`;
    if (t.ownerDocument.querySelectorAll(c).length === 1) return c;
  }
  const r = [];
  for (let l = t; l && l !== t.ownerDocument.body; l = l.parentElement) {
    const u = [...((i = l.parentElement) == null ? void 0 : i.children) || []].filter((c) => c.tagName === l.tagName);
    r.unshift(`${l.tagName.toLowerCase()}:nth-of-type(${u.indexOf(l) + 1})`);
  }
  return r.join(" > ");
}
const Ue = (t) => JSON.stringify([t.pagePath, t.screenName || ""]);
function n_(t) {
  var l, u, c;
  if (!t) return [];
  const r = [];
  let i = pi(((l = t.page) == null ? void 0 : l.href) || location.href);
  for (const f of t.events) {
    const p = f.data || {};
    let h;
    if (f.type === "snapshot") {
      i = pi(p.url || i);
      const y = new DOMParser().parseFromString(p.html || "", "text/html");
      h = { pagePath: i, screenName: ((u = y.querySelector(".screen.active[data-view]")) == null ? void 0 : u.dataset.view) || "", screenLabel: ((c = y.querySelector("#screen-title")) == null ? void 0 : c.textContent) || y.title || i, time: f.timeOffsetMs || 0 };
    } else lo(f) === "page" && (p.href && (i = pi(p.href)), h = { pagePath: i, screenName: p.screenName || "", screenLabel: p.title || p.screenName || i, time: f.timeOffsetMs });
    h && !r.some((y) => Ue(y) === Ue(h)) && r.push(h);
  }
  return r;
}
function ih(t) {
  var u, c, f, p, h, y;
  const r = (u = t.frame) == null ? void 0 : u.contentDocument;
  if (!(r != null && r.body) || !t.payload) return null;
  let i = ((f = (c = t.payload.events.find((g) => g.type === "snapshot")) == null ? void 0 : c.data) == null ? void 0 : f.url) || ((p = t.payload.page) == null ? void 0 : p.href);
  const l = Number(document.getElementById("replay-position").value);
  for (const g of t.payload.events)
    g.timeOffsetMs <= l && lo(g) === "page" && (i = g.data.href || i);
  return { pagePath: pi(i), screenName: ((h = r.querySelector(".screen.active[data-view]")) == null ? void 0 : h.dataset.view) || "", screenLabel: ((y = r.querySelector("#screen-title")) == null ? void 0 : y.textContent) || r.title || pi(i) };
}
function r_() {
  var St;
  const [t, r] = G.useState(() => {
    var ne;
    return ((ne = _r()) == null ? void 0 : ne.getContext()) || {};
  }), [i, l] = G.useState(!1), [u, c] = G.useState("all"), [f, p] = G.useState([]), [h, y] = G.useState(""), [g, v] = G.useState(null), [m, x] = G.useState(!1), [k, E] = G.useState("현재 선택한 세션 전체의 행동을 분석합니다."), [N, M] = G.useState(""), [R, S] = G.useState(nh), [P, A] = G.useState([]), [b, B] = G.useState(null), [V, ee] = G.useState(!1), [oe, Z] = G.useState(!1), [te, J] = G.useState(!1), C = G.useRef(null), H = G.useRef(0), D = G.useRef(!1), j = G.useMemo(() => n_(t.payload), [t.payload]), z = G.useMemo(() => t.payload ? OE(t.payload).summary : null, [t.payload]), L = f.reduce((ne, pe) => ne + pe.buttons.length, 0), O = !!(t.payload && (!i || f.length)), _ = i ? `${f.length}개 화면 · ${L}개 버튼` : "현재 선택한 세션 전체 행동", F = i && u === "all" ? "전체 세션" : "현재 선택한 세션", K = (ne) => A((pe) => [...pe, { at: (/* @__PURE__ */ new Date()).toLocaleTimeString("ko-KR", { hour12: !1 }), text: ne }]), X = (ne, pe) => S((Me) => Me.map((Te, $e) => $e === ne ? { ...Te, ...pe } : Te)), ue = () => {
    B(null), S(nh()), A([]);
  };
  G.useEffect(() => {
    const ne = (pe) => {
      H.current += 1, r({ ..._r().getContext(), ...pe.detail }), p([]), y(""), v(null), x(!1), ue(), E("분석 대상 세션을 불러왔습니다.");
    };
    return window.addEventListener("replay:session", ne), () => window.removeEventListener("replay:session", ne);
  }, []), G.useEffect(() => {
    var ne, pe, Me, Te;
    window.SessionReplaySDK.configure({ ...rh, ...(pe = (ne = t.payload) == null ? void 0 : ne.recordingConfig) == null ? void 0 : pe.privacy, enabledEvents: ((Te = (Me = t.payload) == null ? void 0 : Me.recordingConfig) == null ? void 0 : Te.enabledEvents) || rh.enabledEvents });
  }, [t.payload]);
  const [ce, fe] = G.useState(!1);
  G.useEffect(() => {
    const ne = () => fe(!document.getElementById("criteria-panel").hidden), pe = document.getElementById("criteria-panel"), Me = new MutationObserver(ne);
    return Me.observe(pe, { attributes: !0, attributeFilter: ["hidden"] }), ne(), () => Me.disconnect();
  }, []), G.useEffect(() => {
    const ne = t.frame;
    if (!ne || !ce) return;
    let pe = () => {
    };
    const Me = () => {
      pe();
      const Te = ne.contentDocument;
      if (!(Te != null && Te.body)) return;
      let $e;
      const Oe = Te.createElement("style");
      Oe.textContent = '[data-analysis-hover]{outline:3px solid #4f7cff!important;outline-offset:3px;cursor:crosshair!important}[data-analysis-selected]{outline:3px solid #14b8a6!important;outline-offset:3px;position:relative!important}[data-analysis-selected]::after{content:attr(data-analysis-index) / "";position:absolute;right:-7px;top:-9px;min-width:18px;height:18px;line-height:18px;text-align:center;border-radius:6px;background:#0c9d8c;color:white;font:700 10px/18px sans-serif;z-index:999;pointer-events:none}[data-analysis-screen]{outline:2px dashed #8eb2ff!important;outline-offset:-2px}', Te.head.append(Oe);
      const st = () => {
        var It;
        Te.querySelectorAll("[data-analysis-selected],[data-analysis-screen]").forEach((rt) => {
          rt.removeAttribute("data-analysis-selected"), rt.removeAttribute("data-analysis-index"), rt.removeAttribute("data-analysis-screen");
        });
        const be = ih({ ...t, frame: ne });
        if (!be) return;
        const Je = Ue(be);
        y(Je);
        let un = 0;
        for (const rt of f) {
          i && Ue(rt) === Je && rt.screenName && ((It = Te.querySelector(".screen.active[data-view]")) == null || It.setAttribute("data-analysis-screen", ""));
          for (const Qt of rt.buttons)
            if (un++, !(!i || Ue(rt) !== Je))
              try {
                const ft = Te.querySelector(Qt.selectors[0]);
                ft == null || ft.setAttribute("data-analysis-selected", ""), ft == null || ft.setAttribute("data-analysis-index", String(un));
              } catch {
              }
        }
      }, Lt = (be) => {
        $e == null || $e.removeAttribute("data-analysis-hover"), $e = m ? be.target.closest(jd) : null, $e == null || $e.setAttribute("data-analysis-hover", "");
      }, nt = (be) => {
        var An, Gt;
        if (!i || !be.isTrusted || document.getElementById("criteria-panel").hidden || (be.preventDefault(), be.stopImmediatePropagation(), !m || D.current)) return;
        const Je = be.target.closest(jd);
        if (!Je) {
          E("버튼을 선택하세요.");
          return;
        }
        const un = ih(t), It = un && f.find((lt) => Ue(lt) === Ue(un));
        if (!It) {
          E("먼저 화면 조건 목록에서 현재 화면을 선택하세요.");
          return;
        }
        const rt = window.SessionReplaySDK.previewCollection({ eventType: "click", target: Je });
        if (v(rt), ue(), !rt.collectible) {
          E(rt.reason);
          return;
        }
        const Qt = rt.log.data.target, ft = It.buttons.some((lt) => lt.selectors.includes(Qt));
        if (ft && v(Zs(It)), !ft && It.buttons.length >= 50) {
          E("화면당 버튼은 최대 50개까지 선택할 수 있습니다.");
          return;
        }
        const Rn = /* @__PURE__ */ new Set([Qt, t_(Je)]);
        for (const lt of ((An = t.payload) == null ? void 0 : An.events) || [])
          if (((Gt = lt.data) == null ? void 0 : Gt.eventType) === "click")
            try {
              const zt = Te.querySelector(lt.data.target);
              zt && Je.contains(zt) && Rn.add(lt.data.target);
            } catch {
            }
        const ir = { label: (rt.log.data.text || Je.getAttribute("aria-label") || "선택한 버튼").trim().replace(/\s+/g, " ").slice(0, 100), selectors: [...Rn].slice(0, 100), preview: rt };
        p((lt) => lt.map((zt) => Ue(zt) !== Ue(It) ? zt : { ...zt, buttons: ft ? zt.buttons.filter((Ir) => !Ir.selectors.includes(Qt)) : [...zt.buttons, ir] })), E(ft ? "버튼 선택을 해제했습니다." : "버튼을 추가했습니다. 다른 버튼도 클릭해 선택한 뒤 선택 완료를 누르세요.");
      };
      st(), Te.addEventListener("pointermove", Lt, !0), Te.addEventListener("click", nt, !0), window.addEventListener("replay:position", st), pe = () => {
        Te.removeEventListener("pointermove", Lt, !0), Te.removeEventListener("click", nt, !0), window.removeEventListener("replay:position", st), Oe.remove(), Te.querySelectorAll("[data-analysis-hover],[data-analysis-selected],[data-analysis-screen]").forEach((be) => {
          be.removeAttribute("data-analysis-hover"), be.removeAttribute("data-analysis-selected"), be.removeAttribute("data-analysis-index"), be.removeAttribute("data-analysis-screen");
        });
      };
    };
    return Me(), ne.addEventListener("load", Me), () => {
      pe(), ne.removeEventListener("load", Me);
    };
  }, [t, i, m, f, ce]);
  async function se(ne) {
    _r().pause(), Z(!0), x(!1);
    try {
      await _r().seek(ne.time), y(Ue(ne)), v(Zs(ne));
    } catch (pe) {
      E(pe.message);
    } finally {
      Z(!1);
    }
  }
  function de(ne) {
    ue(), x(!1);
    const pe = f.some((Me) => Ue(Me) === Ue(ne));
    if (!pe && f.length >= 30) {
      E("화면은 최대 30개까지 선택할 수 있습니다.");
      return;
    }
    p((Me) => pe ? Me.filter((Te) => Ue(Te) !== Ue(ne)) : [...Me, { ...ne, buttons: [] }]), v(pe ? null : Zs(ne)), E(pe ? "화면과 해당 화면의 버튼 조건을 해제했습니다." : "화면을 추가했습니다. 버튼을 선택하지 않으면 화면 방문 조건으로 분석합니다."), pe || se(ne);
  }
  function Ne(ne, pe) {
    p((Me) => Me.map((Te) => Ue(Te) !== Ue(ne) ? Te : { ...Te, buttons: Te.buttons.filter(($e) => $e.selectors[0] !== pe.selectors[0]) })), v(Zs(ne)), ue();
  }
  function Pe(ne) {
    var pe;
    l(ne), x(!1), ue(), ne ? (pe = _r()) == null || pe.pause() : window.dispatchEvent(new CustomEvent("replay:single-mode")), E(ne ? "화면 조건 목록에서 여러 화면과 버튼을 선택하세요." : "현재 선택한 세션 전체의 행동을 분석합니다.");
  }
  function xe() {
    return i ? { mode: "detail", scope: u, sessionId: t.sessionId, match: "any", conditions: f.map((ne) => ({ pagePath: ne.pagePath, screenName: ne.screenName, screenLabel: ne.screenLabel, buttons: ne.buttons.map(({ label: pe, selectors: Me }) => ({ label: pe, selectors: Me })) })) } : { mode: "session", scope: "current", sessionId: t.sessionId };
  }
  function ke() {
    C.current.showModal(), J(!0);
  }
  async function Se(ne) {
    const pe = await fetch("/api/replay/analyze-cohort", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(xe()) });
    if (!pe.ok) {
      const st = await pe.json();
      throw new Error(st.error || "로그 조회 실패");
    }
    const Me = pe.body.getReader(), Te = new TextDecoder();
    let $e = "", Oe;
    for (; ; ) {
      const { value: st, done: Lt } = await Me.read();
      $e += Te.decode(st, { stream: !Lt });
      let nt;
      for (; (nt = $e.indexOf(`
`)) !== -1; ) {
        const be = $e.slice(0, nt);
        if ($e = $e.slice(nt + 1), !be.trim()) continue;
        const Je = JSON.parse(be);
        if (Je.type === "error") throw new Error(Je.error);
        Je.type === "progress" && ne(Je), Je.type === "result" && (Oe = Je);
      }
      if (Lt) break;
    }
    if (!Oe) throw new Error("분석 결과를 받지 못했습니다.");
    return Oe;
  }
  async function ze(ne) {
    if (!O || D.current) return;
    D.current = !0, ee(!0), x(!1), _r().pause();
    const pe = ++H.current, Me = performance.now();
    let Te = 1, $e = Me;
    B(null), A([]), S([{ status: "completed", elapsed: 0 }, { status: "running", elapsed: 0 }, { status: "waiting", elapsed: 0 }]), K(`기준 설정 완료 · ${F} · ${_}`);
    try {
      const Oe = await Se((nt) => {
        pe === H.current && X(1, { subtitle: `${nt.scanned} / ${nt.total}개 세션 확인`, elapsed: performance.now() - Me });
      });
      if (pe !== H.current) return;
      if (B(Oe), X(1, { status: "completed", elapsed: performance.now() - Me }), K(`로그 분석 완료 · ${Oe.summary.scannedSessions}개 중 ${Oe.summary.matchedSessions}개 세션 일치 · ${Oe.summary.matchedEvents}건`), !Oe.summary.matchedSessions) {
        E("조건에 맞는 세션이 없습니다. 화면 또는 버튼 조건을 변경해보세요."), K("일치 세션이 없어 LLM 분석을 실행하지 않았습니다.");
        return;
      }
      if (!ne) {
        K("로그 확인 완료 · LLM 분석은 아직 실행하지 않았습니다.");
        return;
      }
      Te = 2, $e = performance.now(), X(2, { status: "running" }), K("선택한 분석 대상의 행동 요약으로 LLM 분석 시작");
      const st = await fetch("/api/llm-analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ summary: Oe.summary, analysisInstructions: `선택한 세션의 행동을 분석하세요. 조건이 여러 개면 화면별 버튼 조건 중 하나라도 일치한 세션입니다. 지표는 세션별 평균이며 세션 수를 고유 고객 수로 해석하지 마세요. 행동은 대상 세션 전체의 행동입니다. ${N}` }) }), Lt = await st.json();
      if (!st.ok) throw new Error(Lt.error || "LLM 분석 실패");
      if (pe !== H.current) return;
      X(2, { status: "completed", elapsed: performance.now() - $e }), K("LLM 분석 완료 · 분석 결과 탭에 반영했습니다."), E("분석이 완료되었습니다. 분석 결과 탭를 확인하세요."), window.dispatchEvent(new CustomEvent("replay:cohort-result", { detail: { result: Oe, llm: Lt } }));
    } catch (Oe) {
      if (pe !== H.current) return;
      X(Te, { status: "failed", elapsed: performance.now() - $e }), K(Oe.message), E(`분석 실패: ${Oe.message}`);
    } finally {
      D.current = !1, ee(!1);
    }
  }
  const Fe = [O ? _ : "화면과 버튼 선택", b ? `${b.summary.scannedSessions}개 중 ${b.summary.matchedSessions}개 세션 일치` : i ? "조건에 맞는 행동 추출" : "선택한 세션의 행동 요약", R[2].status === "completed" ? "분석 결과 확인" : "고객 행동 유형 해석"], vt = qa.map((ne, pe) => ({ id: String(pe), type: "execution", position: { x: pe * 290, y: 30 }, data: { order: pe + 1, label: ne, subtitle: Fe[pe], ...R[pe] } })), Kt = [0, 1].map((ne) => ({ id: `e${ne}`, source: String(ne), target: String(ne + 1), type: "animated", data: { active: R[ne].status === "completed" && R[ne + 1].status === "running", done: R[ne + 1].status === "completed" }, markerEnd: { type: xi.ArrowClosed, color: "#64748b" } }));
  let bt = 0;
  const Tt = /* @__PURE__ */ W.createElement("details", { className: "detail-prompt" }, /* @__PURE__ */ W.createElement("summary", null, "LLM 분석 기준 추가"), /* @__PURE__ */ W.createElement("textarea", { value: N, disabled: V, onChange: (ne) => M(ne.target.value), maxLength: 1e3, rows: "3", placeholder: "예: 가입 의도와 이탈 징후를 중심으로 분석해줘" }));
  return /* @__PURE__ */ W.createElement("div", { className: "detail-analysis" }, Xd.createPortal(/* @__PURE__ */ W.createElement(W.Fragment, null, /* @__PURE__ */ W.createElement("div", { className: "workflow-heading" }, /* @__PURE__ */ W.createElement("div", null, /* @__PURE__ */ W.createElement("h2", null, "분석 진행 상황")), /* @__PURE__ */ W.createElement("div", { className: "workflow-tools" }, /* @__PURE__ */ W.createElement("span", { className: `workflow-run-state ${V ? "running" : ""}` }, V ? "분석 진행 중" : R[2].status === "completed" ? "분석 완료" : R.some((ne) => ne.status === "failed") ? "작업 실패" : "분석 준비"), /* @__PURE__ */ W.createElement("button", { type: "button", className: "detail-secondary", onClick: ke }, "상세보기 ↗"))), /* @__PURE__ */ W.createElement("ol", { className: "workflow-sequence", "aria-label": "분석 진행 순서" }, qa.map((ne, pe) => {
    const Me = pe === 0 && O && R[0].status === "waiting" ? "configured" : R[pe].status;
    return /* @__PURE__ */ W.createElement("li", { key: ne, className: Me, "aria-current": R[pe].status === "running" ? "step" : void 0 }, /* @__PURE__ */ W.createElement("span", { className: "sequence-number" }, R[pe].status === "completed" ? "✓" : `0${pe + 1}`), /* @__PURE__ */ W.createElement("div", null, /* @__PURE__ */ W.createElement("strong", null, ne), /* @__PURE__ */ W.createElement("p", null, Fe[pe])), /* @__PURE__ */ W.createElement("span", { className: "sequence-status" }, Me === "configured" ? "설정됨" : Um[Me]), pe < 2 && /* @__PURE__ */ W.createElement("span", { className: "sequence-arrow", "aria-hidden": "true" }, "→"));
  }))), document.getElementById("workflow-overview-root")), /* @__PURE__ */ W.createElement("div", { className: "detail-toolbar" }, /* @__PURE__ */ W.createElement("div", null, /* @__PURE__ */ W.createElement("strong", null, i ? "분석 조건 설정" : "선택한 세션 행동 분석")), /* @__PURE__ */ W.createElement("label", { className: "detail-switch" }, /* @__PURE__ */ W.createElement("input", { type: "checkbox", role: "switch", checked: i, disabled: V, onChange: (ne) => Pe(ne.target.checked) }), /* @__PURE__ */ W.createElement("span", null), "상세 분석 ", /* @__PURE__ */ W.createElement("b", null, i ? "ON" : "OFF"))), !i && /* @__PURE__ */ W.createElement("section", { className: "single-session-analysis", "aria-label": "선택한 세션 행동 요약" }, z ? /* @__PURE__ */ W.createElement(W.Fragment, null, /* @__PURE__ */ W.createElement("div", { className: "single-session-name" }, /* @__PURE__ */ W.createElement("small", null, "현재 분석 대상 · 1개 세션"), /* @__PURE__ */ W.createElement("strong", null, ((St = t.payload.session) == null ? void 0 : St.name) || "현재 선택한 세션")), /* @__PURE__ */ W.createElement("div", { className: "single-stats" }, [["체류 시간", `${z.durationSec}초`], ["버튼 클릭", `${z.byEventType.click || 0}회`], ["입력", `${z.byEventType.input || 0}회`], ["페이지 방문", `${z.byEventType.page || 0}회`]].map(([ne, pe]) => /* @__PURE__ */ W.createElement("div", { key: ne }, /* @__PURE__ */ W.createElement("span", null, ne), /* @__PURE__ */ W.createElement("strong", null, pe)))), /* @__PURE__ */ W.createElement("div", { className: "single-type" }, /* @__PURE__ */ W.createElement("small", null, "행동 기반 요약"), /* @__PURE__ */ W.createElement("strong", null, z.customerType.primaryLabelKo || "행동 탐색 고객"), /* @__PURE__ */ W.createElement("p", null, z.behaviorSignals.frustration ? "반복 클릭 등 이용 과정의 마찰 신호가 있습니다." : z.behaviorSignals.completion ? "제출 또는 실행 버튼을 통한 완료 의도가 관찰되었습니다." : z.behaviorSignals.formIntent ? "정보를 입력하며 다음 행동을 준비한 세션입니다." : "화면 탐색과 상호작용을 중심으로 살펴볼 수 있는 세션입니다.")), /* @__PURE__ */ W.createElement("h3", null, "화면 탐색 흐름"), /* @__PURE__ */ W.createElement("ol", { className: "session-journey" }, j.map((ne) => /* @__PURE__ */ W.createElement("li", { key: Ue(ne) }, /* @__PURE__ */ W.createElement("time", null, oh(ne.time)), /* @__PURE__ */ W.createElement("span", null, ne.screenLabel)))), Tt, /* @__PURE__ */ W.createElement("button", { type: "button", className: "single-analyze", disabled: V, onClick: () => ze(!0) }, V ? "분석 진행 중…" : "선택 세션 정밀 분석 ↗"), /* @__PURE__ */ W.createElement("small", { className: "single-note" }, "화면·버튼 조건 없이 현재 세션 전체의 행동을 분석합니다.")) : /* @__PURE__ */ W.createElement("p", { className: "criteria-empty" }, "세션 목록에서 분석할 세션을 선택하세요.")), i && /* @__PURE__ */ W.createElement("div", { className: "detail-settings" }, /* @__PURE__ */ W.createElement("fieldset", { disabled: V || oe || !t.payload }, /* @__PURE__ */ W.createElement("div", { className: "detail-field" }, /* @__PURE__ */ W.createElement("span", null, "분석 범위"), /* @__PURE__ */ W.createElement("div", { className: "scope-options", role: "group", "aria-label": "분석 범위" }, [["all", "전체 세션"], ["current", "현재 선택한 세션"]].map(([ne, pe]) => /* @__PURE__ */ W.createElement("button", { key: ne, type: "button", "aria-pressed": u === ne, className: u === ne ? "selected" : "", onClick: () => {
    c(ne), ue();
  } }, pe)))), /* @__PURE__ */ W.createElement("section", { className: "screen-conditions", "aria-label": "화면 조건 보기" }, /* @__PURE__ */ W.createElement("div", { className: "condition-section-head" }, /* @__PURE__ */ W.createElement("h3", null, "화면 조건 보기"), /* @__PURE__ */ W.createElement("span", null, f.length, "개 선택")), /* @__PURE__ */ W.createElement("p", null, "체크하면 분석 조건에 추가하고 해당 화면을 표시합니다."), /* @__PURE__ */ W.createElement("ul", { className: "recorded-screen-list" }, j.map((ne) => {
    const pe = f.some((Me) => Ue(Me) === Ue(ne));
    return /* @__PURE__ */ W.createElement("li", { key: Ue(ne), className: `${pe ? "selected" : ""} ${h === Ue(ne) ? "viewing" : ""}` }, /* @__PURE__ */ W.createElement("label", null, /* @__PURE__ */ W.createElement("input", { type: "checkbox", "aria-label": `${ne.screenLabel} 화면 조건`, checked: pe, onChange: () => de(ne) }), /* @__PURE__ */ W.createElement("span", null, /* @__PURE__ */ W.createElement("strong", null, ne.screenLabel), /* @__PURE__ */ W.createElement("small", null, oh(ne.time), h === Ue(ne) ? " · 보는 중" : ""))), /* @__PURE__ */ W.createElement("button", { type: "button", className: "detail-secondary", "aria-label": `${ne.screenLabel} 화면 보기`, onClick: () => se(ne) }, "보기"));
  })), !j.length && /* @__PURE__ */ W.createElement("p", null, "이 세션에 기록된 화면이 없습니다.")), /* @__PURE__ */ W.createElement("section", { className: "selected-condition-section", "aria-label": "선택한 화면 및 버튼 조건" }, /* @__PURE__ */ W.createElement("div", { className: "condition-section-head" }, /* @__PURE__ */ W.createElement("h3", null, "선택한 조건"), /* @__PURE__ */ W.createElement("span", null, f.length, "개 화면 · ", L, "개 버튼")), /* @__PURE__ */ W.createElement("p", { className: "condition-match-note" }, "화면별 조건 중 하나라도 일치하면 포함합니다. 버튼이 없는 화면은 방문 조건입니다."), /* @__PURE__ */ W.createElement("button", { type: "button", className: m ? "picking multi-picker" : "multi-picker", disabled: !f.some((ne) => Ue(ne) === h), onClick: () => {
    _r().pause(), x(!m), E(m ? "버튼 선택을 마쳤습니다." : "왼쪽 화면의 버튼을 여러 개 클릭하세요. 다시 클릭하면 선택이 해제됩니다.");
  } }, m ? "버튼 선택 완료" : "화면에서 버튼 복수 선택"), /* @__PURE__ */ W.createElement("ul", { className: "selected-condition-list" }, f.map((ne, pe) => /* @__PURE__ */ W.createElement("li", { key: Ue(ne) }, /* @__PURE__ */ W.createElement("div", { className: "selected-condition-title" }, /* @__PURE__ */ W.createElement("button", { type: "button", className: "condition-view-link", onClick: () => se(ne) }, pe + 1, ". ", ne.screenLabel), /* @__PURE__ */ W.createElement("button", { type: "button", className: "condition-remove", "aria-label": `${ne.screenLabel} 화면 조건 해제`, onClick: () => de(ne) }, "×")), /* @__PURE__ */ W.createElement("code", null, ne.pagePath), ne.buttons.length ? /* @__PURE__ */ W.createElement("ul", null, ne.buttons.map((Me) => {
    const Te = ++bt;
    return /* @__PURE__ */ W.createElement("li", { key: Me.selectors[0] }, /* @__PURE__ */ W.createElement("span", { className: "selected-button-number" }, Te), /* @__PURE__ */ W.createElement("button", { type: "button", className: "selected-button-label", onClick: () => v(Me.preview) }, Me.label), /* @__PURE__ */ W.createElement("button", { type: "button", className: "condition-remove", "aria-label": `${ne.screenLabel} ${Me.label} 버튼 해제`, onClick: () => Ne(ne, Me) }, "×"));
  })) : /* @__PURE__ */ W.createElement("p", { className: "screen-visit-note" }, "화면 방문 · 버튼 조건 없음")))), !f.length && /* @__PURE__ */ W.createElement("p", { className: "condition-empty" }, "위 목록에서 분석할 화면을 선택하세요.")), Tt, /* @__PURE__ */ W.createElement("div", { className: "detail-actions" }, /* @__PURE__ */ W.createElement("button", { type: "button", disabled: !O, onClick: () => ze(!0) }, V ? "분석 진행 중…" : "분석 실행 ↗"), /* @__PURE__ */ W.createElement("button", { type: "button", className: "detail-secondary", disabled: !O, onClick: () => ze(!1) }, "조건 일치 확인")))), /* @__PURE__ */ W.createElement("p", { className: "detail-message mode-message", role: "status" }, t.payload ? k : "먼저 세션 목록에서 리플레이를 선택하세요."), i && /* @__PURE__ */ W.createElement("section", { className: "collection-preview", "aria-label": "로그 수집 구조" }, /* @__PURE__ */ W.createElement("div", { className: "collection-heading" }, /* @__PURE__ */ W.createElement("div", null, /* @__PURE__ */ W.createElement("h3", null, "로그 수집 구조")), /* @__PURE__ */ W.createElement("span", { className: "preview-badge" }, "로직 기반")), /* @__PURE__ */ W.createElement("p", { className: "collection-description" }, "선택한 조건의 수집 구조입니다. 목록의 버튼 이름을 누르면 해당 버튼의 구조를 확인합니다."), g ? g.collectible ? /* @__PURE__ */ W.createElement(W.Fragment, null, /* @__PURE__ */ W.createElement("div", { className: "collection-event-label" }, /* @__PURE__ */ W.createElement("span", null, g.log.data.eventType), /* @__PURE__ */ W.createElement("small", null, "선택한 조건의 로그 형태")), /* @__PURE__ */ W.createElement("pre", { "data-testid": "collection-log-structure" }, JSON.stringify(g.log, null, 2))) : /* @__PURE__ */ W.createElement("p", { className: "collection-blocked" }, g.reason) : /* @__PURE__ */ W.createElement("div", { className: "collection-empty" }, /* @__PURE__ */ W.createElement("code", null, "{ eventType, target, … }"), /* @__PURE__ */ W.createElement("p", null, "화면이나 버튼을 선택하면 수집 구조가 표시됩니다.")), /* @__PURE__ */ W.createElement("small", { className: "collection-note" }, "저장된 이벤트 조회나 새 로그 전송 없이 수집 로직으로 생성합니다.")), Xd.createPortal(/* @__PURE__ */ W.createElement("dialog", { ref: C, className: "analysis-dialog", "aria-labelledby": "analysis-dialog-title", onClose: () => J(!1), onCancel: (ne) => {
    V && ne.preventDefault();
  } }, /* @__PURE__ */ W.createElement("div", { className: "analysis-modal-head" }, /* @__PURE__ */ W.createElement("div", null, /* @__PURE__ */ W.createElement("span", { className: "detail-eyebrow" }, "ANALYSIS WORKFLOW"), /* @__PURE__ */ W.createElement("h2", { id: "analysis-dialog-title" }, "조건에서 고객 이해까지"), /* @__PURE__ */ W.createElement("p", null, F, " · ", _)), /* @__PURE__ */ W.createElement("button", { type: "button", "aria-label": "분석 팝업 닫기", className: "detail-secondary", disabled: V, onClick: () => C.current.close() }, "×")), /* @__PURE__ */ W.createElement("div", { className: "analysis-flow" }, te && /* @__PURE__ */ W.createElement(aE, { nodes: vt, edges: Kt, nodeTypes: JE, edgeTypes: e_, nodesDraggable: !1, nodesConnectable: !1, fitView: !0, fitViewOptions: { padding: 0.18 }, minZoom: 0.3, maxZoom: 1.3 }, /* @__PURE__ */ W.createElement(hE, { color: "#2b3c55", gap: 20 }), /* @__PURE__ */ W.createElement(SE, { showInteractive: !1 }))), /* @__PURE__ */ W.createElement("div", { className: "analysis-modal-body" }, /* @__PURE__ */ W.createElement("div", { className: "analysis-events" }, /* @__PURE__ */ W.createElement("h3", null, "작업 로그"), /* @__PURE__ */ W.createElement("div", { "aria-live": "polite" }, !P.length && /* @__PURE__ */ W.createElement("p", null, "분석을 실행하면 단계별 작업 내역이 표시됩니다."), P.map((ne, pe) => /* @__PURE__ */ W.createElement("p", { key: pe }, /* @__PURE__ */ W.createElement("time", null, ne.at), ne.text)))), b && /* @__PURE__ */ W.createElement("div", { className: "analysis-log-preview" }, /* @__PURE__ */ W.createElement("h3", null, "분석 대상의 실제 로그 ", /* @__PURE__ */ W.createElement("span", null, b.summary.matchedEvents, "건")), /* @__PURE__ */ W.createElement("p", null, b.summary.scannedSessions, "개 중 ", /* @__PURE__ */ W.createElement("b", null, b.summary.matchedSessions, "개 세션"), " · 최대 50건 미리보기"), b.logs.length ? /* @__PURE__ */ W.createElement("pre", null, JSON.stringify(b.logs, null, 2)) : /* @__PURE__ */ W.createElement("p", null, "일치하는 로그가 없습니다."))), /* @__PURE__ */ W.createElement("div", { className: "analysis-modal-footer" }, /* @__PURE__ */ W.createElement("span", null, V ? "실제 분석 응답을 기다리고 있습니다." : "분석 결과와 조건을 확인할 수 있습니다."), /* @__PURE__ */ W.createElement("button", { type: "button", disabled: V, onClick: () => C.current.close() }, R[2].status === "completed" ? "분석 결과 보기" : "닫기"))), document.body));
}
I0.createRoot(document.getElementById("detail-analysis-root")).render(/* @__PURE__ */ W.createElement(r_, null));
