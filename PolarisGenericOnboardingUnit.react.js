__d("PolarisGenericOnboardingUnit.react", ["IGDSBox.react", "IGDSText.react", "PolarisIGCoreButton.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(34),
            n = e.bodyText,
            a = e.buttonDisabled,
            i = e.buttonText,
            l = e.footer,
            u = e.headerText,
            c = e.hideAction,
            d = e.icon,
            m = e.isNuxStepV2,
            p = e.isProcessing,
            _ = e.onButtonClick,
            f = c === void 0 ? !1 : c,
            g;
        t[0] !== m ? (g = {
            0: {
                className: "xyamay9 x8ozs88 x1l90r2v x1mkiyxj x2b8uid"
            },
            1: {}
        } [(m === !0) << 0], t[0] = m, t[1] = g) : g = t[1];
        var h;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (h = {
            className: "x78zum5 xdt5ytf x199bjlz x10v00f9"
        }, t[2] = h) : h = t[2];
        var y;
        t[3] !== d ? (y = d != null && s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            alignSelf: "center",
            direction: "column",
            justifyContent: "center",
            position: "relative",
            children: d
        }), t[3] = d, t[4] = y) : y = t[4];
        var C;
        t[5] !== u ? (C = u != null && s.jsx("div", {
            "aria-level": "1",
            className: "x1qjc9v5 x9f619 x78zum5 xdt5ytf x2lah0s xk9mzb7 x1n2onr6 x11njtxf",
            role: "heading",
            children: s.jsx(r("IGDSText.react"), {
                elementType: "h1",
                weight: "semibold",
                children: u
            })
        }), t[5] = u, t[6] = C) : C = t[6];
        var b;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (b = {
            className: "x1qjc9v5 x9f619 x1roi4f4 x78zum5 xdt5ytf x2lah0s x1aawmmo x14z9mp x1fqp7bg x1lziwak x1n2onr6 x11njtxf"
        }, t[7] = b) : b = t[7];
        var v;
        t[8] !== n ? (v = s.jsx("div", babelHelpers.extends({}, b, {
            children: s.jsx(r("IGDSText.react"), {
                color: "secondaryText",
                children: n
            })
        })), t[8] = n, t[9] = v) : v = t[9];
        var S;
        t[10] !== a || t[11] !== i || t[12] !== f || t[13] !== m || t[14] !== p || t[15] !== _ ? (S = !f && m !== !0 && s.jsx(r("PolarisIGCoreButton.react"), {
            disabled: a,
            loading: p,
            onClick: _,
            children: i
        }), t[10] = a, t[11] = i, t[12] = f, t[13] = m, t[14] = p, t[15] = _, t[16] = S) : S = t[16];
        var R;
        t[17] !== a || t[18] !== i || t[19] !== f || t[20] !== m || t[21] !== p || t[22] !== _ ? (R = !f && m === !0 && s.jsx("div", {
            className: "x78zum5 xdt5ytf x1iyjqo2 x5yr21d",
            children: s.jsx(r("PolarisIGCoreButton.react"), {
                disabled: a,
                loading: p,
                onClick: _,
                children: i
            })
        }), t[17] = a, t[18] = i, t[19] = f, t[20] = m, t[21] = p, t[22] = _, t[23] = R) : R = t[23];
        var L;
        t[24] !== l || t[25] !== y || t[26] !== C || t[27] !== v || t[28] !== S || t[29] !== R ? (L = s.jsxs("div", babelHelpers.extends({}, h, {
            children: [y, C, v, S, l, R]
        })), t[24] = l, t[25] = y, t[26] = C, t[27] = v, t[28] = S, t[29] = R, t[30] = L) : L = t[30];
        var E;
        return t[31] !== L || t[32] !== g ? (E = s.jsx("section", babelHelpers.extends({}, g, {
            children: L
        })), t[31] = L, t[32] = g, t[33] = E) : E = t[33], E
    }
    l.default = u
}), 98)