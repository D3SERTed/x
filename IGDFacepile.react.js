__d("IGDFacepile.react", ["IGDCheckboxBadge.react", "IGDPresenceBadge.react", "IGDSAvatar.react", "react", "react-compiler-runtime", "useIsChatTabsDisplay"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e, t, n) {
        return t === "XL" ? ["large", "74px"] : t === "medium" || t === "tiny" || t === "small" ? n === !0 && t === "tiny" ? ["tiny", "32px"] : e ? ["extraSmall", "32px"] : ["small", "44px"] : t === "XXL" && !e ? ["XLFacepile", "96px"] : ["facepile", "56px"]
    }

    function c(e, t) {
        return t === "medium" || t === "tiny" || t === "small" ? e ? "small" : "medium" : t === "XXL" ? "XXL" : t === "XL" ? "XL" : "large"
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(35),
            n = e.firstParticipantURI,
            a = e.isActive,
            i = e.isMobile,
            l = e.isSelected,
            d = e.secondParticipantURI,
            m = e.size,
            p = a === void 0 ? !1 : a,
            _ = i === void 0 ? !1 : i,
            f = l === void 0 ? !1 : l,
            g = r("useIsChatTabsDisplay")(),
            h;
        t[0] !== g || t[1] !== _ || t[2] !== m ? (h = u(_, m, g), t[0] = g, t[1] = _, t[2] = m, t[3] = h) : h = t[3];
        var y = h,
            C = y[0],
            b = y[1],
            v;
        t[4] !== _ || t[5] !== m ? (v = c(_, m), t[4] = _, t[5] = m, t[6] = v) : v = t[6];
        var S = v,
            R;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (R = "x1n2onr6", t[7] = R) : R = t[7];
        var L;
        t[8] !== b ? (L = {
            height: b,
            width: b
        }, t[8] = b, t[9] = L) : L = t[9];
        var E;
        t[10] !== C || t[11] !== n ? (E = s.jsx(r("IGDSAvatar.react"), {
            alt: "",
            size: C,
            src: n
        }), t[10] = C, t[11] = n, t[12] = E) : E = t[12];
        var k;
        t[13] !== g || t[14] !== m ? (k = {
            0: {
                className: "xgf5ljw x1c9tyrk xeusxvb x1pahc9y x1ertn4p x1ey2m1c xtijo5x x10l6tqk x1nn3v0j x14vy60q x1120s5i xyiysdx"
            },
            2: {
                className: "xgf5ljw x1c9tyrk xeusxvb x1pahc9y x1ertn4p x1ey2m1c xtijo5x x10l6tqk x4p5aij x1ccui7m x1j85h84 x18pi947"
            },
            1: {
                className: "xgf5ljw x1c9tyrk xeusxvb x1pahc9y x1ertn4p x10l6tqk x1nn3v0j x14vy60q x1120s5i xyiysdx x1t1qrwb x1d0qlrl"
            },
            3: {
                className: "xgf5ljw x1c9tyrk xeusxvb x1pahc9y x1ertn4p x10l6tqk x4p5aij x1ccui7m x1j85h84 x18pi947 x1t1qrwb x1d0qlrl"
            }
        } [(m === "medium") << 1 | !!g << 0], t[13] = g, t[14] = m, t[15] = k) : k = t[15];
        var I;
        t[16] !== C || t[17] !== d ? (I = s.jsx(r("IGDSAvatar.react"), {
            alt: "",
            size: C,
            src: d
        }), t[16] = C, t[17] = d, t[18] = I) : I = t[18];
        var T;
        t[19] !== I || t[20] !== k ? (T = s.jsx("div", babelHelpers.extends({}, k, {
            children: I
        })), t[19] = I, t[20] = k, t[21] = T) : T = t[21];
        var D;
        t[22] !== p || t[23] !== f || t[24] !== S ? (D = p && !f ? s.jsx(r("IGDPresenceBadge.react"), {
            size: S
        }) : null, t[22] = p, t[23] = f, t[24] = S, t[25] = D) : D = t[25];
        var x;
        t[26] !== f || t[27] !== S ? (x = f ? s.jsx(r("IGDCheckboxBadge.react"), {
            size: S
        }) : null, t[26] = f, t[27] = S, t[28] = x) : x = t[28];
        var $;
        return t[29] !== T || t[30] !== D || t[31] !== x || t[32] !== L || t[33] !== E ? ($ = s.jsxs("div", {
            className: R,
            style: L,
            children: [E, T, D, x]
        }), t[29] = T, t[30] = D, t[31] = x, t[32] = L, t[33] = E, t[34] = $) : $ = t[34], $
    }
    l.default = d
}), 98)