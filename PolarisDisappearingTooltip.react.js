__d("PolarisDisappearingTooltip.react", ["IGDSActivityTooltip.react", "IGDSTooltip.react", "react", "react-compiler-runtime", "shouldUseIGDSPrismActivityTooltip"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useRef,
        m = u.useState,
        p = 750,
        _ = 1500;

    function f(e) {
        var t = o("react-compiler-runtime").c(21),
            n = e.autoHideAfter,
            a = e.children,
            i = e.color,
            l = e.disableTooltipHideOnDismount,
            u = e.fadeInTime,
            f = e.fadeOutTime,
            g = e.isActivity,
            h = e.onClick,
            y = e.tooltip,
            C = e.onTooltipHide,
            b = e.align,
            v = e.position,
            S = u === void 0 ? p : u,
            R = f === void 0 ? _ : f,
            L = m(!1),
            E = L[0],
            k = L[1],
            I = d(null),
            T = d(null),
            D = d(null),
            x, $;
        t[0] !== n || t[1] !== l || t[2] !== S || t[3] !== R || t[4] !== C ? (x = function() {
            return I.current = window.setTimeout(function() {
                return k(!0)
            }, S), n != null && n > 0 && (T.current = window.setTimeout(function() {
                k(!1), C != null && (D.current = window.setTimeout(function() {
                    return C()
                }, R))
            }, n)), (function() {
                window.clearTimeout(I.current), window.clearTimeout(T.current), window.clearTimeout(D.current), C != null && l !== !0 && C()
            })
        }, $ = [n, l, S, R, C], t[0] = n, t[1] = l, t[2] = S, t[3] = R, t[4] = C, t[5] = x, t[6] = $) : (x = t[5], $ = t[6]), c(x, $);
        var P;
        t[7] !== C ? (P = function(t) {
            window.clearTimeout(I.current), window.clearTimeout(T.current), window.clearTimeout(D.current), k(!1), C != null && C(t)
        }, t[7] = C, t[8] = P) : P = t[8];
        var N = P,
            M;
        t[9] !== N || t[10] !== h ? (M = function(t) {
            h == null || h(t), N(t)
        }, t[9] = N, t[10] = h, t[11] = M) : M = t[11];
        var w = M,
            A;
        return t[12] !== b || t[13] !== a || t[14] !== i || t[15] !== w || t[16] !== g || t[17] !== E || t[18] !== v || t[19] !== y ? (A = g === !0 && r("shouldUseIGDSPrismActivityTooltip")() ? s.jsx(r("IGDSActivityTooltip.react"), {
            align: b,
            isVisible: E,
            onClick: w,
            position: v,
            tooltip: y,
            useFadeTransition: !0,
            children: a
        }) : s.jsx(r("IGDSTooltip.react"), {
            align: b,
            color: i,
            isVisible: E,
            onClick: w,
            position: v,
            tooltip: y,
            useFadeTransition: !0,
            children: a
        }), t[12] = b, t[13] = a, t[14] = i, t[15] = w, t[16] = g, t[17] = E, t[18] = v, t[19] = y, t[20] = A) : A = t[20], A
    }
    l.default = f
}), 98)