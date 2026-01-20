__d("PolarisLoggedOutCallToAction.react", ["InstagramSEOCrawlBot", "PolarisConfig", "PolarisConsentQEHelpers", "PolarisCredentialManager.react", "PolarisLoggedOutAppDialog.react", "PolarisLoggedOutCtaDismissLogger", "PolarisLoggedOutCtaImpressionLogger", "PolarisLoggedOutDialogV2.react", "PolarisQueryParams", "PolarisReactRedux.react", "PolarisRoutePropUtils", "PolarisUA", "PolarisUpsellActions", "polarisCookieModalReducer", "polarisSupportsCredentialManagement", "react", "react-compiler-runtime", "useCurrentRoute", "useHideLandingUpsellForBoundaryTest", "usePolarisFBConnectedUser", "usePolarisFingerprintingDisclosureSeen", "usePolarisOneTapLoginInfo", "usePolarisPageID", "useShouldShowLoggedOutCallToAction", "useShouldShowLoggedOutLandingDialogV2CTA"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = u.useEffect,
        p = u.useMemo,
        _ = u.useState;

    function f() {
        var e, t = o("react-compiler-runtime").c(36),
            n = o("PolarisReactRedux.react").useDispatch(),
            a = r("usePolarisPageID")(),
            i = d(o("PolarisRoutePropUtils").PolarisRoutePropContext),
            l = _(!1),
            u = l[0],
            c = l[1],
            p = r("usePolarisFBConnectedUser")(),
            f = r("usePolarisOneTapLoginInfo")(),
            h = o("PolarisReactRedux.react").useSelector(g),
            y = r("usePolarisFingerprintingDisclosureSeen")(),
            C = y[1],
            b = r("useShouldShowLoggedOutCallToAction")(),
            v;
        t[0] !== (i == null ? void 0 : i.routePropQE) ? (v = i == null ? void 0 : i.routePropQE.getBool("isNonReboundBrowserLandingUpsell"), t[0] = i == null ? void 0 : i.routePropQE, t[1] = v) : v = t[1];
        var S = v,
            R = r("useShouldShowLoggedOutLandingDialogV2CTA")(a),
            L;
        e: {
            if (o("PolarisUA").isDesktop()) {
                if (f != null) {
                    L = "one_tap_megaphone";
                    break e
                } else if (p != null) {
                    L = "fb_connected_megaphone";
                    break e
                }
                L = "megaphone";
                break e
            }
            L = "app_dialog"
        }
        var E = L,
            k;
        t[2] !== a || t[3] !== E ? (k = function() {
            E != null && o("PolarisLoggedOutCtaDismissLogger").logLoggedOutCtaDismissEvent("dialog", a)
        }, t[2] = a, t[3] = E, t[4] = k) : k = t[4];
        var I = k,
            T;
        t[5] !== n || t[6] !== I || t[7] !== C ? (T = function() {
            c(!0), n(o("PolarisUpsellActions").dismissLoggedOutHalfSheet()), I(), o("PolarisConsentQEHelpers").shouldShowIPFingerPrintingDisclosure() && (C(), n({
                type: "IP_FINGERPRINTING_DISMISSED"
            }))
        }, t[5] = n, t[6] = I, t[7] = C, t[8] = T) : T = t[8];
        var D = T,
            x = r("useCurrentRoute")(),
            $;
        e: {
            switch (E) {
                case "app_dialog": {
                    var P;
                    t[9] !== D || t[10] !== S || t[11] !== a || t[12] !== R || t[13] !== E ? (P = o("PolarisConfig").isMsiteLoggedOutUserFromServer() || R ? s.jsx(r("PolarisLoggedOutDialogV2.react"), {
                        dialogType: "landing_page_mweb",
                        onDismiss: D,
                        variantShownV2: S ? "non_rebound_login_dialog" : "dialog"
                    }, a) : s.jsx(r("PolarisLoggedOutAppDialog.react"), {
                        onDismiss: D,
                        variantShown: E,
                        variantShownV2: "dialog"
                    }, a), t[9] = D, t[10] = S, t[11] = a, t[12] = R, t[13] = E, t[14] = P) : P = t[14], $ = P;
                    break e
                }
            }
            $ = null
        }
        var N = $,
            M = o("PolarisReactRedux.react").useSelector(o("polarisCookieModalReducer").isUserConsentModalVisible),
            w;
        if (t[15] !== a || t[16] !== (x == null || (e = x.rootView) == null || (e = e.props) == null ? void 0 : e.media_id)) {
            var A;
            w = function(t) {
                var e;
                if (a !== "postPage") return !1;
                var n = x == null || (e = x.rootView) == null || (e = e.props) == null ? void 0 : e.media_id;
                return n == null ? !1 : !t.posts.byId.has(n)
            }, t[15] = a, t[16] = x == null || (A = x.rootView) == null || (A = A.props) == null ? void 0 : A.media_id, t[17] = w
        } else w = t[17];
        var F = o("PolarisReactRedux.react").useSelector(w),
            O = h === void 0,
            B = o("useHideLandingUpsellForBoundaryTest").useHideLandingUpsellForBoundaryTest(),
            W;
        t[18] !== N || t[19] !== O || t[20] !== F || t[21] !== M || t[22] !== u || t[23] !== B || t[24] !== b || t[25] !== R ? (W = N == null || u || o("PolarisQueryParams").hasBannerHiddenUrlParam() || O || M || F || r("InstagramSEOCrawlBot").is_allowlisted_crawl_bot || !b && !R || B, t[18] = N, t[19] = O, t[20] = F, t[21] = M, t[22] = u, t[23] = B, t[24] = b, t[25] = R, t[26] = W) : W = t[26];
        var q = W,
            U, V;
        t[27] !== a || t[28] !== q || t[29] !== E ? (U = function() {
            q || o("PolarisLoggedOutCtaImpressionLogger").logLoggedOutCtaImpressionEvent("dialog", a, {
                isDismissible: E === "megaphone" || E === "one_tap_megaphone" || E === "fb_connected_megaphone" || E === "app_dialog"
            })
        }, V = [a, E, q], t[27] = a, t[28] = q, t[29] = E, t[30] = U, t[31] = V) : (U = t[30], V = t[31]), m(U, V);
        var H;
        return t[32] !== N || t[33] !== a || t[34] !== q ? (H = q ? null : s.jsxs(s.Fragment, {
            children: [r("polarisSupportsCredentialManagement")() && s.jsx(r("PolarisCredentialManager.react"), {
                analyticsContext: a,
                enabled: !0,
                mediation: "optional"
            }), N]
        }), t[32] = N, t[33] = a, t[34] = q, t[35] = H) : H = t[35], H
    }

    function g(e) {
        return e.auth.isFBLoggedIn
    }
    l.default = f
}), 98)