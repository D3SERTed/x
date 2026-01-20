__d("usePolarisLoggedOutDialogV2SecondaryCTA", ["IGDSBox.react", "IGDSButton.react", "PolarisAppInstallStrings", "PolarisAuthStrings", "PolarisLinkBuilder", "PolarisLoggedOutCtaClickLogger", "PolarisNavigationReferrerUrlSession", "PolarisSenderNameHelpers", "PolarisUA", "react", "react-compiler-runtime", "useCometRouterDispatcher", "useCometRouterState", "usePolarisDynamicIpadUpsell", "usePolarisFBConnectedUser", "usePolarisLogCTAImpressionWhenViewedRef.react", "usePolarisLoggedInFBUserForDialogs", "usePolarisOneTapLoginInfo", "usePolarisOpenApp", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = "logged_out_dialog_v2_secondary_cta";

    function c(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.currentPage,
            a = e.eventNameV2,
            i = e.label,
            l = e.onClick,
            c = e.variantShownV2,
            d;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (d = {
            isDismissible: !0
        }, t[0] = d) : d = t[0];
        var m = r("usePolarisLogCTAImpressionWhenViewedRef.react")(u, d, a),
            p;
        t[1] !== n || t[2] !== a || t[3] !== l || t[4] !== c ? (p = function(t) {
            t && t.preventDefault(), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent(a, c, n, {
                isDismissible: !0
            }, u), l()
        }, t[1] = n, t[2] = a, t[3] = l, t[4] = c, t[5] = p) : p = t[5];
        var _;
        t[6] !== i || t[7] !== p ? (_ = s.jsx(r("IGDSButton.react"), {
            "data-testid": void 0,
            fullWidth: !0,
            label: i,
            onClick: p,
            variant: "primary_link"
        }), t[6] = i, t[7] = p, t[8] = _) : _ = t[8];
        var f;
        return t[9] !== m || t[10] !== _ ? (f = s.jsx(r("IGDSBox.react"), {
            containerRef: m,
            children: _
        }), t[9] = m, t[10] = _, t[11] = f) : f = t[11], f
    }

    function d(e, t, n, a, i, l) {
        var u = o("react-compiler-runtime").c(25),
            d = r("usePolarisFBConnectedUser")(),
            m = r("usePolarisOneTapLoginInfo")(),
            p = r("usePolarisLoggedInFBUserForDialogs")(),
            _ = r("usePolarisPageID")(),
            f = r("usePolarisOpenApp")(),
            g = r("useCometRouterDispatcher")(),
            h = r("useCometRouterState")(),
            y = t === "non_rebound_login_dialog",
            C;
        u[0] !== _ || u[1] !== t ? (C = function(n) {
            var e = n.eventNameV2,
                r = n.label,
                o = n.onClick;
            return s.jsx(c, {
                currentPage: _,
                eventNameV2: e,
                label: r,
                onClick: o,
                variantShownV2: t
            })
        }, u[0] = _, u[1] = t, u[2] = C) : C = u[2];
        var b = C,
            v;
        u[3] !== f ? (v = function() {
            f()
        }, u[3] = f, u[4] = v) : v = u[4];
        var S;
        u[5] !== b || u[6] !== v ? (S = b({
            eventNameV2: "app_open",
            label: o("PolarisAppInstallStrings").OPEN_INSTAGRAM,
            onClick: v
        }), u[5] = b, u[6] = v, u[7] = S) : S = u[7];
        var R = S,
            L;
        u[8] !== _ || u[9] !== g || u[10] !== h ? (L = function() {
            o("PolarisNavigationReferrerUrlSession").setCurrentUrlInformation(h, _), g == null || g.go(o("PolarisLinkBuilder").buildSignupLink(), {})
        }, u[8] = _, u[9] = g, u[10] = h, u[11] = L) : L = u[11];
        var E;
        u[12] !== b || u[13] !== L ? (E = b({
            eventNameV2: "signup",
            label: o("PolarisAuthStrings").RATE_LIMITING_MODAL_SIGNUP_CTA,
            onClick: L
        }), u[12] = b, u[13] = L, u[14] = E) : E = u[14];
        var k = E,
            I;
        u[15] !== g ? (I = function() {
            g == null || g.go(o("PolarisLinkBuilder").buildLoginLink("", {
                source: "desktop_dynamic_landing_dialog"
            }), {})
        }, u[15] = g, u[16] = I) : I = u[16];
        var T;
        u[17] !== b || u[18] !== I ? (T = b({
            eventNameV2: "login",
            label: o("PolarisAuthStrings").LOG_IN_BUTTON_TEXT_SENTENCE_CASE,
            onClick: I
        }), u[17] = b, u[18] = I, u[19] = T) : T = u[19];
        var D = T,
            x = o("usePolarisDynamicIpadUpsell").usePolarNewIpadUpsellExperience();
        if (o("PolarisUA").isMobile() || x)
            if (l != null && l.customSecondaryCTA != null) {
                var $;
                return u[20] !== b || u[21] !== l.customSecondaryCTA.eventNameV2 || u[22] !== l.customSecondaryCTA.label || u[23] !== l.customSecondaryCTA.onClick ? ($ = b({
                    eventNameV2: l.customSecondaryCTA.eventNameV2,
                    label: l.customSecondaryCTA.label,
                    onClick: l.customSecondaryCTA.onClick
                }), u[20] = b, u[21] = l.customSecondaryCTA.eventNameV2, u[22] = l.customSecondaryCTA.label, u[23] = l.customSecondaryCTA.onClick, u[24] = $) : $ = u[24], $
            } else {
                if (m != null && m.username != null) return R;
                if (d != null && d.username != null) return R;
                if (p != null && p.profile_name != null) return R;
                if (x || y) return k;
                if (o("PolarisSenderNameHelpers").isCurrentPageEligibleForSenderName(i, _, a, e) || e != null || n === "landing_page_mweb") return k
            } return m != null && m.username != null || d != null && d.username != null ? k : D
    }
    l.default = d
}), 98)