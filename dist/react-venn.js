import de, { useRef as De, useMemo as ne, useState as $e } from "react";
var se = { exports: {} }, ae = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xe;
function je() {
  if (xe) return ae;
  xe = 1;
  var e = Symbol.for("react.transitional.element"), c = Symbol.for("react.fragment");
  function f(i, a, o) {
    var s = null;
    if (o !== void 0 && (s = "" + o), a.key !== void 0 && (s = "" + a.key), "key" in a) {
      o = {};
      for (var h in a)
        h !== "key" && (o[h] = a[h]);
    } else o = a;
    return a = o.ref, {
      $$typeof: e,
      type: i,
      key: s,
      ref: a !== void 0 ? a : null,
      props: o
    };
  }
  return ae.Fragment = c, ae.jsx = f, ae.jsxs = f, ae;
}
var oe = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ve;
function Te() {
  return ve || (ve = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === Q ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case p:
          return "Fragment";
        case _:
          return "Profiler";
        case S:
          return "StrictMode";
        case H:
          return "Suspense";
        case X:
          return "SuspenseList";
        case w:
          return "Activity";
      }
      if (typeof t == "object")
        switch (typeof t.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), t.$$typeof) {
          case x:
            return "Portal";
          case L:
            return t.displayName || "Context";
          case U:
            return (t._context.displayName || "Context") + ".Consumer";
          case P:
            var u = t.render;
            return t = t.displayName, t || (t = u.displayName || u.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
          case Z:
            return u = t.displayName || null, u !== null ? u : e(t.type) || "Memo";
          case O:
            u = t._payload, t = t._init;
            try {
              return e(t(u));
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
        var u = !1;
      } catch {
        u = !0;
      }
      if (u) {
        u = console;
        var b = u.error, m = typeof Symbol == "function" && Symbol.toStringTag && t[Symbol.toStringTag] || t.constructor.name || "Object";
        return b.call(
          u,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          m
        ), c(t);
      }
    }
    function i(t) {
      if (t === p) return "<>";
      if (typeof t == "object" && t !== null && t.$$typeof === O)
        return "<...>";
      try {
        var u = e(t);
        return u ? "<" + u + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function a() {
      var t = I.A;
      return t === null ? null : t.getOwner();
    }
    function o() {
      return Error("react-stack-top-frame");
    }
    function s(t) {
      if (D.call(t, "key")) {
        var u = Object.getOwnPropertyDescriptor(t, "key").get;
        if (u && u.isReactWarning) return !1;
      }
      return t.key !== void 0;
    }
    function h(t, u) {
      function b() {
        z || (z = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          u
        ));
      }
      b.isReactWarning = !0, Object.defineProperty(t, "key", {
        get: b,
        configurable: !0
      });
    }
    function n() {
      var t = e(this.type);
      return G[t] || (G[t] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), t = this.props.ref, t !== void 0 ? t : null;
    }
    function l(t, u, b, m, Y, N) {
      var B = b.ref;
      return t = {
        $$typeof: y,
        type: t,
        key: u,
        props: b,
        _owner: m
      }, (B !== void 0 ? B : null) !== null ? Object.defineProperty(t, "ref", {
        enumerable: !1,
        get: n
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
        value: Y
      }), Object.defineProperty(t, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: N
      }), Object.freeze && (Object.freeze(t.props), Object.freeze(t)), t;
    }
    function A(t, u, b, m, Y, N) {
      var B = u.children;
      if (B !== void 0)
        if (m)
          if (g(B)) {
            for (m = 0; m < B.length; m++)
              k(B[m]);
            Object.freeze && Object.freeze(B);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else k(B);
      if (D.call(u, "key")) {
        B = e(t);
        var F = Object.keys(u).filter(function(re) {
          return re !== "key";
        });
        m = 0 < F.length ? "{key: someKey, " + F.join(": ..., ") + ": ...}" : "{key: someKey}", J[B + m] || (F = 0 < F.length ? "{" + F.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          m,
          B,
          F,
          B
        ), J[B + m] = !0);
      }
      if (B = null, b !== void 0 && (f(b), B = "" + b), s(u) && (f(u.key), B = "" + u.key), "key" in u) {
        b = {};
        for (var ee in u)
          ee !== "key" && (b[ee] = u[ee]);
      } else b = u;
      return B && h(
        b,
        typeof t == "function" ? t.displayName || t.name || "Unknown" : t
      ), l(
        t,
        B,
        b,
        a(),
        Y,
        N
      );
    }
    function k(t) {
      v(t) ? t._store && (t._store.validated = 1) : typeof t == "object" && t !== null && t.$$typeof === O && (t._payload.status === "fulfilled" ? v(t._payload.value) && t._payload.value._store && (t._payload.value._store.validated = 1) : t._store && (t._store.validated = 1));
    }
    function v(t) {
      return typeof t == "object" && t !== null && t.$$typeof === y;
    }
    var $ = de, y = Symbol.for("react.transitional.element"), x = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), S = Symbol.for("react.strict_mode"), _ = Symbol.for("react.profiler"), U = Symbol.for("react.consumer"), L = Symbol.for("react.context"), P = Symbol.for("react.forward_ref"), H = Symbol.for("react.suspense"), X = Symbol.for("react.suspense_list"), Z = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), Q = Symbol.for("react.client.reference"), I = $.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = Object.prototype.hasOwnProperty, g = Array.isArray, E = console.createTask ? console.createTask : function() {
      return null;
    };
    $ = {
      react_stack_bottom_frame: function(t) {
        return t();
      }
    };
    var z, G = {}, K = $.react_stack_bottom_frame.bind(
      $,
      o
    )(), R = E(i(o)), J = {};
    oe.Fragment = p, oe.jsx = function(t, u, b) {
      var m = 1e4 > I.recentlyCreatedOwnerStacks++;
      return A(
        t,
        u,
        b,
        !1,
        m ? Error("react-stack-top-frame") : K,
        m ? E(i(t)) : R
      );
    }, oe.jsxs = function(t, u, b) {
      var m = 1e4 > I.recentlyCreatedOwnerStacks++;
      return A(
        t,
        u,
        b,
        !0,
        m ? Error("react-stack-top-frame") : K,
        m ? E(i(t)) : R
      );
    };
  })()), oe;
}
var be;
function ge() {
  return be || (be = 1, process.env.NODE_ENV === "production" ? se.exports = je() : se.exports = Te()), se.exports;
}
var d = ge();
const Pe = ["A", "B", "AB"], Re = ["A", "B", "C", "AB", "BC", "CA", "ABC"], me = [
  "A",
  "B",
  "C",
  "D",
  "AB",
  "AC",
  "AD",
  "BC",
  "BD",
  "CD",
  "ABC",
  "ABD",
  "ACD",
  "BCD",
  "ABCD"
], ce = {
  A: "Set A",
  B: "Set B",
  AB: "Set A & Set B"
}, q = {
  A: "Set A",
  B: "Set B",
  C: "Set C",
  AB: "Set A & Set B",
  BC: "Set B & Set C",
  CA: "Set C & Set A",
  ABC: "Set A & Set B & Set C"
}, Me = {
  A: "Set A",
  B: "Set B",
  C: "Set C",
  D: "Set D",
  AB: "A & B",
  AC: "A & C",
  AD: "A & D",
  BC: "B & C",
  BD: "B & D",
  CD: "C & D",
  ABC: "A & B & C",
  ABD: "A & B & D",
  ACD: "A & C & D",
  BCD: "B & C & D",
  ABCD: "A & B & C & D"
};
function Oe(e) {
  return [...e].sort().join("");
}
function we(e, c) {
  const f = c === 2 ? Pe : c === 3 ? Re : me;
  let i;
  c === 2 ? i = { A: 0, B: 0, AB: 0 } : c === 3 ? i = { A: 0, B: 0, C: 0, AB: 0, BC: 0, CA: 0, ABC: 0 } : i = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    AB: 0,
    AC: 0,
    AD: 0,
    BC: 0,
    BD: 0,
    CD: 0,
    ABC: 0,
    ABD: 0,
    ACD: 0,
    BCD: 0,
    ABCD: 0
  };
  const a = {};
  for (const o of e) {
    const s = Oe(o.sets);
    f.includes(s) && (i[s] = o.value, a[s] = o.name);
  }
  return { values: i, regionLabels: a };
}
function M(e, c, f) {
  return c[e] ?? f[e] ?? e;
}
const ue = {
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
function pe(e, c) {
  const f = c.x - e.x, i = c.y - e.y, a = Math.hypot(f, i);
  if (a > e.r + c.r || a < Math.abs(e.r - c.r) || a === 0)
    return null;
  const o = (e.r * e.r - c.r * c.r + a * a) / (2 * a), s = Math.sqrt(Math.max(0, e.r * e.r - o * o)), h = e.x + o * f / a, n = e.y + o * i / a, l = -(i * s) / a, A = f * s / a;
  return {
    p1: { x: h + l, y: n + A },
    p2: { x: h - l, y: n - A }
  };
}
function fe(e, c, f) {
  const i = pe(e, c);
  if (!i)
    return { inner: { x: e.x, y: e.y }, outer: { x: c.x, y: c.y } };
  const a = Math.hypot(i.p1.x - f.x, i.p1.y - f.y), o = Math.hypot(i.p2.x - f.x, i.p2.y - f.y);
  return a < o ? { inner: i.p1, outer: i.p2 } : { inner: i.p2, outer: i.p1 };
}
function Ne(e, c, f, i = 0.55, a = { A: 0, B: 0, AB: 0 }, o = {}) {
  const s = e / 2, h = c / 2, n = f || Math.min(e, c) * 0.28, l = 2 * n * i, A = { x: s - l / 2, y: h, r: n }, k = { x: s + l / 2, y: h, r: n }, v = pe(A, k);
  if (!v)
    return [];
  const $ = v.p1.y < v.p2.y ? v.p1 : v.p2, y = v.p1.y < v.p2.y ? v.p2 : v.p1, x = `M ${y.x} ${y.y} A ${n} ${n} 0 1 1 ${$.x} ${$.y} A ${n} ${n} 0 0 0 ${y.x} ${y.y}`, p = `M ${$.x} ${$.y} A ${n} ${n} 0 1 1 ${y.x} ${y.y} A ${n} ${n} 0 0 0 ${$.x} ${$.y}`, S = `M ${$.x} ${$.y} A ${n} ${n} 0 0 1 ${y.x} ${y.y} A ${n} ${n} 0 0 1 ${$.x} ${$.y}`, _ = l * 0.75, U = { x: s - _, y: h }, L = { x: s + _, y: h }, P = { x: s, y: h };
  return [
    { id: "A", path: x, labelPosition: U, label: M("A", o, ce), value: a.A },
    { id: "B", path: p, labelPosition: L, label: M("B", o, ce), value: a.B },
    { id: "AB", path: S, labelPosition: P, label: M("AB", o, ce), value: a.AB }
  ];
}
function Ie(e, c, f, i = 0.5, a = { A: 0, B: 0, C: 0, AB: 0, BC: 0, CA: 0, ABC: 0 }, o = {}) {
  const s = e / 2, h = c / 2, n = f || Math.min(e, c) * 0.25, l = n * i, A = { x: s, y: h - l, r: n }, k = { x: s - l * Math.cos(Math.PI / 6), y: h + l * Math.sin(Math.PI / 6), r: n }, v = { x: s + l * Math.cos(Math.PI / 6), y: h + l * Math.sin(Math.PI / 6), r: n }, { inner: $, outer: y } = fe(A, k, v), { inner: x, outer: p } = fe(k, v, A), { inner: S, outer: _ } = fe(v, A, k), U = `M ${S.x} ${S.y} A ${n} ${n} 0 0 1 ${$.x} ${$.y} A ${n} ${n} 0 0 0 ${x.x} ${x.y} A ${n} ${n} 0 0 0 ${S.x} ${S.y}`, L = `M ${y.x} ${y.y} A ${n} ${n} 0 0 1 ${S.x} ${S.y} A ${n} ${n} 0 0 1 ${x.x} ${x.y} A ${n} ${n} 0 0 0 ${y.x} ${y.y}`, P = `M ${p.x} ${p.y} A ${n} ${n} 0 0 0 ${$.x} ${$.y} A ${n} ${n} 0 0 1 ${S.x} ${S.y} A ${n} ${n} 0 0 0 ${p.x} ${p.y}`, H = `M ${_.x} ${_.y} A ${n} ${n} 0 0 0 ${x.x} ${x.y} A ${n} ${n} 0 0 1 ${$.x} ${$.y} A ${n} ${n} 0 0 0 ${_.x} ${_.y}`, X = `M ${y.x} ${y.y} A ${n} ${n} 0 1 1 ${_.x} ${_.y} A ${n} ${n} 0 0 0 ${x.x} ${x.y} A ${n} ${n} 0 0 0 ${y.x} ${y.y}`, Z = `M ${p.x} ${p.y} A ${n} ${n} 0 1 1 ${y.x} ${y.y} A ${n} ${n} 0 0 0 ${S.x} ${S.y} A ${n} ${n} 0 0 0 ${p.x} ${p.y}`, O = `M ${_.x} ${_.y} A ${n} ${n} 0 1 1 ${p.x} ${p.y} A ${n} ${n} 0 0 0 ${$.x} ${$.y} A ${n} ${n} 0 0 0 ${_.x} ${_.y}`, w = l * 1.5 + n * 0.2, Q = { x: s, y: h - w }, I = {
    x: s - w * Math.cos(Math.PI / 6),
    y: h + w * Math.sin(Math.PI / 6)
  }, D = {
    x: s + w * Math.cos(Math.PI / 6),
    y: h + w * Math.sin(Math.PI / 6)
  }, g = l * 0.7, E = { x: s, y: h + g }, z = {
    x: s + g * Math.cos(Math.PI / 6),
    y: h - g * Math.sin(Math.PI / 6)
  }, G = {
    x: s - g * Math.cos(Math.PI / 6),
    y: h - g * Math.sin(Math.PI / 6)
  }, K = { x: s, y: h };
  return [
    { id: "A", path: X, labelPosition: Q, label: M("A", o, q), value: a.A },
    { id: "B", path: Z, labelPosition: I, label: M("B", o, q), value: a.B },
    { id: "C", path: O, labelPosition: D, label: M("C", o, q), value: a.C },
    { id: "AB", path: L, labelPosition: G, label: M("AB", o, q), value: a.AB },
    { id: "BC", path: P, labelPosition: E, label: M("BC", o, q), value: a.BC },
    { id: "CA", path: H, labelPosition: z, label: M("CA", o, q), value: a.CA },
    { id: "ABC", path: U, labelPosition: K, label: M("ABC", o, q), value: a.ABC }
  ];
}
function le(e, c, f, i, a) {
  const o = a * Math.PI / 180, s = Math.cos(o), h = Math.sin(o), n = e - f * s, l = c - f * h, A = e + f * s, k = c + f * h;
  return `M ${n} ${l} A ${f} ${i} ${a} 1 1 ${A} ${k} A ${f} ${i} ${a} 1 1 ${n} ${l}`;
}
function Fe(e, c, f = {}, i = {}) {
  const a = e / 2, o = c / 2, s = Math.min(e, c) / 400, h = 120 * s, n = 60 * s, l = {
    A: le(a - 64 * s, o + 20 * s, h, n, 50),
    B: le(a + 64 * s, o + 20 * s, h, n, -50),
    C: le(a - 12 * s, o - 20 * s, h, n, 50),
    D: le(a + 12 * s, o - 20 * s, h, n, -50)
  }, A = (v, $) => ({
    x: a + v * s,
    y: o + $ * s
  }), k = [];
  for (const v of me) {
    const $ = v.split(""), y = ["A", "B", "C", "D"].filter((p) => !$.includes(p));
    let x = { x: a, y: o };
    switch (v) {
      case "A":
        x = A(-110, 20);
        break;
      case "B":
        x = A(110, 20);
        break;
      case "C":
        x = A(-50, -80);
        break;
      case "D":
        x = A(50, -80);
        break;
      case "AB":
        x = A(0, 95);
        break;
      case "CD":
        x = A(0, -60);
        break;
      case "AC":
        x = A(-80, -20);
        break;
      case "BD":
        x = A(80, -20);
        break;
      case "AD":
        x = A(-45, 55);
        break;
      case "BC":
        x = A(45, 55);
        break;
      case "ABC":
        x = A(-25, 60);
        break;
      case "ABD":
        x = A(25, 60);
        break;
      case "ACD":
        x = A(-30, -10);
        break;
      case "BCD":
        x = A(30, -10);
        break;
      case "ABCD":
        x = A(0, 42);
        break;
    }
    k.push({
      id: v,
      path: "",
      labelPosition: x,
      label: M(v, i, Me),
      value: f[v] || 0,
      isMasked: !0,
      baseId: $[0],
      clipIds: $.slice(1),
      maskIds: y
    });
  }
  return { regions: k, basePaths: l };
}
function Ve(e) {
  return typeof e == "string" ? ue[e] || ue.classic : { ...ue.classic, ...e };
}
const ze = ({
  setsCount: e = 2,
  data: c,
  theme: f = "classic",
  colors: i,
  width: a = 400,
  height: o = 400,
  radius: s,
  spacing: h,
  fillOpacity: n = 0.65,
  hoverOpacity: l = 0.85,
  strokeWidth: A = 2,
  strokeColor: k,
  hoverStrokeColor: v,
  showLabels: $ = !0,
  showValues: y = !0,
  showTooltip: x = !0,
  valueFormat: p,
  renderLabel: S,
  renderTooltip: _,
  animated: U = !0,
  animationDuration: L = 200,
  fontSize: P = 13,
  labelStyle: H,
  valueStyle: X,
  onRegionClick: Z,
  onRegionHover: O,
  className: w = "",
  style: Q
}) => {
  const I = De(null), D = ne(() => Ve(f), [f]), g = e === 2 || e === 3 || e === 4, [E, z] = $e(null), [G, K] = $e({ x: 0, y: 0 }), { values: R, regionLabels: J } = ne(() => g ? we(c, e) : { values: { A: 0, B: 0, AB: 0 }, regionLabels: {} }, [c, e, g]), t = typeof a == "number" ? a : 400, u = typeof o == "number" ? o : 400, b = ne(() => {
    if (e === 2) {
      const r = R;
      return (r.A || 0) + (r.B || 0) + (r.AB || 0);
    } else if (e === 3) {
      const r = R;
      return (r.A || 0) + (r.B || 0) + (r.C || 0) + (r.AB || 0) + (r.BC || 0) + (r.CA || 0) + (r.ABC || 0);
    } else if (e === 4) {
      const r = R;
      return (r.A || 0) + (r.B || 0) + (r.C || 0) + (r.D || 0) + (r.AB || 0) + (r.AC || 0) + (r.AD || 0) + (r.BC || 0) + (r.BD || 0) + (r.CD || 0) + (r.ABC || 0) + (r.ABD || 0) + (r.ACD || 0) + (r.BCD || 0) + (r.ABCD || 0);
    }
    return 0;
  }, [R, e]), { regions: m, basePaths: Y } = ne(() => e === 2 ? {
    regions: Ne(
      t,
      u,
      s,
      h ?? 0.55,
      R,
      J
    ),
    basePaths: {}
  } : e === 3 ? {
    regions: Ie(
      t,
      u,
      s,
      h ?? 0.5,
      R,
      J
    ),
    basePaths: {}
  } : e === 4 ? Fe(
    t,
    u,
    R,
    J
  ) : { regions: [], basePaths: {} }, [e, t, u, s, h, R, J]), N = ne(() => {
    if (!E || !g) return null;
    const r = b > 0 ? E.value / b * 100 : 0, j = E.id;
    let C = "#cbd5e1";
    if (i) {
      const te = i[j];
      te && (C = te);
    } else
      C = D[j] || "#cbd5e1";
    return {
      id: j,
      label: E.label,
      value: E.value,
      percentage: Math.round(r * 10) / 10,
      color: C
    };
  }, [E, b, D, i, g]);
  if (!g)
    return /* @__PURE__ */ d.jsxs(
      "div",
      {
        className: `react-venn-container react-venn-unsupported ${w}`,
        style: {
          width: typeof a == "number" ? `${a}px` : a,
          height: typeof o == "number" ? `${o}px` : o,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "12px",
          ...Q
        },
        children: [
          /* @__PURE__ */ d.jsxs("svg", { width: "48", height: "48", viewBox: "0 0 48 48", fill: "none", children: [
            /* @__PURE__ */ d.jsx("circle", { cx: "24", cy: "24", r: "22", stroke: "#94a3b8", strokeWidth: "2", strokeDasharray: "4 3" }),
            /* @__PURE__ */ d.jsx("text", { x: "24", y: "29", textAnchor: "middle", fontSize: "20", fill: "#94a3b8", children: "?" })
          ] }),
          /* @__PURE__ */ d.jsxs("p", { className: "react-venn-unsupported-text", children: [
            /* @__PURE__ */ d.jsxs("strong", { children: [
              e,
              "-set"
            ] }),
            " Venn diagrams are not currently supported."
          ] }),
          /* @__PURE__ */ d.jsxs("p", { className: "react-venn-unsupported-sub", children: [
            "Only ",
            /* @__PURE__ */ d.jsx("strong", { children: "2-set" }),
            ", ",
            /* @__PURE__ */ d.jsx("strong", { children: "3-set" }),
            ", and ",
            /* @__PURE__ */ d.jsx("strong", { children: "4-set" }),
            " diagrams are available."
          ] })
        ]
      }
    );
  const B = k ?? D.stroke ?? "#ffffff", F = v ?? D.hoverStroke ?? "#1e293b", ee = (r) => {
    if (i) {
      const C = i[r];
      if (C) return C;
    }
    return D[r] || "#cbd5e1";
  }, re = (r, j) => p ? p(r, j) : String(r), ie = (r) => {
    const j = b > 0 ? r.value / b * 100 : 0;
    return {
      id: r.id,
      label: r.label,
      value: r.value,
      percentage: Math.round(j * 10) / 10,
      color: ee(r.id)
    };
  }, Ce = (r) => {
    if (!I.current) return;
    const j = I.current.getBoundingClientRect();
    K({ x: r.clientX - j.left + 12, y: r.clientY - j.top + 12 });
  }, ke = (r) => {
    z(r), O && O(ie(r));
  }, _e = () => {
    z(null), O && O(null);
  }, Ee = (r) => {
    Z && Z(ie(r));
  }, Se = U ? `fill-opacity ${L}ms ease, stroke ${L}ms ease` : void 0;
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      ref: I,
      className: `react-venn-container ${w}`,
      style: {
        width: typeof a == "number" ? `${a}px` : a,
        height: typeof o == "number" ? `${o}px` : o,
        ...Q
      },
      children: [
        /* @__PURE__ */ d.jsxs(
          "svg",
          {
            className: "react-venn-svg",
            viewBox: `0 0 ${t} ${u}`,
            width: "100%",
            height: "100%",
            children: [
              e === 4 && /* @__PURE__ */ d.jsx("defs", { children: ["A", "B", "C", "D"].map((r) => /* @__PURE__ */ d.jsxs(de.Fragment, { children: [
                /* @__PURE__ */ d.jsx("clipPath", { id: `clip-base-${r}`, children: /* @__PURE__ */ d.jsx("path", { d: Y[r] }) }),
                /* @__PURE__ */ d.jsx("clipPath", { id: `not-${r}`, children: /* @__PURE__ */ d.jsx("path", { d: `M -1000 -1000 H 3000 V 3000 H -1000 Z ${Y[r]}`, clipRule: "evenodd" }) })
              ] }, `clips-${r}`)) }),
              m.map((r) => {
                const j = ee(r.id), C = (E == null ? void 0 : E.id) === r.id, te = r.isMasked && r.baseId ? Y[r.baseId] : r.path;
                let V = /* @__PURE__ */ d.jsx(
                  "path",
                  {
                    d: te,
                    fill: j,
                    fillOpacity: C ? l : n,
                    stroke: C ? F : B,
                    strokeWidth: A,
                    style: { transition: Se },
                    className: "react-venn-region",
                    onMouseEnter: () => ke(r),
                    onMouseLeave: _e,
                    onMouseMove: Ce,
                    onClick: () => Ee(r)
                  }
                );
                return r.isMasked && (r.clipIds && r.clipIds.forEach((W) => {
                  V = /* @__PURE__ */ d.jsx("g", { clipPath: `url(#clip-base-${W})`, children: V }, `clip-${W}`);
                }), r.maskIds && r.maskIds.forEach((W) => {
                  V = /* @__PURE__ */ d.jsx("g", { clipPath: `url(#not-${W})`, children: V }, `mask-${W}`);
                })), /* @__PURE__ */ d.jsx(de.Fragment, { children: V }, r.id);
              }),
              m.map((r) => {
                const j = (E == null ? void 0 : E.id) === r.id, C = r.labelPosition, te = ie(r);
                if (S)
                  return /* @__PURE__ */ d.jsx(
                    "foreignObject",
                    {
                      x: C.x - 50,
                      y: C.y - 20,
                      width: 100,
                      height: 40,
                      style: { overflow: "visible", pointerEvents: "none" },
                      children: S(te)
                    },
                    `label-${r.id}`
                  );
                const V = $ && r.label, W = y && r.value !== void 0;
                if (!V && !W) return null;
                const he = j ? F : D.text ?? "#1e293b", Ae = D.valueText ?? "#475569";
                return /* @__PURE__ */ d.jsx(
                  "g",
                  {
                    className: "react-venn-text-group",
                    children: V && W ? /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
                      /* @__PURE__ */ d.jsx(
                        "text",
                        {
                          x: C.x,
                          y: C.y - 7,
                          className: "react-venn-label",
                          fontSize: P,
                          fill: he,
                          style: H,
                          children: r.label
                        }
                      ),
                      /* @__PURE__ */ d.jsx(
                        "text",
                        {
                          x: C.x,
                          y: C.y + P + 1,
                          className: "react-venn-value",
                          fontSize: P - 1,
                          fill: Ae,
                          style: X,
                          children: re(r.value, r.id)
                        }
                      )
                    ] }) : V ? /* @__PURE__ */ d.jsx(
                      "text",
                      {
                        x: C.x,
                        y: C.y,
                        className: "react-venn-label",
                        fontSize: P,
                        fill: he,
                        style: H,
                        children: r.label
                      }
                    ) : /* @__PURE__ */ d.jsx(
                      "text",
                      {
                        x: C.x,
                        y: C.y,
                        className: "react-venn-value",
                        fontSize: P - 1,
                        fill: Ae,
                        style: X,
                        children: re(r.value, r.id)
                      }
                    )
                  },
                  `text-${r.id}`
                );
              })
            ]
          }
        ),
        x && N && /* @__PURE__ */ d.jsx(
          "div",
          {
            className: "react-venn-tooltip visible",
            style: {
              left: `${G.x}px`,
              top: `${G.y}px`,
              backgroundColor: D.tooltipBg,
              color: D.tooltipText,
              border: `1px solid ${D.tooltipBorder}`
            },
            children: _ ? _(N) : /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
              /* @__PURE__ */ d.jsx("div", { className: "react-venn-tooltip-title", children: N.label }),
              /* @__PURE__ */ d.jsxs("div", { className: "react-venn-tooltip-row", children: [
                /* @__PURE__ */ d.jsx("span", { children: "Value:" }),
                /* @__PURE__ */ d.jsx("span", { className: "react-venn-tooltip-value", children: re(N.value, N.id) })
              ] }),
              /* @__PURE__ */ d.jsxs("div", { className: "react-venn-tooltip-row", children: [
                /* @__PURE__ */ d.jsx("span", { children: "Percentage:" }),
                /* @__PURE__ */ d.jsxs("span", { className: "react-venn-tooltip-percent", children: [
                  N.percentage,
                  "%"
                ] })
              ] })
            ] })
          }
        )
      ]
    }
  );
}, T = {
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
function Be(e) {
  return e.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}
function ye(e) {
  const c = e.sets.map((f) => `'${f}'`).join(", ");
  return `{ name: '${Be(e.name)}', sets: [${c}], value: ${e.value} }`;
}
function Le(e) {
  return e.length === 0 ? "[]" : e.length === 1 ? `[${ye(e[0])}]` : `[
${e.map((c) => `    ${ye(c)}`).join(`,
`)}
  ]`;
}
function Ye(e) {
  return `{{
${Object.entries(e).map(([f, i]) => `    ${f}: '${i}'`).join(`,
`)}
  }}`;
}
function We(e) {
  return e === 2 ? T.spacing2 : T.spacing3;
}
function Ge(e, c = {}) {
  const {
    includeImports: f = !0,
    packageName: i = "react-venn",
    includeStyles: a = !0,
    includeValueFormat: o = !1,
    valueFormatPlaceholder: s = "(v) => /* your formatter */",
    indent: h = "  "
  } = c, n = e.setsCount ?? T.setsCount, l = [];
  n !== T.setsCount && l.push(`setsCount={${n}}`), l.push(`data={${Le(e.data)}}`), e.theme && e.theme !== T.theme && typeof e.theme == "string" && l.push(`theme="${e.theme}"`), e.colors && Object.keys(e.colors).length > 0 && l.push(`colors=${Ye(e.colors)}`), e.width !== void 0 && e.width !== T.width && l.push(typeof e.width == "number" ? `width={${e.width}}` : `width="${e.width}"`), e.height !== void 0 && e.height !== T.height && l.push(typeof e.height == "number" ? `height={${e.height}}` : `height="${e.height}"`), e.radius !== void 0 && l.push(`radius={${e.radius}}`), e.spacing !== void 0 && e.spacing !== We(n) && l.push(`spacing={${e.spacing.toFixed(2)}}`), e.strokeWidth !== void 0 && e.strokeWidth !== T.strokeWidth && l.push(`strokeWidth={${e.strokeWidth}}`), e.fillOpacity !== void 0 && e.fillOpacity !== T.fillOpacity && l.push(`fillOpacity={${e.fillOpacity.toFixed(2)}}`), e.hoverOpacity !== void 0 && e.hoverOpacity !== T.hoverOpacity && l.push(`hoverOpacity={${e.hoverOpacity.toFixed(2)}}`), e.fontSize !== void 0 && e.fontSize !== T.fontSize && l.push(`fontSize={${e.fontSize}}`), e.strokeColor !== void 0 && e.strokeColor !== T.strokeColor && l.push(`strokeColor="${e.strokeColor}"`), e.hoverStrokeColor !== void 0 && e.hoverStrokeColor !== T.hoverStrokeColor && l.push(`hoverStrokeColor="${e.hoverStrokeColor}"`), e.showLabels === !1 && l.push("showLabels={false}"), e.showValues === !1 && l.push("showValues={false}"), e.showTooltip === !1 && l.push("showTooltip={false}"), e.animated === !1 && l.push("animated={false}"), e.animationDuration !== void 0 && e.animationDuration !== T.animationDuration && l.push(`animationDuration={${e.animationDuration}}`), e.className && l.push(`className="${Be(e.className)}"`), o && l.push(`valueFormat={${s}}`);
  const A = `<VennDiagram
${l.map((v) => `${h}${v}`).join(`
`)}
/>`;
  if (!f) return A;
  const k = [`import { VennDiagram } from '${i}';`];
  return a && k.push(`import '${i}/style.css';`), `${k.join(`
`)}

${A}`;
}
export {
  ue as THEMES,
  T as VENN_DIAGRAM_DEFAULTS,
  ze as VennDiagram,
  Ge as formatVennDiagramCode,
  Ne as get2SetVennPaths,
  Ie as get3SetVennPaths,
  we as parseVennDataItems,
  Oe as setsToRegionId
};
