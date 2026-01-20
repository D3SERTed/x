__d("PolarisUA", ["ExecutionEnvironment", "InstagramUserAgent", "UserAgent", "UserAgentDataTyped", "justknobx", "once", "polarisGetAppPlatform"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u() {
        var e = r("UserAgentDataTyped").browserFullVersion,
            t = r("UserAgentDataTyped").browserName;
        return e == null ? t : t + " " + e
    }

    function c() {
        return r("InstagramUserAgent").is_mobile
    }

    function d() {
        return !c()
    }

    function m() {
        return r("InstagramUserAgent").is_ipad
    }

    function p() {
        return r("InstagramUserAgent").is_ig_carbon
    }
    var _ = (s = r("once"))(function() {
            return g() && b()
        }),
        f = s(function() {
            return (e || (e = r("ExecutionEnvironment"))).canUseDOM ? r("InstagramUserAgent").user_agent.includes("Windows NT") && window.matchMedia("(display-mode: standalone)").matches : !1
        }),
        g = s(function() {
            return (e || (e = r("ExecutionEnvironment"))).canUseDOM ? window.matchMedia("(display-mode: standalone)").matches || f() : !1
        }),
        h = s(function() {
            return d() && g()
        });

    function y() {
        return r("InstagramUserAgent").is_edge
    }

    function C() {
        return r("InstagramUserAgent").is_edge_chromium_based
    }

    function b() {
        return r("InstagramUserAgent").is_oculus_browser
    }

    function v() {
        return r("InstagramUserAgent").is_opera
    }

    function S() {
        return r("UserAgent").isBrowser("Opera < 50")
    }

    function R() {
        return r("InstagramUserAgent").is_ig_webview
    }

    function L() {
        return r("InstagramUserAgent").is_barcelona_webview
    }

    function E() {
        return r("InstagramUserAgent").is_twitter_webview
    }

    function k() {
        return r("InstagramUserAgent").is_webview
    }

    function I() {
        return r("InstagramUserAgent").is_in_app_browser
    }

    function T() {
        return c() && o("polarisGetAppPlatform").isAndroid() ? r("InstagramUserAgent").user_agent.includes("Pinterest") || r("InstagramUserAgent").user_agent.includes("Snapchat") && !r("justknobx")._("2928") : c() && o("polarisGetAppPlatform").isIOS() ? r("InstagramUserAgent").user_agent.includes("Pinterest") : !1
    }

    function D() {
        return r("InstagramUserAgent").is_uc_browser
    }

    function x() {
        return r("UserAgent").isBrowser("UCBrowser < 12")
    }

    function $() {
        return r("InstagramUserAgent").is_chrome
    }

    function P() {
        return r("InstagramUserAgent").is_firefox
    }

    function N() {
        return r("InstagramUserAgent").is_safari
    }
    var M = s(function() {
        var t = "(touch-enabled),(-webkit-touch-enabled),(-moz-touch-enabled),(-o-touch-enabled),(-ms-touch-enabled),(heartz)";
        return "ontouchstart" in window || window.DocumentTouch && document instanceof window.DocumentTouch ? !0 : (e || (e = r("ExecutionEnvironment"))).canUseDOM ? window.matchMedia(t).matches : !1
    });

    function w() {
        var e;
        return !!(r("UserAgent").isPlatform("Android") && r("UserAgent").isBrowser("Chrome") && ((e = r("UserAgentDataTyped").browserFullVersion) == null ? void 0 : e.startsWith("66.0.")) === !0)
    }

    function A() {
        return r("UserAgent").isPlatform("Android < 6") || r("UserAgent").isPlatform("iOS < 11")
    }

    function F() {
        return r("InstagramUserAgent").is_vapid_eligible
    }

    function O() {
        return r("InstagramUserAgent").is_mobile_safari
    }

    function B() {
        return r("InstagramUserAgent").is_supported_browser
    }

    function W() {
        return r("InstagramUserAgent").is_macos
    }
    l.getBrowserString = u, l.isMobile = c, l.isDesktop = d, l.isIpad = m, l.isIgCarbon = p, l.isOculusPWA = _, l.isWindowsPWA = f, l.isPWA = g, l.isDesktopPWA = h, l.isEdge = y, l.isEdgeChromiumBased = C, l.isOculusBrowser = b, l.isOpera = v, l.isOperaWithUnsupportedFullscreen = S, l.isIGWebview = R, l.isBarcelonaWebview = L, l.isTwitterWebview = E, l.isWebview = k, l.isInAppBrowser = I, l.isBrokenDeeplinkingInAppBrowser = T, l.isUCBrowser = D, l.isUCBrowserWithUnsupportedFullscreen = x, l.isChrome = $, l.isFirefox = P, l.isSafari = N, l.isTouchDevice = M, l.isChromeWithBuggyInputFile = w, l.isBrowserWithFlexboxRelativeHeightIssue = A, l.isVapidEligible = F, l.isMobileSafari = O, l.isSupportedBrowser = B, l.isMacOS = W
}), 98)