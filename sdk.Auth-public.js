__d("sdk.Auth-public", ["FB", "sdk.Auth", "sdk.Auth.LoginStatus", "sdk.AuthUtils", "sdk.Event", "sdk.Runtime", "sdk.ui", "sdk.warnInsecure"], function(e, t, n, r, o, a, i) {
    "use strict";

    function e() {
        n("FB").provide("", {
            getLoginStatus: function() {
                return n("sdk.warnInsecure")("getLoginStatus"), n("sdk.Auth.LoginStatus").getLoginStatus.apply(n("sdk.Auth"), arguments)
            },
            getAuthResponse: function() {
                return n("sdk.warnInsecure")("getAuthResponse"), n("sdk.Auth").getAuthResponse()
            },
            getAccessToken: function() {
                return n("sdk.warnInsecure")("getAccessToken"), n("sdk.Runtime").getAccessToken() || null
            },
            getUserID: function() {
                return n("sdk.warnInsecure")("getUserID"), n("sdk.Runtime").getUserID() || n("sdk.Runtime").getCookieUserID()
            },
            login: function(t, r) {
                n("sdk.warnInsecure")("login"), n("sdk.Auth").login(t, r)
            },
            logout: function(t) {
                n("sdk.ui")({
                    method: "auth.logout",
                    display: "hidden"
                }, t)
            }
        }), n("sdk.Auth").subscribe("logout", c(r("sdk.Event").fire, "bind", !0, r("sdk.Event"), "auth.logout")), n("sdk.Auth").subscribe("login", c(r("sdk.Event").fire, "bind", !0, r("sdk.Event"), "auth.login")), n("sdk.Auth").subscribe("authresponse.change", c(r("sdk.Event").fire, "bind", !0, r("sdk.Event"), "auth.authResponseChange")), n("sdk.Auth").subscribe("status.change", c(r("sdk.Event").fire, "bind", !0, r("sdk.Event"), "auth.statusChange")), n("sdk.Auth").subscribe("loginDenied", c(r("sdk.Event").fire, "bind", !0, r("sdk.Event"), "auth.denied")), n("sdk.Auth").subscribe("loginError", c(r("sdk.Event").fire, "bind", !0, r("sdk.Event"), "auth.error")), n("sdk.Runtime").subscribe("AccessToken.change", function(e) {
            !e && n("sdk.Runtime").getLoginStatus() === "connected" && n("sdk.Auth.LoginStatus").getLoginStatus(null, !0)
        }), r("sdk.AuthUtils").AuthInternalEvent.subscribe(r("sdk.AuthUtils").AuthConstants.REVALIDATE_TIMER_TIMEOUT, function(e) {
            n("sdk.Auth.LoginStatus").fetchLoginStatus(function() {})
        }), r("sdk.Event").subscribe("init:post", function(e) {
            n("sdk.Auth.LoginStatus").onSDKInit(e)
        })
    }
    t = {
        init: e
    }, o = t, i.default = o
}, 98)