__d("PolarisLoginActionLoginWithFBJSSDK", ["FBLogger", "PolarisFBConnectActions", "PolarisFBConnectHelpers", "PolarisInstajax", "PolarisLoginActionLoginWithFBAccessToken"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = null;
        t ? t instanceof o("PolarisInstajax").AjaxError && t.statusCode !== null && t.statusCode !== 0 ? n = "AjaxError:\n      " + String(t.networkError) + "\n      " + String(t.statusCode) + "\n      " + String(t.responseText) : n = String(t.name) + ":\n      " + String(t.message) : n = "Unknown error", r("FBLogger")("ig_web").mustfix("loginWithFBJSSDK fallback.\n    Arguments: (" + String(e.skipped) + ", " + e.source + ")\n    " + n + ".")
    }

    function s(t, n, r) {
        return function(a) {
            return o("PolarisFBConnectHelpers").connectToFacebook(!0).then(function(e) {
                r && r("login_success");
                var i = e.authResponse,
                    l = e.status;
                a(o("PolarisFBConnectActions").receiveFBStatus(l, i)), a(o("PolarisLoginActionLoginWithFBAccessToken").loginWithFBAccessToken(t, n))
            }).catch(function(n) {
                r && r("login_failed"), e(t, n), o("PolarisFBConnectHelpers").redirectToFBOAuth("/", "fbconnect_login")
            })
        }
    }
    l.loginWithFBJSSDK = s
}), 98)