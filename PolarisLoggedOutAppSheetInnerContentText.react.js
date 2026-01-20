__d("PolarisLoggedOutAppSheetInnerContentText.react", ["IGDSBox.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisIgLiteCarbonUpsellsUtils", "PolarisLoggedOutUpsellStrings", "PolarisPostCreatorActivationContext.react", "PolarisReactRedux.react", "polarisUserSelectors", "react", "react-compiler-runtime", "usePolarisCentralizedUpsellState", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.ctaType,
            a = e.intentSource,
            i = e.useProAccountUpsell,
            l = r("usePolarisPageID")(),
            c = o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible(),
            m = r("usePolarisCentralizedUpsellState")(),
            p = m[0],
            _ = p.isProfileOrPostPage,
            f = p.lastViewedOwnerID,
            g;
        t[0] !== _ || t[1] !== f ? (g = function(t) {
            return _ && f != null ? o("polarisUserSelectors").maybeGetUserById(t, f) : null
        }, t[0] = _, t[1] = f, t[2] = g) : g = t[2];
        var h = o("PolarisReactRedux.react").useSelector(g),
            y = o("PolarisReactRedux.react").useSelector(d),
            C = y.currentPostId,
            b = y.sharerInformation,
            v = u(r("PolarisPostCreatorActivationContext.react")),
            S = v.body,
            R = v.header,
            L = r("IGDSBox.react"),
            E = 4,
            k = o("IGDSTextVariants.react").IGDSTextBody,
            I = "secondaryText",
            T = "center",
            D = o("PolarisLoggedOutUpsellStrings").getUpsellBodyCopy(l, h, b == null ? void 0 : b.username, b == null ? void 0 : b.fullName, b == null ? void 0 : b.sharedMediaId, C, S, n, c, i, a),
            x;
        t[3] !== k || t[4] !== D ? (x = s.jsx(k, {
            color: I,
            textAlign: T,
            children: D
        }), t[3] = k, t[4] = D, t[5] = x) : x = t[5];
        var $;
        return t[6] !== L || t[7] !== x ? ($ = s.jsx(L, {
            marginTop: E,
            children: x
        }), t[6] = L, t[7] = x, t[8] = $) : $ = t[8], s.jsxs(r("IGDSBox.react"), {
            marginBottom: 5,
            width: "100%",
            children: [s.jsx(r("IGDSText.react"), {
                color: "primaryText",
                size: "title",
                textAlign: "center",
                weight: "semibold",
                children: o("PolarisLoggedOutUpsellStrings").getUpsellHeaderCopy(!1, l, h, b == null ? void 0 : b.username, b == null ? void 0 : b.fullName, b == null ? void 0 : b.sharedMediaId, C, R, i, n, c, a)
            }), $]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e) {
        return e.upsell
    }
    l.default = c
}), 98)