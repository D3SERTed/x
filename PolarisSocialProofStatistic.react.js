__d("PolarisSocialProofStatistic.react", ["IGDSText.react", "IGDSTextVariants.react", "InstagramSEOCrawlBot", "PolarisBigNumber.react", "PolarisBigNumberFormatter", "PolarisFastLink.react", "PolarisRoutePropUtils", "PolarisSocialProofStatisticVariant", "isStringNullOrEmpty", "react", "react-compiler-runtime", "shouldShowProfileRedesign"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = o("react-compiler-runtime").c(39),
            n = e.href,
            a = e.onClick,
            i = e.onMouseEnter,
            l = e.pluralLabel,
            c = e.selectedTabId,
            d = e.shortenNumber,
            m = e.singularLabel,
            p = e.testid,
            _ = e.useSemiboldText,
            f = e.value,
            g = e.variant,
            h = _ === void 0 ? !1 : _,
            y = g || o("PolarisSocialProofStatisticVariant").SOCIAL_PROOF_STATS_VARIANTS.default,
            C;
        t[0] !== d || t[1] !== f ? (C = d && f !== 1 ? o("PolarisBigNumberFormatter").formatValue(f) : null, t[0] = d, t[1] = f, t[2] = C) : C = t[2];
        var b = C,
            v = u(o("PolarisRoutePropUtils").PolarisRoutePropContext),
            S;
        t[3] !== (v == null ? void 0 : v.routePropQE) ? (S = v == null ? void 0 : v.routePropQE.getBool("isLOXSSR"), t[3] = v == null ? void 0 : v.routePropQE, t[4] = S) : S = t[4];
        var R = S,
            L = r("shouldShowProfileRedesign")(),
            E;
        t[5] !== y ? (E = {
            0: {},
            2: {
                className: "x5n08af x1s688f"
            },
            1: {
                className: "x1lliihq"
            },
            3: {
                className: "x5n08af x1s688f x1lliihq"
            }
        } [(y !== o("PolarisSocialProofStatisticVariant").SOCIAL_PROOF_STATS_VARIANTS.unstyled) << 1 | (y === o("PolarisSocialProofStatisticVariant").SOCIAL_PROOF_STATS_VARIANTS.stacked) << 0], t[5] = y, t[6] = E) : E = t[6];
        var k;
        t[7] !== R || t[8] !== d || t[9] !== f ? (k = s.jsx(r("PolarisBigNumber.react"), {
            shortenNumber: d,
            supportGlobalIntl: !r("InstagramSEOCrawlBot").is_crawler_with_ssr,
            supportSSR: R,
            value: f
        }), t[7] = R, t[8] = d, t[9] = f, t[10] = k) : k = t[10];
        var I;
        t[11] !== E || t[12] !== k || t[13] !== b ? (I = s.jsx("span", babelHelpers.extends({}, E, {
            title: b,
            children: k
        })), t[11] = E, t[12] = k, t[13] = b, t[14] = I) : I = t[14];
        var T = I,
            D;
        if (f === 1) {
            var x;
            t[15] !== T || t[16] !== m ? (x = m(T), t[15] = T, t[16] = m, t[17] = x) : x = t[17], D = x
        } else {
            var $;
            t[18] !== T || t[19] !== l ? ($ = l(T), t[18] = T, t[19] = l, t[20] = $) : $ = t[20], D = $
        }
        var P;
        t[21] !== D ? (P = s.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
            color: "secondaryText",
            textAlign: "center",
            zeroMargin: !0,
            children: D
        }), t[21] = D, t[22] = P) : P = t[22];
        var N = P;
        if (h) {
            var M;
            t[23] !== D ? (M = s.jsx(r("IGDSText.react"), {
                textAlign: L ? "start" : "center",
                weight: "normal",
                zeroMargin: !0,
                children: D
            }), t[23] = D, t[24] = M) : M = t[24], N = M
        }
        var w = N;
        if (n != null || a != null) {
            var A;
            t[25] !== y ? (A = {
                0: "",
                1: "x5n08af x9n4tj2"
            } [(y !== o("PolarisSocialProofStatisticVariant").SOCIAL_PROOF_STATS_VARIANTS.unstyled) << 0], t[25] = y, t[26] = A) : A = t[26];
            var F;
            t[27] !== c ? (F = r("isStringNullOrEmpty")(c) ? void 0 : {
                selectedTabId: c
            }, t[27] = c, t[28] = F) : F = t[28];
            var O;
            t[29] !== n || t[30] !== a || t[31] !== i || t[32] !== A || t[33] !== F || t[34] !== N ? (O = s.jsx(r("PolarisFastLink.react"), {
                className: A,
                href: n,
                onClick: a,
                onMouseEnter: i,
                state: F,
                children: N
            }), t[29] = n, t[30] = a, t[31] = i, t[32] = A, t[33] = F, t[34] = N, t[35] = O) : O = t[35], w = O
        }
        var B;
        return t[36] !== w || t[37] !== p ? (B = s.jsx("div", {
            "data-testid": void 0,
            children: w
        }), t[36] = w, t[37] = p, t[38] = B) : B = t[38], B
    }
    l.default = c
}), 98)