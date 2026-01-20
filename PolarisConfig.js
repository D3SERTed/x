__d("PolarisConfig", ["DTSGUtils", "ExecutionEnvironment", "InstagramSEOCrawlBot", "InstagramSecurityConfig", "PolarisConfigConstants", "PolarisCookies", "PolarisExperimentUtils", "PolarisIsLoggedIn", "PolarisPrivacyFlowTrigger", "PolarisSiteData", "PolarisUA", "PolarisViewer", "component-cookie", "err", "getErrorSafe", "gkx", "justknobx", "memoize"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = null;

    function u(e) {
        var t = babelHelpers.extends({}, e);
        s = t
    }

    function c(e) {
        if (!s) try {
            throw r("err")("Accessing config before it has been initialized")
        } catch (e) {
            var t = r("getErrorSafe")(e);
            t.framesToPop = 1, t.name = "Config Error", window.__bufferedErrors && window.__bufferedErrors.push({
                error: t
            })
        }
        try {
            return e(s || window._sharedData || window.__initialData.data)
        } catch (e) {
            return null
        }
    }

    function d() {
        return window && window._cached_shared_Data ? window._cached_shared_Data : {}
    }
    var m = r("memoize")(function() {
        return (e || (e = r("ExecutionEnvironment"))).canUseDOM && o("PolarisUA").isMobile() && window.matchMedia("(display-mode: standalone)").matches
    });

    function p() {
        return o("PolarisUA").isOculusPWA() ? o("PolarisConfigConstants").instagramOculusPWAAppId : o("PolarisUA").isDesktop() ? o("PolarisConfigConstants").instagramWebDesktopFBAppId : o("PolarisConfigConstants").instagramWebFBAppId
    }

    function _() {
        return o("PolarisConfigConstants").appVersionForLogging
    }

    function f() {
        return o("PolarisUA").isDesktop() ? o("PolarisConfigConstants").instagramWebDesktopFBAppId + "|" + o("PolarisConfigConstants").instagramWebDesktopClientToken : o("PolarisConfigConstants").instagramWebFBAppId + "|" + o("PolarisConfigConstants").instagramWebClientToken
    }

    function g() {
        return r("PolarisViewer").data
    }

    function h() {
        return r("PolarisViewer").id
    }

    function y() {
        var e;
        return (e = h()) != null ? e : "0"
    }

    function C() {
        var e;
        return (e = r("PolarisViewer").data) == null ? void 0 : e.fbid
    }

    function b() {
        return r("component-cookie")(o("PolarisCookies").PolarisKnownCookies.CSRF_TOKEN) || r("InstagramSecurityConfig").csrf_token
    }

    function v() {
        var e = b();
        return e ? r("DTSGUtils").getNumericValue(e) : ""
    }

    function S() {
        return r("PolarisSiteData").country_code
    }
    var R = r("memoize")(function() {
        return S() === "DE"
    });

    function L() {
        if (o("PolarisIsLoggedIn").isLoggedIn()) return !1;
        var e = D();
        return e != null
    }

    function E() {
        return !o("PolarisIsLoggedIn").isLoggedIn() && !r("InstagramSEOCrawlBot").is_allowlisted_crawl_bot
    }

    function k() {
        return E() && o("PolarisUA").isMobile()
    }

    function I() {
        return o("PolarisIsLoggedIn").isLoggedIn() || !T()
    }

    function T() {
        return r("gkx")("12547")
    }

    function D() {
        return x() === !0 ? "DSA" : $() === !0 ? "UKOSA" : P() === !0 ? "JAPAN_IDPA" : N() === !0 ? "CA_SMT" : null
    }

    function x() {
        return r("gkx")("5380")
    }

    function $() {
        return r("gkx")("1196")
    }

    function P() {
        return r("gkx")("10133")
    }

    function N() {
        return r("gkx")("20053")
    }

    function M() {
        var e;
        return ((e = r("PolarisViewer").data) == null ? void 0 : e.probably_has_app) === !0
    }

    function w() {
        return r("PolarisPrivacyFlowTrigger").data
    }

    function A() {
        var e, t, n, r = (e = (t = w()) == null ? void 0 : t.web_exclude_paths) != null ? e : [],
            o = r.some(function(e) {
                return window.location.pathname.startsWith(e)
            });
        return o ? null : (n = w()) == null ? void 0 : n.mobile_deeplink
    }

    function F() {
        return A() != null
    }

    function O() {
        var e;
        return r("justknobx")._("1980") ? null : (e = r("PolarisViewer").data) == null ? void 0 : e.badge_count
    }

    function B() {
        return r("PolarisSiteData").device_id
    }

    function W() {
        return c(function(e) {
            return e.platform_install_badge_links
        })
    }

    function q() {
        return r("PolarisSiteData").send_device_id_header
    }

    function U() {
        return r("PolarisExperimentUtils").is_logged_out_user
    }

    function V() {
        return (U() || H()) && o("PolarisUA").isMobile()
    }

    function H() {
        return o("PolarisUA").isMobile() && !o("PolarisIsLoggedIn").isLoggedIn() && r("InstagramSEOCrawlBot").should_align_crawler_ui_with_user_ui_for_profile
    }
    l.setRawConfig = u, l.getCachedSharedData = d, l.isProgressiveWebApp = m, l.getIGAppID = p, l.getAppVersion = _, l.getGraphTokenForApp = f, l.getViewerData_DO_NOT_USE = g, l.getViewerId = h, l.getViewerIdOrZero = y, l.getViewerFbid = C, l.getCSRFToken = b, l.getSprinkleToken = v, l.getCountryCode = S, l.isGermanyCountryCode = R, l.isLoggedOutFRXEligible = L, l.isLoggedOutUser = E, l.isLoggedOutUserMobile = k, l.isEligibleForCSReporting = I, l.isLegacyLoggedOutReportingDisabled = T, l.getLoggedOutReportingVariantForUser = D, l.isDSALoggedOutReportEligible = x, l.isUKOSALoggedOutReportEligible = $, l.isJapanIDPALoggedOutReportEligible = P, l.isCaSMTLoggedOutReportEligible = N, l.probablyHasApp = M, l.getPrivacyFlowTrigger = w, l.getPrivacyFlowTriggerDeeplink = A, l.shouldUsePrivacyFlowTrigger = F, l.getInitialDirectBadgeCountAsJSONString = O, l.getDeviceId = B, l.getPlatformInstallBadgeLinks = W, l.sendDeviceIdHeader = q, l.isLoggedOutUserFromServer = U, l.isMsiteLoggedOutUserFromServer = V, l.shouldAlignCrawlerUIWithUserUIForProfile = H
}), 98)