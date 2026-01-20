__d("usePolarisLoggedOutDialogV2PrimaryCTA", ["IGDSBox.react", "IGDSButton.react", "PolarisAppInstallStrings", "PolarisAuthStrings", "PolarisFBConnectHelpers", "PolarisLinkBuilder", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutLandingDialogStrings.react", "PolarisLoggedOutUpsellExposureV2", "PolarisLoginActionLoginWithFBJSSDK", "PolarisLoginActionOneTapLogin", "PolarisNavigationReferrerUrlSession", "PolarisReactRedux.react", "PolarisUA", "react", "react-compiler-runtime", "useCometRouterDispatcher", "useCometRouterState", "useCurrentRoute", "usePolarisDynamicIpadUpsell", "usePolarisFBConnectedUser", "usePolarisIsDynamicUpsellOneTapRequestInFlight", "usePolarisLogCTAImpressionWhenViewedRef.react", "usePolarisLoggedInFBUserForDialogs", "usePolarisOneTapLoginInfo", "usePolarisOpenApp", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            primaryButton: {
                borderStartStartRadius: "x6nl9eh",
                borderStartEndRadius: "x1a5l9x9",
                borderEndEndRadius: "x7vuprf",
                borderEndStartRadius: "x1mg3h75",
                height: "x5kalc8",
                paddingTop: "xz9dl7a",
                paddingInlineEnd: "x1xnnf8n",
                paddingBottom: "xsag5q8",
                paddingInlineStart: "x106a9eq",
                $$css: !0
            }
        },
        c = "logged_out_dialog_v2_primary_cta";

    function d(e) {
        var t = o("react-compiler-runtime").c(13),
            n = e.currentPage,
            a = e.eventNameV2,
            i = e.label,
            l = e.onClick,
            d = e.variantShownV2,
            m = r("usePolarisIsDynamicUpsellOneTapRequestInFlight")(),
            p;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
            isDismissible: !0
        }, t[0] = p) : p = t[0];
        var _ = r("usePolarisLogCTAImpressionWhenViewedRef.react")(c, p, a),
            f;
        t[1] !== n || t[2] !== a || t[3] !== l || t[4] !== d ? (f = function(t) {
            t && t.preventDefault(), o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent(a, d, n, {
                isDismissible: !0
            }, c), l()
        }, t[1] = n, t[2] = a, t[3] = l, t[4] = d, t[5] = f) : f = t[5];
        var g;
        t[6] !== m || t[7] !== i || t[8] !== f ? (g = s.jsx(r("IGDSButton.react"), {
            "data-testid": void 0,
            display: "block",
            isLoading: m,
            label: i,
            onClick: f,
            variant: "primary",
            xstyle: u.primaryButton
        }), t[6] = m, t[7] = i, t[8] = f, t[9] = g) : g = t[9];
        var h;
        return t[10] !== _ || t[11] !== g ? (h = s.jsx(r("IGDSBox.react"), {
            containerRef: _,
            children: g
        }), t[10] = _, t[11] = g, t[12] = h) : h = t[12], h
    }

    function m(e, t) {
        var n = o("react-compiler-runtime").c(68),
            a = r("usePolarisFBConnectedUser")(),
            i = r("usePolarisLoggedInFBUserForDialogs")(),
            l = r("usePolarisOneTapLoginInfo")(),
            u = r("usePolarisPageID")(),
            c = o("PolarisReactRedux.react").useDispatch(),
            m = r("useCurrentRoute")(),
            p = r("useCometRouterDispatcher")(),
            _ = r("usePolarisOpenApp")(),
            f = r("useCometRouterState")(),
            g;
        n[0] !== u || n[1] !== e ? (g = function(n) {
            var t = n.eventNameV2,
                r = n.label,
                o = n.onClick;
            return s.jsx(d, {
                currentPage: u,
                eventNameV2: t,
                label: r,
                onClick: o,
                variantShownV2: e
            })
        }, n[0] = u, n[1] = e, n[2] = g) : g = n[2];
        var h = g,
            y;
        n[3] !== _ ? (y = function() {
            _()
        }, n[3] = _, n[4] = y) : y = n[4];
        var C;
        n[5] !== h || n[6] !== y ? (C = h({
            eventNameV2: "app_open",
            label: o("PolarisAppInstallStrings").OPEN_INSTAGRAM,
            onClick: y
        }), n[5] = h, n[6] = y, n[7] = C) : C = n[7];
        var b = C,
            v = r("PolarisLoggedOutUpsellExposureV2").desktop.enable_new_signup_text,
            S = o("PolarisUA").isDesktop() && e === "redirect_login" ? o("PolarisAppInstallStrings").SIGNUP_UP_FOR_INSTAGRAM_APP : v ? o("PolarisAuthStrings").CONTINUE_TO_INSTAGRAM_SIGNUP_CTA : o("PolarisAuthStrings").RATE_LIMITING_MODAL_SIGNUP_CTA,
            R;
        n[8] !== p ? (R = function() {
            p == null || p.go(o("PolarisLinkBuilder").buildSignupLink(), {})
        }, n[8] = p, n[9] = R) : R = n[9];
        var L;
        n[10] !== h || n[11] !== S || n[12] !== R ? (L = h({
            eventNameV2: "signup",
            label: S,
            onClick: R
        }), n[10] = h, n[11] = S, n[12] = R, n[13] = L) : L = n[13];
        var E = L,
            k;
        n[14] !== p ? (k = function() {
            p == null || p.go(o("PolarisLinkBuilder").buildLoginLink("", {
                source: "desktop_dynamic_landing_dialog"
            }), {})
        }, n[14] = p, n[15] = k) : k = n[15];
        var I;
        n[16] !== h || n[17] !== k ? (I = h({
            eventNameV2: "login",
            label: o("PolarisAuthStrings").LOG_IN_BUTTON_TEXT_SENTENCE_CASE,
            onClick: k
        }), n[16] = h, n[17] = k, n[18] = I) : I = n[18];
        var T = I,
            D = e === "non_rebound_login_dialog",
            x = o("usePolarisDynamicIpadUpsell").usePolarNewIpadUpsellExperience();
        if (t != null && t.customPrimaryCTA != null) {
            var $;
            return n[19] !== h || n[20] !== t.customPrimaryCTA.eventNameV2 || n[21] !== t.customPrimaryCTA.label || n[22] !== t.customPrimaryCTA.onClick ? ($ = h({
                eventNameV2: t.customPrimaryCTA.eventNameV2,
                label: t.customPrimaryCTA.label,
                onClick: t.customPrimaryCTA.onClick
            }), n[19] = h, n[20] = t.customPrimaryCTA.eventNameV2, n[21] = t.customPrimaryCTA.label, n[22] = t.customPrimaryCTA.onClick, n[23] = $) : $ = n[23], $
        } else if (l != null && l.username != null) {
            var P;
            if (n[24] !== h || n[25] !== u || n[26] !== c || n[27] !== l.nonce || n[28] !== l.userId || n[29] !== l.username || n[30] !== (m == null ? void 0 : m.url) || n[31] !== f) {
                var N;
                n[33] !== u || n[34] !== c || n[35] !== l.nonce || n[36] !== l.userId || n[37] !== (m == null ? void 0 : m.url) || n[38] !== f ? (N = function() {
                    var e;
                    o("PolarisNavigationReferrerUrlSession").setCurrentUrlInformation(f, u), c(o("PolarisLoginActionOneTapLogin").oneTapLogin({
                        loginNonce: l.nonce,
                        next: (e = m == null ? void 0 : m.url) != null ? e : "/",
                        userId: l.userId
                    }))
                }, n[33] = u, n[34] = c, n[35] = l.nonce, n[36] = l.userId, n[37] = m == null ? void 0 : m.url, n[38] = f, n[39] = N) : N = n[39], P = h({
                    eventNameV2: "login_with_one_tap",
                    label: o("PolarisLoggedOutLandingDialogStrings.react").continueAsUsername(l.username),
                    onClick: N
                }), n[24] = h, n[25] = u, n[26] = c, n[27] = l.nonce, n[28] = l.userId, n[29] = l.username, n[30] = m == null ? void 0 : m.url, n[31] = f, n[32] = P
            } else P = n[32];
            return P
        } else if (a != null && a.username != null) {
            var M;
            if (n[40] !== h || n[41] !== u || n[42] !== c || n[43] !== a.username || n[44] !== (m == null ? void 0 : m.url) || n[45] !== f || n[46] !== e) {
                var w;
                n[48] !== u || n[49] !== c || n[50] !== a.username || n[51] !== (m == null ? void 0 : m.url) || n[52] !== f || n[53] !== e ? (w = function() {
                    var t;
                    o("PolarisNavigationReferrerUrlSession").setCurrentUrlInformation(f, u), c(o("PolarisLoginActionLoginWithFBJSSDK").loginWithFBJSSDK({
                        ctaType: e,
                        loginSource: "logged_out_app_upsell",
                        next: (t = m == null ? void 0 : m.url) != null ? t : "/",
                        pageID: u,
                        source: u
                    }, a.username))
                }, n[48] = u, n[49] = c, n[50] = a.username, n[51] = m == null ? void 0 : m.url, n[52] = f, n[53] = e, n[54] = w) : w = n[54], M = h({
                    eventNameV2: "login_with_fb",
                    label: o("PolarisLoggedOutLandingDialogStrings.react").continueAsUsername(a.username),
                    onClick: w
                }), n[40] = h, n[41] = u, n[42] = c, n[43] = a.username, n[44] = m == null ? void 0 : m.url, n[45] = f, n[46] = e, n[47] = M
            } else M = n[47];
            return M
        } else if (i != null && i.profile_name != null) {
            var A;
            n[55] !== u || n[56] !== (m == null ? void 0 : m.url) || n[57] !== f ? (A = function() {
                var e;
                o("PolarisNavigationReferrerUrlSession").setCurrentUrlInformation(f, u), o("PolarisFBConnectHelpers").redirectToFBOAuth((e = m == null ? void 0 : m.url) != null ? e : "", u)
            }, n[55] = u, n[56] = m == null ? void 0 : m.url, n[57] = f, n[58] = A) : A = n[58];
            var F;
            return n[59] !== h || n[60] !== A ? (F = h({
                eventNameV2: "fb_connect",
                label: o("PolarisAuthStrings").FB_CONTINUE_BUTTON_TEXT,
                onClick: A
            }), n[59] = h, n[60] = A, n[61] = F) : F = n[61], F
        }
        var O;
        return n[62] !== D || n[63] !== x || n[64] !== T || n[65] !== b || n[66] !== E ? (O = D ? T : o("PolarisUA").isMobile() || x ? b : E, n[62] = D, n[63] = x, n[64] = T, n[65] = b, n[66] = E, n[67] = O) : O = n[67], O
    }
    l.usePolarisLoggedOutDialogV2PrimaryCTA = m
}), 98)