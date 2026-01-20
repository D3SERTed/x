__d("PolarisUseAppPill.react", ["IGDSBox.react", "IGDSButton.react", "InstagramODS", "PolarisAPIHelpers", "PolarisIgLiteCarbonUpsellsUtils", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutUpsellUtils", "PolarisUA", "react", "react-compiler-runtime", "usePolarisGetDeepLink", "usePolarisOpenApp", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useCallback;

    function c(e) {
        var t = o("react-compiler-runtime").c(20),
            n = e.ctaTypeV2,
            a = e.fullWidth,
            i = e.icon,
            l = e.igLiteLabel,
            u = e.isDismissible,
            c = e.label,
            d = e.openInAppQueryParams,
            m = e.postId,
            p = e.triggerDismiss,
            _ = e.variant,
            f = e.xstyle,
            g = u === void 0 ? !1 : u,
            h = _ === void 0 ? "primary" : _,
            y = r("usePolarisOpenApp")(),
            C = r("usePolarisPageID")(),
            b = r("usePolarisGetDeepLink")(m),
            v;
        t[0] !== b ? (v = b(), t[0] = b, t[1] = v) : v = t[1];
        var S = v,
            R = S.originalPath,
            L;
        t[2] !== n || t[3] !== g || t[4] !== y || t[5] !== d || t[6] !== R || t[7] !== C ? (L = function(t) {
            t == null || t.preventDefault(), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("app_open", n, C, {
                isDismissible: g
            }), o("PolarisUA").isDesktop() && r("InstagramODS").incr("web.desktop.app_open_click.PolarisUseAppPill"), y({
                originalPath: d == null ? R : o("PolarisAPIHelpers").appendQueryParameters(R, d)
            })
        }, t[2] = n, t[3] = g, t[4] = y, t[5] = d, t[6] = R, t[7] = C, t[8] = L) : L = t[8];
        var E = L,
            k;
        t[9] === Symbol.for("react.memo_cache_sentinel") ? (k = o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible(), t[9] = k) : k = t[9];
        var I = o("PolarisLoggedOutUpsellUtils").useGetUpsellTextAndAction(E, k, l, c),
            T = I.buttonText,
            D = I.onClickFn,
            x;
        t[10] !== D || t[11] !== p ? (x = function(t) {
            D(t), p == null || p()
        }, t[10] = D, t[11] = p, t[12] = x) : x = t[12];
        var $;
        return t[13] !== T || t[14] !== a || t[15] !== i || t[16] !== x || t[17] !== h || t[18] !== f ? ($ = s.jsx(r("IGDSBox.react"), {
            children: s.jsx(r("IGDSButton.react"), {
                "data-testid": void 0,
                display: "block",
                fullWidth: a,
                icon: i,
                label: T,
                onClick: x,
                variant: h,
                xstyle: f
            })
        }), t[13] = T, t[14] = a, t[15] = i, t[16] = x, t[17] = h, t[18] = f, t[19] = $) : $ = t[19], $
    }
    l.default = c
}), 98)