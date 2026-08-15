import he, { useRef as Pe, useMemo as oe, useState as $e } from "react";
var ue = { exports: {} }, le = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var De;
function je() {
  if (De) return le;
  De = 1;
  var e = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function A(u, a, o) {
    var s = null;
    if (o !== void 0 && (s = "" + o), a.key !== void 0 && (s = "" + a.key), "key" in a) {
      o = {};
      for (var d in a)
        d !== "key" && (o[d] = a[d]);
    } else o = a;
    return a = o.ref, {
      $$typeof: e,
      type: u,
      key: s,
      ref: a !== void 0 ? a : null,
      props: o
    };
  }
  return le.Fragment = i, le.jsx = A, le.jsxs = A, le;
}
var ie = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xe;
function Te() {
  return xe || (xe = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(n) {
      if (n == null) return null;
      if (typeof n == "function")
        return n.$$typeof === ee ? null : n.displayName || n.name || null;
      if (typeof n == "string") return n;
      switch (n) {
        case x:
          return "Fragment";
        case y:
          return "Profiler";
        case v:
          return "StrictMode";
        case Z:
          return "Suspense";
        case Q:
          return "SuspenseList";
        case F:
          return "Activity";
      }
      if (typeof n == "object")
        switch (typeof n.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), n.$$typeof) {
          case c:
            return "Portal";
          case O:
            return n.displayName || "Context";
          case k:
            return (n._context.displayName || "Context") + ".Consumer";
          case N:
            var B = n.render;
            return n = n.displayName, n || (n = B.displayName || B.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
          case K:
            return B = n.displayName || null, B !== null ? B : e(n.type) || "Memo";
          case V:
            B = n._payload, n = n._init;
            try {
              return e(n(B));
            } catch {
            }
        }
      return null;
    }
    function i(n) {
      return "" + n;
    }
    function A(n) {
      try {
        i(n);
        var B = !1;
      } catch {
        B = !0;
      }
      if (B) {
        B = console;
        var E = B.error, m = typeof Symbol == "function" && Symbol.toStringTag && n[Symbol.toStringTag] || n.constructor.name || "Object";
        return E.call(
          B,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          m
        ), i(n);
      }
    }
    function u(n) {
      if (n === x) return "<>";
      if (typeof n == "object" && n !== null && n.$$typeof === V)
        return "<...>";
      try {
        var B = e(n);
        return B ? "<" + B + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function a() {
      var n = L.A;
      return n === null ? null : n.getOwner();
    }
    function o() {
      return Error("react-stack-top-frame");
    }
    function s(n) {
      if (_.call(n, "key")) {
        var B = Object.getOwnPropertyDescriptor(n, "key").get;
        if (B && B.isReactWarning) return !1;
      }
      return n.key !== void 0;
    }
    function d(n, B) {
      function E() {
        J || (J = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          B
        ));
      }
      E.isReactWarning = !0, Object.defineProperty(n, "key", {
        get: E,
        configurable: !0
      });
    }
    function r() {
      var n = e(this.type);
      return q[n] || (q[n] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), n = this.props.ref, n !== void 0 ? n : null;
    }
    function l(n, B, E, m, Y, U) {
      var b = E.ref;
      return n = {
        $$typeof: f,
        type: n,
        key: B,
        props: E,
        _owner: m
      }, (b !== void 0 ? b : null) !== null ? Object.defineProperty(n, "ref", {
        enumerable: !1,
        get: r
      }) : Object.defineProperty(n, "ref", { enumerable: !1, value: null }), n._store = {}, Object.defineProperty(n._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(n, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(n, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: Y
      }), Object.defineProperty(n, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: U
      }), Object.freeze && (Object.freeze(n.props), Object.freeze(n)), n;
    }
    function C(n, B, E, m, Y, U) {
      var b = B.children;
      if (b !== void 0)
        if (m)
          if (P(b)) {
            for (m = 0; m < b.length; m++)
              p(b[m]);
            Object.freeze && Object.freeze(b);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else p(b);
      if (_.call(B, "key")) {
        b = e(n);
        var z = Object.keys(B).filter(function(ae) {
          return ae !== "key";
        });
        m = 0 < z.length ? "{key: someKey, " + z.join(": ..., ") + ": ...}" : "{key: someKey}", W[b + m] || (z = 0 < z.length ? "{" + z.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          m,
          b,
          z,
          b
        ), W[b + m] = !0);
      }
      if (b = null, E !== void 0 && (A(E), b = "" + E), s(B) && (A(B.key), b = "" + B.key), "key" in B) {
        E = {};
        for (var ne in B)
          ne !== "key" && (E[ne] = B[ne]);
      } else E = B;
      return b && d(
        E,
        typeof n == "function" ? n.displayName || n.name || "Unknown" : n
      ), l(
        n,
        b,
        E,
        a(),
        Y,
        U
      );
    }
    function p(n) {
      D(n) ? n._store && (n._store.validated = 1) : typeof n == "object" && n !== null && n.$$typeof === V && (n._payload.status === "fulfilled" ? D(n._payload.value) && n._payload.value._store && (n._payload.value._store.validated = 1) : n._store && (n._store.validated = 1));
    }
    function D(n) {
      return typeof n == "object" && n !== null && n.$$typeof === f;
    }
    var $ = he, f = Symbol.for("react.transitional.element"), c = Symbol.for("react.portal"), x = Symbol.for("react.fragment"), v = Symbol.for("react.strict_mode"), y = Symbol.for("react.profiler"), k = Symbol.for("react.consumer"), O = Symbol.for("react.context"), N = Symbol.for("react.forward_ref"), Z = Symbol.for("react.suspense"), Q = Symbol.for("react.suspense_list"), K = Symbol.for("react.memo"), V = Symbol.for("react.lazy"), F = Symbol.for("react.activity"), ee = Symbol.for("react.client.reference"), L = $.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, _ = Object.prototype.hasOwnProperty, P = Array.isArray, g = console.createTask ? console.createTask : function() {
      return null;
    };
    $ = {
      react_stack_bottom_frame: function(n) {
        return n();
      }
    };
    var J, q = {}, te = $.react_stack_bottom_frame.bind(
      $,
      o
    )(), j = g(u(o)), W = {};
    ie.Fragment = x, ie.jsx = function(n, B, E) {
      var m = 1e4 > L.recentlyCreatedOwnerStacks++;
      return C(
        n,
        B,
        E,
        !1,
        m ? Error("react-stack-top-frame") : te,
        m ? g(u(n)) : j
      );
    }, ie.jsxs = function(n, B, E) {
      var m = 1e4 > L.recentlyCreatedOwnerStacks++;
      return C(
        n,
        B,
        E,
        !0,
        m ? Error("react-stack-top-frame") : te,
        m ? g(u(n)) : j
      );
    };
  })()), ie;
}
var Ee;
function Re() {
  return Ee || (Ee = 1, process.env.NODE_ENV === "production" ? ue.exports = je() : ue.exports = Te()), ue.exports;
}
var h = Re();
const Ie = ["A", "B", "AB"], Oe = ["A", "B", "C", "AB", "BC", "CA", "ABC"], be = [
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
], pe = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "AB",
  "AC",
  "AD",
  "AE",
  "BC",
  "BD",
  "BE",
  "CD",
  "CE",
  "DE",
  "ABC",
  "ABD",
  "ABE",
  "ACD",
  "ACE",
  "ADE",
  "BCD",
  "BCE",
  "BDE",
  "CDE",
  "ABCD",
  "ABCE",
  "ABDE",
  "ACDE",
  "BCDE",
  "ABCDE"
], Ae = {
  A: "Set A",
  B: "Set B",
  AB: "Set A & Set B"
}, X = {
  A: "Set A",
  B: "Set B",
  C: "Set C",
  AB: "Set A & Set B",
  BC: "Set B & Set C",
  CA: "Set C & Set A",
  ABC: "Set A & Set B & Set C"
}, Ne = {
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
}, we = {
  A: "Set A",
  B: "Set B",
  C: "Set C",
  D: "Set D",
  E: "Set E",
  AB: "A & B",
  AC: "A & C",
  AD: "A & D",
  AE: "A & E",
  BC: "B & C",
  BD: "B & D",
  BE: "B & E",
  CD: "C & D",
  CE: "C & E",
  DE: "D & E",
  ABC: "A & B & C",
  ABD: "A & B & D",
  ABE: "A & B & E",
  ACD: "A & C & D",
  ACE: "A & C & E",
  ADE: "A & D & E",
  BCD: "B & C & D",
  BCE: "B & C & E",
  BDE: "B & D & E",
  CDE: "C & D & E",
  ABCD: "A & B & C & D",
  ABCE: "A & B & C & E",
  ABDE: "A & B & D & E",
  ACDE: "A & C & D & E",
  BCDE: "B & C & D & E",
  ABCDE: "A & B & C & D & E"
};
function Ve(e) {
  return [...e].sort().join("");
}
function Fe(e, i) {
  const A = i === 2 ? Ie : i === 3 ? Oe : i === 4 ? be : pe;
  let u;
  i === 2 ? u = { A: 0, B: 0, AB: 0 } : i === 3 ? u = { A: 0, B: 0, C: 0, AB: 0, BC: 0, CA: 0, ABC: 0 } : i === 4 ? u = {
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
  } : u = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    E: 0,
    AB: 0,
    AC: 0,
    AD: 0,
    AE: 0,
    BC: 0,
    BD: 0,
    BE: 0,
    CD: 0,
    CE: 0,
    DE: 0,
    ABC: 0,
    ABD: 0,
    ABE: 0,
    ACD: 0,
    ACE: 0,
    ADE: 0,
    BCD: 0,
    BCE: 0,
    BDE: 0,
    CDE: 0,
    ABCD: 0,
    ABCE: 0,
    ABDE: 0,
    ACDE: 0,
    BCDE: 0,
    ABCDE: 0
  };
  const a = {};
  for (const o of e) {
    let s = Ve(o.sets);
    i === 3 && s === "AC" && (s = "CA"), A.includes(s) && (u[s] = o.value, a[s] = o.name);
  }
  return { values: u, regionLabels: a };
}
function I(e, i, A) {
  return i[e] ?? A[e] ?? e;
}
const de = {
  classic: {
    A: "#3b82f6",
    // blue
    B: "#ef4444",
    // red
    C: "#eab308",
    // yellow
    D: "#a855f7",
    // purple
    E: "#14b8a6",
    // teal
    AB: "#8b5cf6",
    // violet
    BC: "#f97316",
    // orange
    CA: "#10b981",
    // emerald
    ABC: "#a16207",
    // warm amber for the three-way overlap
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
function ve(e, i) {
  const A = i.x - e.x, u = i.y - e.y, a = Math.hypot(A, u);
  if (a > e.r + i.r || a < Math.abs(e.r - i.r) || a === 0)
    return null;
  const o = (e.r * e.r - i.r * i.r + a * a) / (2 * a), s = Math.sqrt(Math.max(0, e.r * e.r - o * o)), d = e.x + o * A / a, r = e.y + o * u / a, l = -(u * s) / a, C = A * s / a;
  return {
    p1: { x: d + l, y: r + C },
    p2: { x: d - l, y: r - C }
  };
}
function Be(e, i, A) {
  const u = ve(e, i);
  if (!u)
    return { inner: { x: e.x, y: e.y }, outer: { x: i.x, y: i.y } };
  const a = Math.hypot(u.p1.x - A.x, u.p1.y - A.y), o = Math.hypot(u.p2.x - A.x, u.p2.y - A.y);
  return a < o ? { inner: u.p1, outer: u.p2 } : { inner: u.p2, outer: u.p1 };
}
function Le(e, i, A, u = 0.55, a = { A: 0, B: 0, AB: 0 }, o = {}) {
  const s = e / 2, d = i / 2, r = A || Math.min(e, i) * 0.28, l = 2 * r * u, C = { x: s - l / 2, y: d, r }, p = { x: s + l / 2, y: d, r }, D = ve(C, p);
  if (!D)
    return [];
  const $ = D.p1.y < D.p2.y ? D.p1 : D.p2, f = D.p1.y < D.p2.y ? D.p2 : D.p1, c = `M ${f.x} ${f.y} A ${r} ${r} 0 1 1 ${$.x} ${$.y} A ${r} ${r} 0 0 0 ${f.x} ${f.y}`, x = `M ${$.x} ${$.y} A ${r} ${r} 0 1 1 ${f.x} ${f.y} A ${r} ${r} 0 0 0 ${$.x} ${$.y}`, v = `M ${$.x} ${$.y} A ${r} ${r} 0 0 1 ${f.x} ${f.y} A ${r} ${r} 0 0 1 ${$.x} ${$.y}`, y = l * 0.75, k = { x: s - y, y: d }, O = { x: s + y, y: d }, N = { x: s, y: d };
  return [
    { id: "A", path: c, labelPosition: k, label: I("A", o, Ae), value: a.A },
    { id: "B", path: x, labelPosition: O, label: I("B", o, Ae), value: a.B },
    { id: "AB", path: v, labelPosition: N, label: I("AB", o, Ae), value: a.AB }
  ];
}
function We(e, i, A, u = 0.5, a = { A: 0, B: 0, C: 0, AB: 0, BC: 0, CA: 0, ABC: 0 }, o = {}) {
  const s = e / 2, d = i / 2, r = A || Math.min(e, i) * 0.25, l = r * u, C = { x: s, y: d - l, r }, p = { x: s - l * Math.cos(Math.PI / 6), y: d + l * Math.sin(Math.PI / 6), r }, D = { x: s + l * Math.cos(Math.PI / 6), y: d + l * Math.sin(Math.PI / 6), r }, { inner: $, outer: f } = Be(C, p, D), { inner: c, outer: x } = Be(p, D, C), { inner: v, outer: y } = Be(D, C, p), k = `M ${v.x} ${v.y} A ${r} ${r} 0 0 1 ${$.x} ${$.y} A ${r} ${r} 0 0 0 ${c.x} ${c.y} A ${r} ${r} 0 0 0 ${v.x} ${v.y}`, O = `M ${f.x} ${f.y} A ${r} ${r} 0 0 1 ${v.x} ${v.y} A ${r} ${r} 0 0 1 ${c.x} ${c.y} A ${r} ${r} 0 0 0 ${f.x} ${f.y}`, N = `M ${x.x} ${x.y} A ${r} ${r} 0 0 0 ${$.x} ${$.y} A ${r} ${r} 0 0 1 ${v.x} ${v.y} A ${r} ${r} 0 0 0 ${x.x} ${x.y}`, Z = `M ${y.x} ${y.y} A ${r} ${r} 0 0 0 ${c.x} ${c.y} A ${r} ${r} 0 0 1 ${$.x} ${$.y} A ${r} ${r} 0 0 0 ${y.x} ${y.y}`, Q = `M ${f.x} ${f.y} A ${r} ${r} 0 1 1 ${y.x} ${y.y} A ${r} ${r} 0 0 0 ${c.x} ${c.y} A ${r} ${r} 0 0 0 ${f.x} ${f.y}`, K = `M ${x.x} ${x.y} A ${r} ${r} 0 1 1 ${f.x} ${f.y} A ${r} ${r} 0 0 0 ${v.x} ${v.y} A ${r} ${r} 0 0 0 ${x.x} ${x.y}`, V = `M ${y.x} ${y.y} A ${r} ${r} 0 1 1 ${x.x} ${x.y} A ${r} ${r} 0 0 0 ${$.x} ${$.y} A ${r} ${r} 0 0 0 ${y.x} ${y.y}`, F = l * 1.5 + r * 0.2, ee = { x: s, y: d - F }, L = {
    x: s - F * Math.cos(Math.PI / 6),
    y: d + F * Math.sin(Math.PI / 6)
  }, _ = {
    x: s + F * Math.cos(Math.PI / 6),
    y: d + F * Math.sin(Math.PI / 6)
  }, P = l * 1.43, g = { x: s, y: d + P }, J = {
    x: s + P * Math.cos(Math.PI / 6),
    y: d - P * Math.sin(Math.PI / 6)
  }, q = {
    x: s - P * Math.cos(Math.PI / 6),
    y: d - P * Math.sin(Math.PI / 6)
  }, te = { x: s, y: d };
  return [
    { id: "A", path: Q, labelPosition: ee, label: I("A", o, X), value: a.A },
    { id: "B", path: K, labelPosition: L, label: I("B", o, X), value: a.B },
    { id: "C", path: V, labelPosition: _, label: I("C", o, X), value: a.C },
    { id: "AB", path: O, labelPosition: q, label: I("AB", o, X), value: a.AB },
    { id: "BC", path: N, labelPosition: g, label: I("BC", o, X), value: a.BC },
    { id: "CA", path: Z, labelPosition: J, label: I("CA", o, X), value: a.CA },
    { id: "ABC", path: k, labelPosition: te, label: I("ABC", o, X), value: a.ABC }
  ];
}
function Ye(e, i, A, u = 0.5, a = { A: 0, B: 0, C: 0, AB: 0, BC: 0, CA: 0, ABC: 0 }, o = {}) {
  const s = e / 2, d = i / 2, r = A || Math.min(e, i) * 0.25, l = r * u, C = {
    A: { x: s, y: d - l, r },
    B: { x: s - l * Math.cos(Math.PI / 6), y: d + l * Math.sin(Math.PI / 6), r },
    C: { x: s + l * Math.cos(Math.PI / 6), y: d + l * Math.sin(Math.PI / 6), r }
  }, p = (f) => `M ${f.x - f.r} ${f.y} A ${f.r} ${f.r} 0 1 0 ${f.x + f.r} ${f.y} A ${f.r} ${f.r} 0 1 0 ${f.x - f.r} ${f.y}`, D = Object.fromEntries(
    Object.entries(C).map(([f, c]) => [f, p(c)])
  ), $ = ["A", "B", "C"];
  return {
    basePaths: D,
    regions: We(e, i, A, u, a, o).map((f) => {
      const c = f.id.split("");
      return {
        ...f,
        path: "",
        isMasked: !0,
        baseId: c[0],
        clipIds: c.slice(1),
        maskIds: $.filter((x) => !c.includes(x))
      };
    })
  };
}
function ce(e, i, A, u, a) {
  const o = a * Math.PI / 180, s = Math.cos(o), d = Math.sin(o), r = e - A * s, l = i - A * d, C = e + A * s, p = i + A * d;
  return `M ${r} ${l} A ${A} ${u} ${a} 1 1 ${C} ${p} A ${A} ${u} ${a} 1 1 ${r} ${l}`;
}
function Ue(e, i, A = {}, u = {}) {
  const a = e / 2, o = i / 2, s = Math.min(e, i) / 400, d = 120 * s, r = 60 * s, l = {
    A: ce(a - 64 * s, o + 20 * s, d, r, 50),
    B: ce(a + 64 * s, o + 20 * s, d, r, -50),
    C: ce(a - 12 * s, o - 20 * s, d, r, 50),
    D: ce(a + 12 * s, o - 20 * s, d, r, -50)
  }, C = (D, $) => ({
    x: a + D * s,
    y: o + $ * s
  }), p = [];
  for (const D of be) {
    const $ = D.split(""), f = ["A", "B", "C", "D"].filter((x) => !$.includes(x));
    let c = { x: a, y: o };
    switch (D) {
      case "A":
        c = C(-110, 20);
        break;
      case "B":
        c = C(110, 20);
        break;
      case "C":
        c = C(-50, -80);
        break;
      case "D":
        c = C(50, -80);
        break;
      case "AB":
        c = C(0, 95);
        break;
      case "CD":
        c = C(0, -60);
        break;
      case "AC":
        c = C(-80, -20);
        break;
      case "BD":
        c = C(80, -20);
        break;
      case "AD":
        c = C(-45, 55);
        break;
      case "BC":
        c = C(45, 55);
        break;
      case "ABC":
        c = C(-25, 60);
        break;
      case "ABD":
        c = C(25, 60);
        break;
      case "ACD":
        c = C(-30, -10);
        break;
      case "BCD":
        c = C(30, -10);
        break;
      case "ABCD":
        c = C(0, 42);
        break;
    }
    p.push({
      id: D,
      path: "",
      labelPosition: c,
      label: I(D, u, Ne),
      value: A[D] || 0,
      isMasked: !0,
      baseId: $[0],
      clipIds: $.slice(1),
      maskIds: f
    });
  }
  return { regions: p, basePaths: l };
}
function ze(e, i, A = {}, u = {}) {
  const a = e / 2, o = i / 2, s = Math.min(e, i) / 400, d = 150 * s, r = 80 * s, l = 35 * s, C = -15, p = {}, D = ["A", "B", "C", "D", "E"];
  for (let c = 0; c < 5; c++) {
    const x = -Math.PI / 2 + c * 2 * Math.PI / 5, v = -90 + c * 72, y = a + l * Math.cos(x), k = o + l * Math.sin(x);
    p[D[c]] = ce(y, k, d, r, v + C);
  }
  const $ = (c) => {
    const x = {
      A: { dist: 136, angleDeg: -100.6 },
      B: { dist: 136.1, angleDeg: -28.6 },
      AD: { dist: 101.3, angleDeg: -86.9 },
      AB: { dist: 107.9, angleDeg: -55.1 },
      ABD: { dist: 96.6, angleDeg: -65 },
      AE: { dist: 108.4, angleDeg: -127.6 },
      ADE: { dist: 87.8, angleDeg: -102.7 },
      E: { dist: 136.1, angleDeg: -172.6 },
      ABDE: { dist: 76.4, angleDeg: -59.4 },
      ACE: { dist: 96.6, angleDeg: -137 },
      ACDE: { dist: 76.4, angleDeg: -131.4 },
      ABCDE: { dist: 0, angleDeg: -147.2 },
      CE: { dist: 101.3, angleDeg: -159 },
      ABE: { dist: 87.7, angleDeg: -30.7 },
      BE: { dist: 101.4, angleDeg: -15 },
      ABCE: { dist: 76.4, angleDeg: 12.5 },
      CDE: { dist: 87.8, angleDeg: -174.9 },
      BCE: { dist: 96.6, angleDeg: 6.9 },
      BCDE: { dist: 76.3, angleDeg: 156.5 },
      DE: { dist: 107.8, angleDeg: 160.7 },
      BC: { dist: 107.8, angleDeg: 16.7 },
      BDE: { dist: 96.4, angleDeg: 150.9 },
      C: { dist: 136, angleDeg: 43.4 },
      ABC: { dist: 87.7, angleDeg: 41.5 },
      D: { dist: 136, angleDeg: 115.4 },
      AC: { dist: 101.3, angleDeg: 57 },
      BD: { dist: 101.4, angleDeg: 128.9 },
      ABCD: { dist: 76.4, angleDeg: 84.8 },
      BCD: { dist: 87.6, angleDeg: 113.7 },
      ACD: { dist: 96.5, angleDeg: 78.8 },
      CD: { dist: 107.8, angleDeg: 88.7 }
    }, v = [...c].sort().join(""), y = x[v];
    if (y) {
      let k = y.dist;
      c.length === 4 ? k += 0 : c.length === 3 ? k += 12 : c.length === 2 ? k += 20 : c.length === 1 && (k += 25);
      const O = y.angleDeg * Math.PI / 180;
      return {
        x: a + k * s * Math.cos(O),
        y: o + k * s * Math.sin(O)
      };
    }
    return { x: a, y: o };
  }, f = [];
  for (const c of pe) {
    const x = c.split(""), v = D.filter((y) => !x.includes(y));
    f.push({
      id: c,
      path: "",
      labelPosition: $(x),
      label: I(c, u, we),
      value: A[c] || 0,
      isMasked: !0,
      baseId: x[0],
      clipIds: x.slice(1),
      maskIds: v
    });
  }
  return { regions: f, basePaths: p };
}
function Ge(e) {
  return typeof e == "string" ? de[e] || de.classic : { ...de.classic, ...e };
}
const Ze = ({
  setsCount: e = 2,
  data: i,
  theme: A = "classic",
  colors: u,
  width: a = 400,
  height: o = 400,
  radius: s,
  spacing: d,
  fillOpacity: r = 0.65,
  hoverOpacity: l = 0.85,
  strokeWidth: C = 2,
  strokeColor: p,
  hoverStrokeColor: D,
  showLabels: $ = !0,
  showValues: f = !0,
  showTooltip: c = !0,
  valueFormat: x,
  renderLabel: v,
  renderTooltip: y,
  animated: k = !0,
  animationDuration: O = 200,
  fontSize: N = 13,
  labelStyle: Z,
  valueStyle: Q,
  onRegionClick: K,
  onRegionHover: V,
  className: F = "",
  style: ee
}) => {
  const L = Pe(null), _ = oe(() => Ge(A), [A]), P = e === 2 || e === 3 || e === 4 || e === 5, [g, J] = $e(null), [q, te] = $e({ x: 0, y: 0 }), { values: j, regionLabels: W } = oe(() => P ? Fe(i, e) : { values: { A: 0, B: 0, AB: 0 }, regionLabels: {} }, [i, e, P]), n = typeof a == "number" ? a : 400, B = typeof o == "number" ? o : 400, E = oe(() => {
    if (e === 2) {
      const t = j;
      return (t.A || 0) + (t.B || 0) + (t.AB || 0);
    } else if (e === 3) {
      const t = j;
      return (t.A || 0) + (t.B || 0) + (t.C || 0) + (t.AB || 0) + (t.BC || 0) + (t.CA || 0) + (t.ABC || 0);
    } else if (e === 4) {
      const t = j;
      return (t.A || 0) + (t.B || 0) + (t.C || 0) + (t.D || 0) + (t.AB || 0) + (t.AC || 0) + (t.AD || 0) + (t.BC || 0) + (t.BD || 0) + (t.CD || 0) + (t.ABC || 0) + (t.ABD || 0) + (t.ACD || 0) + (t.BCD || 0) + (t.ABCD || 0);
    } else if (e === 5) {
      const t = j;
      return (t.A || 0) + (t.B || 0) + (t.C || 0) + (t.D || 0) + (t.E || 0) + (t.AB || 0) + (t.AC || 0) + (t.AD || 0) + (t.AE || 0) + (t.BC || 0) + (t.BD || 0) + (t.BE || 0) + (t.CD || 0) + (t.CE || 0) + (t.DE || 0) + (t.ABC || 0) + (t.ABD || 0) + (t.ABE || 0) + (t.ACD || 0) + (t.ACE || 0) + (t.ADE || 0) + (t.BCD || 0) + (t.BCE || 0) + (t.BDE || 0) + (t.CDE || 0) + (t.ABCD || 0) + (t.ABCE || 0) + (t.ABDE || 0) + (t.ACDE || 0) + (t.BCDE || 0) + (t.ABCDE || 0);
    }
    return 0;
  }, [j, e]), { regions: m, basePaths: Y } = oe(() => e === 2 ? {
    regions: Le(
      n,
      B,
      s,
      d ?? 0.55,
      j,
      W
    ),
    basePaths: {}
  } : e === 3 ? Ye(
    n,
    B,
    s,
    d ?? 0.5,
    j,
    W
  ) : e === 4 ? Ue(
    n,
    B,
    j,
    W
  ) : e === 5 ? ze(
    n,
    B,
    j,
    W
  ) : { regions: [], basePaths: {} }, [e, n, B, s, d, j, W]), U = (t) => {
    const T = u == null ? void 0 : u[t];
    if (T) return T;
    const S = t.split(""), re = _[t];
    if (re) return re;
    if (S.length > 1) {
      let R = 0, w = 0, se = 0, G = 0;
      if (S.forEach((Ce) => {
        const H = (u == null ? void 0 : u[Ce]) ?? _[Ce];
        H != null && H.startsWith("#") && H.length === 7 && (R += parseInt(H.slice(1, 3), 16), w += parseInt(H.slice(3, 5), 16), se += parseInt(H.slice(5, 7), 16), G++);
      }), G > 0)
        return `rgb(${Math.round(R / G)}, ${Math.round(w / G)}, ${Math.round(se / G)})`;
    }
    return "#cbd5e1";
  }, b = oe(() => {
    if (!g || !P) return null;
    const t = E > 0 ? g.value / E * 100 : 0;
    return {
      id: g.id,
      label: g.label,
      value: g.value,
      percentage: Math.round(t * 10) / 10,
      color: U(g.id)
    };
  }, [g, E, P, U]);
  if (!P)
    return /* @__PURE__ */ h.jsxs(
      "div",
      {
        className: `react-venn-container react-venn-unsupported ${F}`,
        style: {
          width: typeof a == "number" ? `${a}px` : a,
          height: typeof o == "number" ? `${o}px` : o,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "12px",
          ...ee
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
            ", ",
            /* @__PURE__ */ h.jsx("strong", { children: "3-set" }),
            ", ",
            /* @__PURE__ */ h.jsx("strong", { children: "4-set" }),
            ", and ",
            /* @__PURE__ */ h.jsx("strong", { children: "5-set" }),
            " diagrams are available."
          ] })
        ]
      }
    );
  const z = p ?? _.stroke ?? "#ffffff", ne = D ?? _.hoverStroke ?? "#1e293b", ae = (t, T) => x ? x(t, T) : String(t), fe = (t) => {
    const T = E > 0 ? t.value / E * 100 : 0;
    return {
      id: t.id,
      label: t.label,
      value: t.value,
      percentage: Math.round(T * 10) / 10,
      color: U(t.id)
    };
  }, ge = (t) => {
    if (!L.current) return;
    const T = L.current.getBoundingClientRect();
    te({ x: t.clientX - T.left + 12, y: t.clientY - T.top + 12 });
  }, ke = (t) => {
    J(t), V && V(fe(t));
  }, Se = () => {
    J(null), V && V(null);
  }, _e = (t) => {
    K && K(fe(t));
  }, Me = k ? `fill-opacity ${O}ms ease, stroke ${O}ms ease` : void 0;
  return /* @__PURE__ */ h.jsxs(
    "div",
    {
      ref: L,
      className: `react-venn-container ${F}`,
      style: {
        width: typeof a == "number" ? `${a}px` : a,
        height: typeof o == "number" ? `${o}px` : o,
        ...ee
      },
      children: [
        /* @__PURE__ */ h.jsxs(
          "svg",
          {
            className: "react-venn-svg",
            viewBox: `0 0 ${n} ${B}`,
            width: "100%",
            height: "100%",
            children: [
              (e === 3 || e === 4 || e === 5) && /* @__PURE__ */ h.jsx("defs", { children: (e === 5 ? ["A", "B", "C", "D", "E"] : e === 4 ? ["A", "B", "C", "D"] : ["A", "B", "C"]).map((t) => /* @__PURE__ */ h.jsxs(he.Fragment, { children: [
                /* @__PURE__ */ h.jsx("clipPath", { id: `clip-base-${t}`, children: /* @__PURE__ */ h.jsx("path", { d: Y[t] }) }),
                /* @__PURE__ */ h.jsx("clipPath", { id: `not-${t}`, children: /* @__PURE__ */ h.jsx("path", { d: `M -1000 -1000 H 3000 V 3000 H -1000 Z ${Y[t]}`, clipRule: "evenodd" }) })
              ] }, `clips-${t}`)) }),
              m.map((t) => {
                const T = U(t.id), S = (g == null ? void 0 : g.id) === t.id, re = t.isMasked && t.baseId ? Y[t.baseId] : t.path;
                let R = /* @__PURE__ */ h.jsx(
                  "path",
                  {
                    d: re,
                    fill: T,
                    fillOpacity: S ? l : r,
                    stroke: S ? ne : z,
                    strokeWidth: C,
                    style: { transition: Me },
                    className: "react-venn-region",
                    onMouseEnter: () => ke(t),
                    onMouseLeave: Se,
                    onMouseMove: ge,
                    onClick: () => _e(t)
                  }
                );
                return t.isMasked && (t.clipIds && t.clipIds.forEach((w) => {
                  R = /* @__PURE__ */ h.jsx("g", { clipPath: `url(#clip-base-${w})`, children: R }, `clip-${w}`);
                }), t.maskIds && t.maskIds.forEach((w) => {
                  R = /* @__PURE__ */ h.jsx("g", { clipPath: `url(#not-${w})`, children: R }, `mask-${w}`);
                })), /* @__PURE__ */ h.jsx(he.Fragment, { children: R }, t.id);
              }),
              m.map((t) => {
                const T = (g == null ? void 0 : g.id) === t.id, S = t.labelPosition, re = fe(t);
                if (v)
                  return /* @__PURE__ */ h.jsx(
                    "foreignObject",
                    {
                      x: S.x - 50,
                      y: S.y - 20,
                      width: 100,
                      height: 40,
                      style: { overflow: "visible", pointerEvents: "none" },
                      children: v(re)
                    },
                    `label-${t.id}`
                  );
                const R = $ && t.label, w = f && t.value !== void 0;
                if (!R && !w) return null;
                const se = T ? ne : _.text ?? "#1e293b", G = _.valueText ?? "#475569";
                return /* @__PURE__ */ h.jsx(
                  "g",
                  {
                    className: "react-venn-text-group",
                    children: R && w ? /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
                      /* @__PURE__ */ h.jsx(
                        "text",
                        {
                          x: S.x,
                          y: S.y - 7,
                          className: "react-venn-label",
                          fontSize: N,
                          fill: se,
                          style: Z,
                          children: t.label
                        }
                      ),
                      /* @__PURE__ */ h.jsx(
                        "text",
                        {
                          x: S.x,
                          y: S.y + N + 1,
                          className: "react-venn-value",
                          fontSize: N - 1,
                          fill: G,
                          style: Q,
                          children: ae(t.value, t.id)
                        }
                      )
                    ] }) : R ? /* @__PURE__ */ h.jsx(
                      "text",
                      {
                        x: S.x,
                        y: S.y,
                        className: "react-venn-label",
                        fontSize: N,
                        fill: se,
                        style: Z,
                        children: t.label
                      }
                    ) : /* @__PURE__ */ h.jsx(
                      "text",
                      {
                        x: S.x,
                        y: S.y,
                        className: "react-venn-value",
                        fontSize: N - 1,
                        fill: G,
                        style: Q,
                        children: ae(t.value, t.id)
                      }
                    )
                  },
                  `text-${t.id}`
                );
              })
            ]
          }
        ),
        c && b && /* @__PURE__ */ h.jsx(
          "div",
          {
            className: "react-venn-tooltip visible",
            style: {
              left: `${q.x}px`,
              top: `${q.y}px`,
              backgroundColor: _.tooltipBg,
              color: _.tooltipText,
              border: `1px solid ${_.tooltipBorder}`
            },
            children: y ? y(b) : /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
              /* @__PURE__ */ h.jsx("div", { className: "react-venn-tooltip-title", children: b.label }),
              /* @__PURE__ */ h.jsxs("div", { className: "react-venn-tooltip-row", children: [
                /* @__PURE__ */ h.jsx("span", { children: "Value:" }),
                /* @__PURE__ */ h.jsx("span", { className: "react-venn-tooltip-value", children: ae(b.value, b.id) })
              ] }),
              /* @__PURE__ */ h.jsxs("div", { className: "react-venn-tooltip-row", children: [
                /* @__PURE__ */ h.jsx("span", { children: "Percentage:" }),
                /* @__PURE__ */ h.jsxs("span", { className: "react-venn-tooltip-percent", children: [
                  b.percentage,
                  "%"
                ] })
              ] })
            ] })
          }
        )
      ]
    }
  );
}, M = {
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
function me(e) {
  return e.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}
function ye(e) {
  const i = e.sets.map((A) => `'${A}'`).join(", ");
  return `{ name: '${me(e.name)}', sets: [${i}], value: ${e.value} }`;
}
function Je(e) {
  return e.length === 0 ? "[]" : e.length === 1 ? `[${ye(e[0])}]` : `[
${e.map((i) => `    ${ye(i)}`).join(`,
`)}
  ]`;
}
function qe(e) {
  return `{{
${Object.entries(e).map(([A, u]) => `    ${A}: '${u}'`).join(`,
`)}
  }}`;
}
function He(e) {
  return e === 2 ? M.spacing2 : M.spacing3;
}
function Qe(e, i = {}) {
  const {
    includeImports: A = !0,
    packageName: u = "react-venn",
    includeStyles: a = !0,
    includeValueFormat: o = !1,
    valueFormatPlaceholder: s = "(v) => /* your formatter */",
    indent: d = "  "
  } = i, r = e.setsCount ?? M.setsCount, l = [];
  r !== M.setsCount && l.push(`setsCount={${r}}`), l.push(`data={${Je(e.data)}}`), e.theme && e.theme !== M.theme && typeof e.theme == "string" && l.push(`theme="${e.theme}"`), e.colors && Object.keys(e.colors).length > 0 && l.push(`colors=${qe(e.colors)}`), e.width !== void 0 && e.width !== M.width && l.push(typeof e.width == "number" ? `width={${e.width}}` : `width="${e.width}"`), e.height !== void 0 && e.height !== M.height && l.push(typeof e.height == "number" ? `height={${e.height}}` : `height="${e.height}"`), e.radius !== void 0 && l.push(`radius={${e.radius}}`), e.spacing !== void 0 && e.spacing !== He(r) && l.push(`spacing={${e.spacing.toFixed(2)}}`), e.strokeWidth !== void 0 && e.strokeWidth !== M.strokeWidth && l.push(`strokeWidth={${e.strokeWidth}}`), e.fillOpacity !== void 0 && e.fillOpacity !== M.fillOpacity && l.push(`fillOpacity={${e.fillOpacity.toFixed(2)}}`), e.hoverOpacity !== void 0 && e.hoverOpacity !== M.hoverOpacity && l.push(`hoverOpacity={${e.hoverOpacity.toFixed(2)}}`), e.fontSize !== void 0 && e.fontSize !== M.fontSize && l.push(`fontSize={${e.fontSize}}`), e.strokeColor !== void 0 && e.strokeColor !== M.strokeColor && l.push(`strokeColor="${e.strokeColor}"`), e.hoverStrokeColor !== void 0 && e.hoverStrokeColor !== M.hoverStrokeColor && l.push(`hoverStrokeColor="${e.hoverStrokeColor}"`), e.showLabels === !1 && l.push("showLabels={false}"), e.showValues === !1 && l.push("showValues={false}"), e.showTooltip === !1 && l.push("showTooltip={false}"), e.animated === !1 && l.push("animated={false}"), e.animationDuration !== void 0 && e.animationDuration !== M.animationDuration && l.push(`animationDuration={${e.animationDuration}}`), e.className && l.push(`className="${me(e.className)}"`), o && l.push(`valueFormat={${s}}`);
  const C = `<VennDiagram
${l.map((D) => `${d}${D}`).join(`
`)}
/>`;
  if (!A) return C;
  const p = [`import { VennDiagram } from '${u}';`];
  return a && p.push(`import '${u}/style.css';`), `${p.join(`
`)}

${C}`;
}
export {
  de as THEMES,
  M as VENN_DIAGRAM_DEFAULTS,
  Ze as VennDiagram,
  Qe as formatVennDiagramCode,
  Le as get2SetVennPaths,
  We as get3SetVennPaths,
  Fe as parseVennDataItems,
  Ve as setsToRegionId
};
