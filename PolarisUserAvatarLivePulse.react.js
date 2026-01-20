__d("PolarisUserAvatarLivePulse.react", ["cx", "IGDSBox.react", "Locale", "PolarisIGTheme.react", "getRGBString_NOT_SSR_SAFE_DO_NOT_USE", "react", "react-compiler-runtime", "vulture"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = 56,
        d = 10,
        m = 3.6,
        p = .64;

    function _() {
        return p
    }

    function f() {
        return m
    }

    function g(e) {
        switch (e) {
            case 150:
                return {
                    r: 43
                };
            case 77:
                return {
                    r: 40
                };
            case 56:
                return {
                    r: 38
                };
            case 34:
                return r("vulture")("UyMtTYUnrZxEBlCQN0xTX6THN0M="), {
                    r: 35
                };
            default:
                return {
                    r: 38
                }
        }
    }

    function h(e) {
        var t = o("react-compiler-runtime").c(23),
            n = e.children,
            a = e.size,
            i = a === void 0 ? c : a,
            l = _(),
            s = f(),
            m = Math.ceil(l * i),
            p = Math.ceil(m / s),
            h;
        t[0] !== i ? (h = g(i), t[0] = i, t[1] = h) : h = t[1];
        var y = h,
            C;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (C = o("Locale").isRTL(), t[2] = C) : C = t[2];
        var b = C,
            v;
        t[3] !== p ? (v = b ? {
            right: p,
            top: p
        } : {
            left: p,
            top: p
        }, t[3] = p, t[4] = v) : v = t[4];
        var S = v,
            R = "_aa90",
            L = i + d,
            E = i + d,
            k = o("PolarisIGTheme.react").useThemeColor("web-always-black"),
            I;
        t[5] !== y.r || t[6] !== k ? (I = u.jsx("circle", {
            cx: "50%",
            cy: "50%",
            fill: k,
            r: y.r
        }), t[5] = y.r, t[6] = k, t[7] = I) : I = t[7];
        var T = "_aa91",
            D;
        t[8] === Symbol.for("react.memo_cache_sentinel") ? (D = r("getRGBString_NOT_SSR_SAFE_DO_NOT_USE")("grey-6"), t[8] = D) : D = t[8];
        var x;
        t[9] !== y.r ? (x = u.jsx("circle", {
            className: T,
            cx: "50%",
            cy: "50%",
            fill: D,
            r: y.r
        }), t[9] = y.r, t[10] = x) : x = t[10];
        var $;
        t[11] !== x || t[12] !== L || t[13] !== E || t[14] !== I ? ($ = u.jsx("div", {
            className: R,
            children: u.jsxs("svg", {
                "aria-hidden": !0,
                height: L,
                viewBox: "0 0 90 90",
                width: E,
                children: [I, x]
            })
        }), t[11] = x, t[12] = L, t[13] = E, t[14] = I, t[15] = $) : $ = t[15];
        var P;
        t[16] !== n || t[17] !== S ? (P = u.jsx("div", {
            className: "_aa92",
            style: S,
            children: n
        }), t[16] = n, t[17] = S, t[18] = P) : P = t[18];
        var N;
        return t[19] !== i || t[20] !== $ || t[21] !== P ? (N = u.jsxs(r("IGDSBox.react"), {
            height: i,
            position: "relative",
            width: i,
            children: [$, P]
        }), t[19] = i, t[20] = $, t[21] = P, t[22] = N) : N = t[22], N
    }
    var y = u.memo(h);
    l.getAvatarSizeScale = _, l.UserAvatarLivePulse = y
}), 98)