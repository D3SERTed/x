__d("PolarisLoggedInAppBanner.react", ["cx", "HeroInteractionIgnoreWithDiv.react", "IGDSBox.react", "IGDSIconButton.react", "IGDSXPanoFilledIcon.react", "PolarisAppInstallConstants", "PolarisAppInstallStrings", "PolarisConfig", "PolarisDismissEntry", "PolarisGenericStrings", "PolarisIGCoreButton.react", "PolarisIgLiteCarbonUpsellsUtils", "PolarisIsLoggedIn", "PolarisLoggedInCtaLogger", "PolarisNavigationLayoutContext", "PolarisUA", "polarisGetAppPlatform", "polarisLogAction", "react", "react-compiler-runtime", "usePolarisOpenApp"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useCallback,
        m = c.useEffect,
        p = c.useState,
        _ = "logged_in_banner";

    function f(e) {
        var t = o("react-compiler-runtime").c(23),
            n = p(!1),
            a = n[0],
            i = n[1],
            l = e.pageID,
            s = e.viewer,
            c;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible(), t[0] = c) : c = t[0];
        var d = c,
            f;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (f = o("PolarisDismissEntry").isDismissed(o("PolarisDismissEntry").USE_THE_APP_LI_BANNER), t[1] = f) : f = t[1];
        var g = p(f),
            h = g[0],
            y = g[1],
            C = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            b = C.navigationPosition,
            v;
        t[2] !== h || t[3] !== l || t[4] !== (s == null ? void 0 : s.isProfessionalAccount) ? (v = function() {
            var e, t = (e = s == null ? void 0 : s.isProfessionalAccount) != null ? e : !1;
            return t && o("polarisGetAppPlatform").isIOS() && o("PolarisConfig").getCountryCode() === "US" ? !0 : !o("PolarisIsLoggedIn").isLoggedIn() || !o("PolarisUA").isMobile() || !o("PolarisAppInstallConstants").ALLOWLISTED_PAGE_IDS.includes(l) || h
        }, t[2] = h, t[3] = l, t[4] = s == null ? void 0 : s.isProfessionalAccount, t[5] = v) : v = t[5], s == null || s.isProfessionalAccount;
        var S = v,
            R, L;
        t[6] !== S || t[7] !== a || t[8] !== l ? (R = function() {
            !S() && !a && (r("polarisLogAction")("appBannerImpression", {
                platform: o("polarisGetAppPlatform").getAppPlatform(),
                source: l,
                type: _
            }), o("PolarisLoggedInCtaLogger").logLoggedInCtaEvent({
                containermodule: l,
                ctaType: "app_banner",
                ctaVersion: d ? "instagramlitecarbon" : "use_the_app",
                eventName: "impression"
            }), i(!0))
        }, L = [d, S, a, l], t[6] = S, t[7] = a, t[8] = l, t[9] = R, t[10] = L) : (R = t[9], L = t[10]), m(R, L);
        var E = r("usePolarisOpenApp")(),
            k;
        t[11] !== E || t[12] !== l ? (k = function(t) {
            t.preventDefault(), r("polarisLogAction")("appBannerClick", {
                platform: o("polarisGetAppPlatform").getAppPlatform(),
                source: l,
                type: _
            }), o("PolarisLoggedInCtaLogger").logLoggedInCtaEvent({
                containermodule: l,
                ctaType: "app_banner",
                ctaVersion: d ? "instagramlitecarbon" : "use_the_app",
                eventName: "click"
            }), E()
        }, t[11] = E, t[12] = l, t[13] = k) : k = t[13];
        var I = k,
            T;
        t[14] !== l ? (T = function(t) {
            t.preventDefault(), r("polarisLogAction")("appBannerDismiss", {
                platform: o("polarisGetAppPlatform").getAppPlatform(),
                source: l,
                type: _
            }), o("PolarisLoggedInCtaLogger").logLoggedInCtaEvent({
                containermodule: l,
                ctaType: "app_banner",
                ctaVersion: d ? "instagramlitecarbon" : "use_the_app",
                eventName: "dismiss"
            }), y(!0), o("PolarisDismissEntry").setDismissEntry(o("PolarisDismissEntry").USE_THE_APP_LI_BANNER)
        }, t[14] = l, t[15] = T) : T = t[15];
        var D = T,
            x;
        t[16] !== I || t[17] !== D || t[18] !== S || t[19] !== b ? (x = S() ? null : u.jsx("div", {
            className: "_acc8" + (b === "bottom" ? " _abpk" : "") + (b !== "bottom" ? " _ag6v" : ""),
            children: u.jsxs(r("IGDSBox.react"), {
                alignItems: "center",
                justifyContent: "center",
                paddingY: 2,
                position: "relative",
                width: "100%",
                children: [u.jsx(r("IGDSBox.react"), {
                    padding: 1,
                    position: "absolute",
                    right: !0,
                    top: !0,
                    children: u.jsx(r("IGDSIconButton.react"), {
                        onClick: D,
                        children: u.jsx(r("IGDSXPanoFilledIcon.react"), {
                            alt: o("PolarisGenericStrings").CLOSE_TEXT,
                            color: "ig-secondary-text",
                            size: 12
                        })
                    })
                }), u.jsx(r("IGDSBox.react"), {
                    paddingX: 6,
                    position: "relative",
                    children: u.jsx(r("PolarisIGCoreButton.react"), {
                        borderless: !0,
                        onClick: I,
                        children: d ? o("PolarisAppInstallStrings").USE_INSTAGRAM_LITE_CARBON_CTA : o("PolarisAppInstallStrings").NEW_CTA_USE_THE_APP
                    })
                })]
            })
        }), t[16] = I, t[17] = D, t[18] = S, t[19] = b, t[20] = x) : x = t[20];
        var $;
        return t[21] !== x ? ($ = u.jsx(r("HeroInteractionIgnoreWithDiv.react"), {
            children: x
        }), t[21] = x, t[22] = $) : $ = t[22], $
    }
    l.default = f
}), 98)