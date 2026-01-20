__d("RTWebIncomingRingConfiguration", ["MWSCastingCenterUtils", "OCCastingZenonUtils", "UserAgent", "ZenonAppProvider", "ZenonRTWebBrowserFeatureSupport", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = function(t, n) {
            return function() {
                return r("UserAgent").isBrowser(t) && (n == null || n)
            }
        },
        s = [e("Chrome >= 77", !0), e("Chrome >= 87"), e("Edge (Chromium Based) >= 79"), e("Edge PWA (Chromium Based) >= 79"), e("Opera >= 67"), e("Firefox >= 70"), e("Safari >= 16", !0), e("Oculus Browser >= 7", r("gkx")("24228")), o("OCCastingZenonUtils").isBrowserSupportedForMobileWebCasting, o("MWSCastingCenterUtils").isBrowserSupportedForMobileManagedCasting];
    (o("ZenonAppProvider").isMetaAI() || o("ZenonAppProvider").isMDCApp() || o("ZenonAppProvider").isWidgetLiveChatApp()) && (s.push(e("Mobile Safari >= 16")), s.push(e("Chrome for iOS >= 130")), s.push(e("Facebook for iOS >= 400")), s.push(e("Facebook for Android")));
    var u = s.some(function(e) {
        return e()
    });

    function c() {
        return s.some(function(e) {
            return e()
        })
    }

    function d() {
        return u
    }

    function m() {
        return r("gkx")("23430") && o("ZenonRTWebBrowserFeatureSupport").isInsertableStreamsSupported()
    }
    l.isSupportedClient_TEST_ONLY = c, l.isSupportedClient = d, l.isE2EESupportedClient = m
}), 98)