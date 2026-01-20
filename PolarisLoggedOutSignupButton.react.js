__d("PolarisLoggedOutSignupButton.react", ["IGDSButton.react", "IGDSTextVariants.react", "PolarisFastLink.react", "PolarisLinkBuilder", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutUpsellExposureV2", "PolarisLoggedOutUpsellStrings", "URI", "justknobx", "react", "react-compiler-runtime", "useCurrentRoute", "usePolarisLogCTAImpressionWhenViewedRef.react", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react"));

    function c(t) {
        var n = o("react-compiler-runtime").c(26),
            a = t.ctaTypeV2,
            i = t.fallbackPageID,
            l = t.fullWidth,
            s = t.isDismissible,
            c = t.label,
            d = t.loginSource,
            m = t.shouldPreloadLink,
            p = t.variant,
            _ = t.xstyle,
            f = c === void 0 ? o("PolarisLoggedOutUpsellStrings").SIGNUP_BUTTON_SENTENCE_CASE_TEXT : c,
            g = m === void 0 ? !1 : m,
            h = p === void 0 ? "primary" : p,
            y = r("usePolarisPageID")(i),
            C;
        n[0] !== a || n[1] !== s || n[2] !== d || n[3] !== y ? (C = function() {
            o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("signup", a, y, {
                isDismissible: s
            }, d)
        }, n[0] = a, n[1] = s, n[2] = d, n[3] = y, n[4] = C) : C = n[4];
        var b = C,
            v = r("useCurrentRoute")(),
            S;
        if (n[5] !== (v == null ? void 0 : v.url)) {
            var R = new(e || (e = r("URI")))(o("PolarisLinkBuilder").buildSignupLink());
            if (r("justknobx")._("2977")) {
                var L = v == null ? void 0 : v.url;
                R.addQueryData({
                    next: L
                })
            }
            S = R.toString(), n[5] = v == null ? void 0 : v.url, n[6] = S
        } else S = n[6];
        var E = S,
            k = g || r("PolarisLoggedOutUpsellExposureV2").xplatform.enable_faster_nav_for_cta,
            I;
        n[7] === Symbol.for("react.memo_cache_sentinel") ? (I = {
            isDismissible: !0
        }, n[7] = I) : I = n[7];
        var T = r("usePolarisLogCTAImpressionWhenViewedRef.react")("logged_out_signup_button", I);
        switch (h) {
            case "primary_link": {
                var D;
                n[8] !== f ? (D = u.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                    color: "primaryButton",
                    textAlign: "center",
                    children: f
                }), n[8] = f, n[9] = D) : D = n[9];
                var x;
                return n[10] !== E || n[11] !== T || n[12] !== b || n[13] !== k || n[14] !== D || n[15] !== _ ? (x = u.jsx(r("PolarisFastLink.react"), {
                    "data-testid": void 0,
                    display: "inline",
                    href: E,
                    linkRef: T,
                    onClick: b,
                    prefetchQueriesOnMount_I_KNOW_WHAT_IM_DOING: k,
                    preloadCodeOnMount: k,
                    xstyle: _,
                    children: D
                }), n[10] = E, n[11] = T, n[12] = b, n[13] = k, n[14] = D, n[15] = _, n[16] = x) : x = n[16], x
            }
            default: {
                var $;
                return n[17] !== l || n[18] !== E || n[19] !== f || n[20] !== T || n[21] !== b || n[22] !== k || n[23] !== h || n[24] !== _ ? ($ = u.jsx(r("IGDSButton.react"), {
                    "data-testid": void 0,
                    display: "block",
                    fullWidth: l,
                    href: E,
                    label: f,
                    onClick: b,
                    ref: T,
                    shouldPreloadLink: k,
                    variant: h,
                    xstyle: _
                }), n[17] = l, n[18] = E, n[19] = f, n[20] = T, n[21] = b, n[22] = k, n[23] = h, n[24] = _, n[25] = $) : $ = n[25], $
            }
        }
    }
    l.default = c
}), 98)