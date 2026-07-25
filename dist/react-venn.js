import _e, { useRef as ke, useMemo as ee, useState as de } from "react";
var oe = { exports: {} }, te = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var he;
function Ee() {
  if (he) return te;
  he = 1;
  var e = Symbol.for("react.transitional.element"), c = Symbol.for("react.fragment");
  function f(i, o, a) {
    var u = null;
    if (a !== void 0 && (u = "" + a), o.key !== void 0 && (u = "" + o.key), "key" in o) {
      a = {};
      for (var d in o)
        d !== "key" && (a[d] = o[d]);
    } else a = o;
    return o = a.ref, {
      $$typeof: e,
      type: i,
      key: u,
      ref: o !== void 0 ? o : null,
      props: a
    };
  }
  return te.Fragment = c, te.jsx = f, te.jsxs = f, te;
}
var re = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $e;
function Se() {
  return $e || ($e = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === X ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case b:
          return "Fragment";
        case B:
          return "Profiler";
        case _:
          return "StrictMode";
        case q:
          return "Suspense";
        case G:
          return "SuspenseList";
        case w:
          return "Activity";
      }
      if (typeof t == "object")
        switch (typeof t.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), t.$$typeof) {
          case T:
            return "Portal";
          case F:
            return t.displayName || "Context";
          case Y:
            return (t._context.displayName || "Context") + ".Consumer";
          case M:
            var s = t.render;
            return t = t.displayName, t || (t = s.displayName || s.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
          case J:
            return s = t.displayName || null, s !== null ? s : e(t.type) || "Memo";
          case O:
            s = t._payload, t = t._init;
            try {
              return e(t(s));
            } catch {
            }
        }
      return null;
    }
    function c(t) {
      return "" + t;
    }
    function f(t) {
      try {
        c(t);
        var s = !1;
      } catch {
        s = !0;
      }
      if (s) {
        s = console;
        var $ = s.error, y = typeof Symbol == "function" && Symbol.toStringTag && t[Symbol.toStringTag] || t.constructor.name || "Object";
        return $.call(
          s,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          y
        ), c(t);
      }
    }
    function i(t) {
      if (t === b) return "<>";
      if (typeof t == "object" && t !== null && t.$$typeof === O)
        return "<...>";
      try {
        var s = e(t);
        return s ? "<" + s + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function o() {
      var t = I.A;
      return t === null ? null : t.getOwner();
    }
    function a() {
      return Error("react-stack-top-frame");
    }
    function u(t) {
      if (E.call(t, "key")) {
        var s = Object.getOwnPropertyDescriptor(t, "key").get;
        if (s && s.isReactWarning) return !1;
      }
      return t.key !== void 0;
    }
    function d(t, s) {
      function $() {
        L || (L = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          s
        ));
      }
      $.isReactWarning = !0, Object.defineProperty(t, "key", {
        get: $,
        configurable: !0
      });
    }
    function r() {
      var t = e(this.type);
      return W[t] || (W[t] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), t = this.props.ref, t !== void 0 ? t : null;
    }
    function l(t, s, $, y, P, Q) {
      var A = $.ref;
      return t = {
        $$typeof: v,
        type: t,
        key: s,
        props: $,
        _owner: y
      }, (A !== void 0 ? A : null) !== null ? Object.defineProperty(t, "ref", {
        enumerable: !1,
        get: r
      }) : Object.defineProperty(t, "ref", { enumerable: !1, value: null }), t._store = {}, Object.defineProperty(t._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(t, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(t, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: P
      }), Object.defineProperty(t, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: Q
      }), Object.freeze && (Object.freeze(t.props), Object.freeze(t)), t;
    }
    function k(t, s, $, y, P, Q) {
      var A = s.children;
      if (A !== void 0)
        if (y)
          if (j(A)) {
            for (y = 0; y < A.length; y++)
              R(A[y]);
            Object.freeze && Object.freeze(A);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else R(A);
      if (E.call(s, "key")) {
        A = e(t);
        var V = Object.keys(s).filter(function(K) {
          return K !== "key";
        });
        y = 0 < V.length ? "{key: someKey, " + V.join(": ..., ") + ": ...}" : "{key: someKey}", Z[A + y] || (V = 0 < V.length ? "{" + V.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          y,
          A,
          V,
          A
        ), Z[A + y] = !0);
      }
      if (A = null, $ !== void 0 && (f($), A = "" + $), u(s) && (f(s.key), A = "" + s.key), "key" in s) {
        $ = {};
        for (var U in s)
          U !== "key" && ($[U] = s[U]);
      } else $ = s;
      return A && d(
        $,
        typeof t == "function" ? t.displayName || t.name || "Unknown" : t
      ), l(
        t,
        A,
        $,
        o(),
        P,
        Q
      );
    }
    function R(t) {
      m(t) ? t._store && (t._store.validated = 1) : typeof t == "object" && t !== null && t.$$typeof === O && (t._payload.status === "fulfilled" ? m(t._payload.value) && t._payload.value._store && (t._payload.value._store.validated = 1) : t._store && (t._store.validated = 1));
    }
    function m(t) {
      return typeof t == "object" && t !== null && t.$$typeof === v;
    }
    var x = _e, v = Symbol.for("react.transitional.element"), T = Symbol.for("react.portal"), b = Symbol.for("react.fragment"), _ = Symbol.for("react.strict_mode"), B = Symbol.for("react.profiler"), Y = Symbol.for("react.consumer"), F = Symbol.for("react.context"), M = Symbol.for("react.forward_ref"), q = Symbol.for("react.suspense"), G = Symbol.for("react.suspense_list"), J = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), X = Symbol.for("react.client.reference"), I = x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, E = Object.prototype.hasOwnProperty, j = Array.isArray, C = console.createTask ? console.createTask : function() {
      return null;
    };
    x = {
      react_stack_bottom_frame: function(t) {
        return t();
      }
    };
    var L, W = {}, H = x.react_stack_bottom_frame.bind(
      x,
      a
    )(), D = C(i(a)), Z = {};
    re.Fragment = b, re.jsx = function(t, s, $) {
      var y = 1e4 > I.recentlyCreatedOwnerStacks++;
      return k(
        t,
        s,
        $,
        !1,
        y ? Error("react-stack-top-frame") : H,
        y ? C(i(t)) : D
      );
    }, re.jsxs = function(t, s, $) {
      var y = 1e4 > I.recentlyCreatedOwnerStacks++;
      return k(
        t,
        s,
        $,
        !0,
        y ? Error("react-stack-top-frame") : H,
        y ? C(i(t)) : D
      );
    };
  })()), re;
}
var xe;
function Te() {
  return xe || (xe = 1, process.env.NODE_ENV === "production" ? oe.exports = Ee() : oe.exports = Se()), oe.exports;
}
var h = Te();
const ge = ["A", "B", "AB"], Re = ["A", "B", "C", "AB", "BC", "CA", "ABC"], se = {
  A: "Set A",
  B: "Set B",
  AB: "Set A & Set B"
}, z = {
  A: "Set A",
  B: "Set B",
  C: "Set C",
  AB: "Set A & Set B",
  BC: "Set B & Set C",
  CA: "Set C & Set A",
  ABC: "Set A & Set B & Set C"
};
function je(e) {
  return [...e].sort().join("");
}
function Me(e, c) {
  const f = c === 2 ? ge : Re, i = c === 2 ? { A: 0, B: 0, AB: 0 } : { A: 0, B: 0, C: 0, AB: 0, BC: 0, CA: 0, ABC: 0 }, o = {};
  for (const a of e) {
    const u = je(a.sets);
    f.includes(u) && (i[u] = a.value, o[u] = a.name);
  }
  return { values: i, regionLabels: o };
}
function N(e, c, f) {
  return c[e] ?? f[e] ?? e;
}
const le = {
  classic: {
    A: "#3b82f6",
    // blue
    B: "#ef4444",
    // red
    C: "#eab308",
    // yellow
    AB: "#8b5cf6",
    // violet
    BC: "#f97316",
    // orange
    CA: "#10b981",
    // emerald
    ABC: "#4b5563",
    // slate gray
    stroke: "#ffffff",
    hoverStroke: "#1e293b",
    text: "#1e293b",
    valueText: "#475569",
    tooltipBg: "rgba(255, 255, 255, 0.95)",
    tooltipText: "#0f172a",
    tooltipBorder: "#e2e8f0"
  },
  pastel: {
    A: "#cbd5e1",
    // slate
    B: "#fecdd3",
    // rose
    C: "#fef9c3",
    // yellow
    AB: "#e0e7ff",
    // indigo
    BC: "#ffedd5",
    // orange
    CA: "#d1fae5",
    // emerald
    ABC: "#f1f5f9",
    // slate light
    stroke: "#ffffff",
    hoverStroke: "#64748b",
    text: "#334155",
    valueText: "#475569",
    tooltipBg: "rgba(255, 255, 255, 0.95)",
    tooltipText: "#1e293b",
    tooltipBorder: "#cbd5e1"
  },
  dark: {
    A: "#0ea5e9",
    // sky
    B: "#ec4899",
    // pink
    C: "#a855f7",
    // purple
    AB: "#d946ef",
    // fuchsia
    BC: "#f43f5e",
    // rose
    CA: "#6366f1",
    // indigo
    ABC: "#f8fafc",
    // white
    stroke: "#0f172a",
    hoverStroke: "#38bdf8",
    text: "#f8fafc",
    valueText: "#cbd5e1",
    tooltipBg: "rgba(15, 23, 42, 0.95)",
    tooltipText: "#f8fafc",
    tooltipBorder: "#334155"
  },
  sunset: {
    A: "#f43f5e",
    // rose
    B: "#f97316",
    // orange
    C: "#eab308",
    // yellow
    AB: "#fb923c",
    // light orange
    BC: "#fdba74",
    // lighter orange
    CA: "#fca5a5",
    // light red
    ABC: "#fef08a",
    // light yellow
    stroke: "#ffffff",
    hoverStroke: "#4c0519",
    text: "#4c0519",
    valueText: "#881337",
    tooltipBg: "rgba(255, 255, 255, 0.95)",
    tooltipText: "#4c0519",
    tooltipBorder: "#fecdd3"
  },
  emerald: {
    A: "#059669",
    // emerald
    B: "#0d9488",
    // teal
    C: "#10b981",
    // green
    AB: "#14b8a6",
    // teal light
    BC: "#2dd4bf",
    // teal lighter
    CA: "#34d399",
    // green light
    ABC: "#047857",
    // green dark
    stroke: "#ffffff",
    hoverStroke: "#064e3b",
    text: "#064e3b",
    valueText: "#065f46",
    tooltipBg: "rgba(255, 255, 255, 0.95)",
    tooltipText: "#064e3b",
    tooltipBorder: "#a7f3d0"
  }
};
function ye(e, c) {
  const f = c.x - e.x, i = c.y - e.y, o = Math.hypot(f, i);
  if (o > e.r + c.r || o < Math.abs(e.r - c.r) || o === 0)
    return null;
  const a = (e.r * e.r - c.r * c.r + o * o) / (2 * o), u = Math.sqrt(Math.max(0, e.r * e.r - a * a)), d = e.x + a * f / o, r = e.y + a * i / o, l = -(i * u) / o, k = f * u / o;
  return {
    p1: { x: d + l, y: r + k },
    p2: { x: d - l, y: r - k }
  };
}
function ie(e, c, f) {
  const i = ye(e, c);
  if (!i)
    return { inner: { x: e.x, y: e.y }, outer: { x: c.x, y: c.y } };
  const o = Math.hypot(i.p1.x - f.x, i.p1.y - f.y), a = Math.hypot(i.p2.x - f.x, i.p2.y - f.y);
  return o < a ? { inner: i.p1, outer: i.p2 } : { inner: i.p2, outer: i.p1 };
}
function Pe(e, c, f, i = 0.55, o = { A: 0, B: 0, AB: 0 }, a = {}) {
  const u = e / 2, d = c / 2, r = f || Math.min(e, c) * 0.28, l = 2 * r * i, k = { x: u - l / 2, y: d, r }, R = { x: u + l / 2, y: d, r }, m = ye(k, R);
  if (!m)
    return [];
  const x = m.p1.y < m.p2.y ? m.p1 : m.p2, v = m.p1.y < m.p2.y ? m.p2 : m.p1, T = `M ${v.x} ${v.y} A ${r} ${r} 0 1 1 ${x.x} ${x.y} A ${r} ${r} 0 0 0 ${v.x} ${v.y}`, b = `M ${x.x} ${x.y} A ${r} ${r} 0 1 1 ${v.x} ${v.y} A ${r} ${r} 0 0 0 ${x.x} ${x.y}`, _ = `M ${x.x} ${x.y} A ${r} ${r} 0 0 1 ${v.x} ${v.y} A ${r} ${r} 0 0 1 ${x.x} ${x.y}`, B = l * 0.75, Y = { x: u - B, y: d }, F = { x: u + B, y: d }, M = { x: u, y: d };
  return [
    { id: "A", path: T, labelPosition: Y, label: N("A", a, se), value: o.A },
    { id: "B", path: b, labelPosition: F, label: N("B", a, se), value: o.B },
    { id: "AB", path: _, labelPosition: M, label: N("AB", a, se), value: o.AB }
  ];
}
function Oe(e, c, f, i = 0.5, o = { A: 0, B: 0, C: 0, AB: 0, BC: 0, CA: 0, ABC: 0 }, a = {}) {
  const u = e / 2, d = c / 2, r = f || Math.min(e, c) * 0.25, l = r * i, k = { x: u, y: d - l, r }, R = { x: u - l * Math.cos(Math.PI / 6), y: d + l * Math.sin(Math.PI / 6), r }, m = { x: u + l * Math.cos(Math.PI / 6), y: d + l * Math.sin(Math.PI / 6), r }, { inner: x, outer: v } = ie(k, R, m), { inner: T, outer: b } = ie(R, m, k), { inner: _, outer: B } = ie(m, k, R), Y = `M ${_.x} ${_.y} A ${r} ${r} 0 0 1 ${x.x} ${x.y} A ${r} ${r} 0 0 0 ${T.x} ${T.y} A ${r} ${r} 0 0 0 ${_.x} ${_.y}`, F = `M ${v.x} ${v.y} A ${r} ${r} 0 0 1 ${_.x} ${_.y} A ${r} ${r} 0 0 1 ${T.x} ${T.y} A ${r} ${r} 0 0 0 ${v.x} ${v.y}`, M = `M ${b.x} ${b.y} A ${r} ${r} 0 0 0 ${x.x} ${x.y} A ${r} ${r} 0 0 1 ${_.x} ${_.y} A ${r} ${r} 0 0 0 ${b.x} ${b.y}`, q = `M ${B.x} ${B.y} A ${r} ${r} 0 0 0 ${T.x} ${T.y} A ${r} ${r} 0 0 1 ${x.x} ${x.y} A ${r} ${r} 0 0 0 ${B.x} ${B.y}`, G = `M ${v.x} ${v.y} A ${r} ${r} 0 1 1 ${B.x} ${B.y} A ${r} ${r} 0 0 0 ${T.x} ${T.y} A ${r} ${r} 0 0 0 ${v.x} ${v.y}`, J = `M ${b.x} ${b.y} A ${r} ${r} 0 1 1 ${v.x} ${v.y} A ${r} ${r} 0 0 0 ${_.x} ${_.y} A ${r} ${r} 0 0 0 ${b.x} ${b.y}`, O = `M ${B.x} ${B.y} A ${r} ${r} 0 1 1 ${b.x} ${b.y} A ${r} ${r} 0 0 0 ${x.x} ${x.y} A ${r} ${r} 0 0 0 ${B.x} ${B.y}`, w = l * 1.5 + r * 0.2, X = { x: u, y: d - w }, I = {
    x: u - w * Math.cos(Math.PI / 6),
    y: d + w * Math.sin(Math.PI / 6)
  }, E = {
    x: u + w * Math.cos(Math.PI / 6),
    y: d + w * Math.sin(Math.PI / 6)
  }, j = l * 0.7, C = { x: u, y: d + j }, L = {
    x: u + j * Math.cos(Math.PI / 6),
    y: d - j * Math.sin(Math.PI / 6)
  }, W = {
    x: u - j * Math.cos(Math.PI / 6),
    y: d - j * Math.sin(Math.PI / 6)
  }, H = { x: u, y: d };
  return [
    { id: "A", path: G, labelPosition: X, label: N("A", a, z), value: o.A },
    { id: "B", path: J, labelPosition: I, label: N("B", a, z), value: o.B },
    { id: "C", path: O, labelPosition: E, label: N("C", a, z), value: o.C },
    { id: "AB", path: F, labelPosition: W, label: N("AB", a, z), value: o.AB },
    { id: "BC", path: M, labelPosition: C, label: N("BC", a, z), value: o.BC },
    { id: "CA", path: q, labelPosition: L, label: N("CA", a, z), value: o.CA },
    { id: "ABC", path: Y, labelPosition: H, label: N("ABC", a, z), value: o.ABC }
  ];
}
function we(e) {
  return typeof e == "string" ? le[e] || le.classic : { ...le.classic, ...e };
}
const Fe = ({
  setsCount: e = 2,
  data: c,
  theme: f = "classic",
  colors: i,
  width: o = 400,
  height: a = 400,
  radius: u,
  spacing: d,
  fillOpacity: r = 0.65,
  hoverOpacity: l = 0.85,
  strokeWidth: k = 2,
  strokeColor: R,
  hoverStrokeColor: m,
  showLabels: x = !0,
  showValues: v = !0,
  showTooltip: T = !0,
  valueFormat: b,
  renderLabel: _,
  renderTooltip: B,
  animated: Y = !0,
  animationDuration: F = 200,
  fontSize: M = 13,
  labelStyle: q,
  valueStyle: G,
  onRegionClick: J,
  onRegionHover: O,
  className: w = "",
  style: X
}) => {
  const I = ke(null), E = ee(() => we(f), [f]), j = e === 2 || e === 3, [C, L] = de(null), [W, H] = de({ x: 0, y: 0 }), { values: D, regionLabels: Z } = ee(() => j ? Me(c, e) : { values: { A: 0, B: 0, AB: 0 }, regionLabels: {} }, [c, e, j]), t = typeof o == "number" ? o : 400, s = typeof a == "number" ? a : 400, $ = ee(() => {
    if (e === 2) {
      const n = D;
      return (n.A || 0) + (n.B || 0) + (n.AB || 0);
    } else if (e === 3) {
      const n = D;
      return (n.A || 0) + (n.B || 0) + (n.C || 0) + (n.AB || 0) + (n.BC || 0) + (n.CA || 0) + (n.ABC || 0);
    }
    return 0;
  }, [D, e]), y = ee(() => e === 2 ? Pe(
    t,
    s,
    u,
    d ?? 0.55,
    D,
    Z
  ) : e === 3 ? Oe(
    t,
    s,
    u,
    d ?? 0.5,
    D,
    Z
  ) : [], [e, t, s, u, d, D, Z]), P = ee(() => {
    if (!C || !j) return null;
    const n = $ > 0 ? C.value / $ * 100 : 0, S = C.id;
    let p = "#cbd5e1";
    if (i) {
      const ne = i[S];
      ne && (p = ne);
    } else
      p = E[S] || "#cbd5e1";
    return {
      id: S,
      label: C.label,
      value: C.value,
      percentage: Math.round(n * 10) / 10,
      color: p
    };
  }, [C, $, E, i, j]);
  if (!j)
    return /* @__PURE__ */ h.jsxs(
      "div",
      {
        className: `react-venn-container react-venn-unsupported ${w}`,
        style: {
          width: typeof o == "number" ? `${o}px` : o,
          height: typeof a == "number" ? `${a}px` : a,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "12px",
          ...X
        },
        children: [
          /* @__PURE__ */ h.jsxs("svg", { width: "48", height: "48", viewBox: "0 0 48 48", fill: "none", children: [
            /* @__PURE__ */ h.jsx("circle", { cx: "24", cy: "24", r: "22", stroke: "#94a3b8", strokeWidth: "2", strokeDasharray: "4 3" }),
            /* @__PURE__ */ h.jsx("text", { x: "24", y: "29", textAnchor: "middle", fontSize: "20", fill: "#94a3b8", children: "?" })
          ] }),
          /* @__PURE__ */ h.jsxs("p", { className: "react-venn-unsupported-text", children: [
            /* @__PURE__ */ h.jsxs("strong", { children: [
              e,
              "-set"
            ] }),
            " Venn diagrams are not currently supported."
          ] }),
          /* @__PURE__ */ h.jsxs("p", { className: "react-venn-unsupported-sub", children: [
            "Only ",
            /* @__PURE__ */ h.jsx("strong", { children: "2-set" }),
            " and ",
            /* @__PURE__ */ h.jsx("strong", { children: "3-set" }),
            " diagrams are available."
          ] })
        ]
      }
    );
  const Q = R ?? E.stroke ?? "#ffffff", A = m ?? E.hoverStroke ?? "#1e293b", V = (n) => {
    if (i) {
      const p = i[n];
      if (p) return p;
    }
    return E[n] || "#cbd5e1";
  }, U = (n, S) => b ? b(n, S) : String(n), K = (n) => {
    const S = $ > 0 ? n.value / $ * 100 : 0;
    return {
      id: n.id,
      label: n.label,
      value: n.value,
      percentage: Math.round(S * 10) / 10,
      color: V(n.id)
    };
  }, me = (n) => {
    if (!I.current) return;
    const S = I.current.getBoundingClientRect();
    H({ x: n.clientX - S.left + 12, y: n.clientY - S.top + 12 });
  }, pe = (n) => {
    L(n), O && O(K(n));
  }, be = () => {
    L(null), O && O(null);
  }, Be = (n) => {
    J && J(K(n));
  }, Ce = Y ? `fill-opacity ${F}ms ease, stroke ${F}ms ease` : void 0;
  return /* @__PURE__ */ h.jsxs(
    "div",
    {
      ref: I,
      className: `react-venn-container ${w}`,
      style: {
        width: typeof o == "number" ? `${o}px` : o,
        height: typeof a == "number" ? `${a}px` : a,
        ...X
      },
      children: [
        /* @__PURE__ */ h.jsxs(
          "svg",
          {
            className: "react-venn-svg",
            viewBox: `0 0 ${t} ${s}`,
            width: "100%",
            height: "100%",
            children: [
              y.map((n) => {
                const S = V(n.id), p = (C == null ? void 0 : C.id) === n.id;
                return /* @__PURE__ */ h.jsx(
                  "path",
                  {
                    d: n.path,
                    fill: S,
                    fillOpacity: p ? l : r,
                    stroke: p ? A : Q,
                    strokeWidth: k,
                    style: { transition: Ce },
                    className: "react-venn-region",
                    onMouseEnter: () => pe(n),
                    onMouseLeave: be,
                    onMouseMove: me,
                    onClick: () => Be(n)
                  },
                  n.id
                );
              }),
              y.map((n) => {
                const S = (C == null ? void 0 : C.id) === n.id, p = n.labelPosition, ne = K(n);
                if (_)
                  return /* @__PURE__ */ h.jsx(
                    "foreignObject",
                    {
                      x: p.x - 50,
                      y: p.y - 20,
                      width: 100,
                      height: 40,
                      style: { overflow: "visible", pointerEvents: "none" },
                      children: _(ne)
                    },
                    `label-${n.id}`
                  );
                const ae = x && n.label, ce = v && n.value !== void 0;
                if (!ae && !ce) return null;
                const ue = S ? A : E.text ?? "#1e293b", fe = E.valueText ?? "#475569";
                return /* @__PURE__ */ h.jsx(
                  "g",
                  {
                    className: "react-venn-text-group",
                    children: ae && ce ? /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
                      /* @__PURE__ */ h.jsx(
                        "text",
                        {
                          x: p.x,
                          y: p.y - 7,
                          className: "react-venn-label",
                          fontSize: M,
                          fill: ue,
                          style: q,
                          children: n.label
                        }
                      ),
                      /* @__PURE__ */ h.jsx(
                        "text",
                        {
                          x: p.x,
                          y: p.y + M + 1,
                          className: "react-venn-value",
                          fontSize: M - 1,
                          fill: fe,
                          style: G,
                          children: U(n.value, n.id)
                        }
                      )
                    ] }) : ae ? /* @__PURE__ */ h.jsx(
                      "text",
                      {
                        x: p.x,
                        y: p.y,
                        className: "react-venn-label",
                        fontSize: M,
                        fill: ue,
                        style: q,
                        children: n.label
                      }
                    ) : /* @__PURE__ */ h.jsx(
                      "text",
                      {
                        x: p.x,
                        y: p.y,
                        className: "react-venn-value",
                        fontSize: M - 1,
                        fill: fe,
                        style: G,
                        children: U(n.value, n.id)
                      }
                    )
                  },
                  `text-${n.id}`
                );
              })
            ]
          }
        ),
        T && P && /* @__PURE__ */ h.jsx(
          "div",
          {
            className: "react-venn-tooltip visible",
            style: {
              left: `${W.x}px`,
              top: `${W.y}px`,
              backgroundColor: E.tooltipBg,
              color: E.tooltipText,
              border: `1px solid ${E.tooltipBorder}`
            },
            children: B ? B(P) : /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
              /* @__PURE__ */ h.jsx("div", { className: "react-venn-tooltip-title", children: P.label }),
              /* @__PURE__ */ h.jsxs("div", { className: "react-venn-tooltip-row", children: [
                /* @__PURE__ */ h.jsx("span", { children: "Value:" }),
                /* @__PURE__ */ h.jsx("span", { className: "react-venn-tooltip-value", children: U(P.value, P.id) })
              ] }),
              /* @__PURE__ */ h.jsxs("div", { className: "react-venn-tooltip-row", children: [
                /* @__PURE__ */ h.jsx("span", { children: "Percentage:" }),
                /* @__PURE__ */ h.jsxs("span", { className: "react-venn-tooltip-percent", children: [
                  P.percentage,
                  "%"
                ] })
              ] })
            ] })
          }
        )
      ]
    }
  );
}, g = {
  setsCount: 2,
  theme: "classic",
  width: 400,
  height: 400,
  fillOpacity: 0.65,
  hoverOpacity: 0.85,
  strokeWidth: 2,
  strokeColor: "#ffffff",
  hoverStrokeColor: "#1e293b",
  showLabels: !0,
  showValues: !0,
  showTooltip: !0,
  animated: !0,
  animationDuration: 200,
  fontSize: 13,
  spacing2: 0.55,
  spacing3: 0.5
};
function Ae(e) {
  return e.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}
function ve(e) {
  const c = e.sets.map((f) => `'${f}'`).join(", ");
  return `{ name: '${Ae(e.name)}', sets: [${c}], value: ${e.value} }`;
}
function Ne(e) {
  return e.length === 0 ? "[]" : e.length === 1 ? `[${ve(e[0])}]` : `[
${e.map((c) => `    ${ve(c)}`).join(`,
`)}
  ]`;
}
function Ie(e) {
  return `{{
${Object.entries(e).map(([f, i]) => `    ${f}: '${i}'`).join(`,
`)}
  }}`;
}
function De(e) {
  return e === 2 ? g.spacing2 : g.spacing3;
}
function Ye(e, c = {}) {
  const {
    includeImports: f = !0,
    packageName: i = "react-venn",
    includeStyles: o = !0,
    includeValueFormat: a = !1,
    valueFormatPlaceholder: u = "(v) => /* your formatter */",
    indent: d = "  "
  } = c, r = e.setsCount ?? g.setsCount, l = [];
  r !== g.setsCount && l.push(`setsCount={${r}}`), l.push(`data={${Ne(e.data)}}`), e.theme && e.theme !== g.theme && typeof e.theme == "string" && l.push(`theme="${e.theme}"`), e.colors && Object.keys(e.colors).length > 0 && l.push(`colors=${Ie(e.colors)}`), e.width !== void 0 && e.width !== g.width && l.push(typeof e.width == "number" ? `width={${e.width}}` : `width="${e.width}"`), e.height !== void 0 && e.height !== g.height && l.push(typeof e.height == "number" ? `height={${e.height}}` : `height="${e.height}"`), e.radius !== void 0 && l.push(`radius={${e.radius}}`), e.spacing !== void 0 && e.spacing !== De(r) && l.push(`spacing={${e.spacing.toFixed(2)}}`), e.strokeWidth !== void 0 && e.strokeWidth !== g.strokeWidth && l.push(`strokeWidth={${e.strokeWidth}}`), e.fillOpacity !== void 0 && e.fillOpacity !== g.fillOpacity && l.push(`fillOpacity={${e.fillOpacity.toFixed(2)}}`), e.hoverOpacity !== void 0 && e.hoverOpacity !== g.hoverOpacity && l.push(`hoverOpacity={${e.hoverOpacity.toFixed(2)}}`), e.fontSize !== void 0 && e.fontSize !== g.fontSize && l.push(`fontSize={${e.fontSize}}`), e.strokeColor !== void 0 && e.strokeColor !== g.strokeColor && l.push(`strokeColor="${e.strokeColor}"`), e.hoverStrokeColor !== void 0 && e.hoverStrokeColor !== g.hoverStrokeColor && l.push(`hoverStrokeColor="${e.hoverStrokeColor}"`), e.showLabels === !1 && l.push("showLabels={false}"), e.showValues === !1 && l.push("showValues={false}"), e.showTooltip === !1 && l.push("showTooltip={false}"), e.animated === !1 && l.push("animated={false}"), e.animationDuration !== void 0 && e.animationDuration !== g.animationDuration && l.push(`animationDuration={${e.animationDuration}}`), e.className && l.push(`className="${Ae(e.className)}"`), a && l.push(`valueFormat={${u}}`);
  const k = `<VennDiagram
${l.map((m) => `${d}${m}`).join(`
`)}
/>`;
  if (!f) return k;
  const R = [`import { VennDiagram } from '${i}';`];
  return o && R.push(`import '${i}/style.css';`), `${R.join(`
`)}

${k}`;
}
export {
  le as THEMES,
  g as VENN_DIAGRAM_DEFAULTS,
  Fe as VennDiagram,
  Ye as formatVennDiagramCode,
  Pe as get2SetVennPaths,
  Oe as get3SetVennPaths,
  Me as parseVennDataItems,
  je as setsToRegionId
};
