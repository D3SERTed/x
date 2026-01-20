__d("PolarisSwipeArea.react", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "children", "enableMouseSwipe", "onMouseDown", "onMouseLeave", "onMouseMove", "onMouseUp", "onMove", "onSwipe", "onTouchCancel", "onTouchEnd", "onTouchMove", "onTouchStart", "swipeThreshold"],
        s, u = s || (s = o("react")),
        c = s.useRef,
        d = 30;

    function m(t) {
        var n = o("react-compiler-runtime").c(53),
            r, a, i, l, s, m, p, _, f, g, h, y, C, b, v;
        n[0] !== t ? (C = t.ref, r = t.children, b = t.enableMouseSwipe, a = t.onMouseDown, i = t.onMouseLeave, l = t.onMouseMove, s = t.onMouseUp, m = t.onMove, p = t.onSwipe, _ = t.onTouchCancel, f = t.onTouchEnd, g = t.onTouchMove, h = t.onTouchStart, v = t.swipeThreshold, y = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = r, n[2] = a, n[3] = i, n[4] = l, n[5] = s, n[6] = m, n[7] = p, n[8] = _, n[9] = f, n[10] = g, n[11] = h, n[12] = y, n[13] = C, n[14] = b, n[15] = v) : (r = n[1], a = n[2], i = n[3], l = n[4], s = n[5], m = n[6], p = n[7], _ = n[8], f = n[9], g = n[10], h = n[11], y = n[12], C = n[13], b = n[14], v = n[15]);
        var S = b === void 0 ? !1 : b,
            R = v === void 0 ? d : v,
            L = c(null),
            E = c(null),
            k;
        n[16] !== h ? (k = function(t) {
            var e = t.touches[0];
            L.current = {
                x: e.clientX,
                y: e.clientY
            }, typeof h == "function" && h(t)
        }, n[16] = h, n[17] = k) : k = n[17];
        var I = k,
            T;
        n[18] !== m || n[19] !== g ? (T = function(t) {
            var e = t.touches[0];
            E.current = {
                x: e.clientX,
                y: e.clientY
            }, typeof g == "function" && g(t), m != null && L.current != null && m(L.current, E.current)
        }, n[18] = m, n[19] = g, n[20] = T) : T = n[20];
        var D = T,
            x;
        n[21] !== p || n[22] !== R ? (x = function() {
            if (p != null && L.current != null && E.current != null) {
                var e = null,
                    t = E.current.x - L.current.x;
                Math.abs(t) > R && (e = t < 0 ? "left" : "right"), p(e)
            }
            L.current = null, E.current = null
        }, n[21] = p, n[22] = R, n[23] = x) : x = n[23];
        var $ = x,
            P;
        n[24] !== $ || n[25] !== f ? (P = function(t) {
            $(), typeof f == "function" && f(t)
        }, n[24] = $, n[25] = f, n[26] = P) : P = n[26];
        var N = P,
            M;
        n[27] !== $ || n[28] !== _ ? (M = function(t) {
            $(), typeof _ == "function" && _(t)
        }, n[27] = $, n[28] = _, n[29] = M) : M = n[29];
        var w = M,
            A;
        n[30] !== a ? (A = function(t) {
            L.current = {
                x: t.clientX,
                y: t.clientY
            }, typeof a == "function" && a(t)
        }, n[30] = a, n[31] = A) : A = n[31];
        var F = A,
            O;
        n[32] !== l || n[33] !== m ? (O = function(t) {
            var e = t.clientX,
                n = t.clientY;
            L.current != null && (E.current = {
                x: e,
                y: n
            }, typeof l == "function" && l(t), m != null && L.current != null && m(L.current, E.current))
        }, n[32] = l, n[33] = m, n[34] = O) : O = n[34];
        var B = O,
            W;
        n[35] !== $ || n[36] !== s ? (W = function(t) {
            $(), typeof s == "function" && s(t)
        }, n[35] = $, n[36] = s, n[37] = W) : W = n[37];
        var q = W,
            U;
        n[38] !== $ || n[39] !== i ? (U = function(t) {
            $(), typeof i == "function" && i(t)
        }, n[38] = $, n[39] = i, n[40] = U) : U = n[40];
        var V = U,
            H = S ? F : void 0,
            G = S ? V : void 0,
            z = S ? B : void 0,
            j = S ? q : void 0,
            K;
        return n[41] !== r || n[42] !== w || n[43] !== N || n[44] !== D || n[45] !== I || n[46] !== y || n[47] !== C || n[48] !== H || n[49] !== G || n[50] !== z || n[51] !== j ? (K = u.jsx("div", babelHelpers.extends({}, y, {
            onMouseDown: H,
            onMouseLeave: G,
            onMouseMove: z,
            onMouseUp: j,
            onTouchCancel: w,
            onTouchEnd: N,
            onTouchMove: D,
            onTouchStart: I,
            ref: C,
            role: "presentation",
            children: r
        })), n[41] = r, n[42] = w, n[43] = N, n[44] = D, n[45] = I, n[46] = y, n[47] = C, n[48] = H, n[49] = G, n[50] = z, n[51] = j, n[52] = K) : K = n[52], K
    }
    m.displayName = "SwipeArea", l.default = m
}), 98)