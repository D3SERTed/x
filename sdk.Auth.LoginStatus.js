__d("sdk.Auth.LoginStatus", ["Log", "QueryString", "sdk.Auth", "sdk.AuthState", "sdk.AuthStorageUtils", "sdk.AuthUtils", "sdk.Cookie", "sdk.Runtime", "sdk.Scribe", "sdk.SignedRequest", "sdk.feature", "sdk.statusCORS"], function(l, t, n, r, o, a, i) {
    "use strict";
    var e = /^https?:\/\/([\w\.]+)?\.facebook\.com\/?/;
    n("sdk.Runtime").subscribe("AccessToken.change", function(e) {
        !e && n("sdk.Runtime").getLoginStatus() === "connected" && m(null, !0)
    });

    function l(e) {
        if (e.legacyStatusInit ? _.getLoginStatus(function(e) {
                e != null && e.status === "connected" && r("sdk.Scribe").log("jssdk_error", {
                    appId: n("sdk.Runtime").getClientID(),
                    error: "legacy_status_init_success"
                })
            }) : e.status && _.getLoginStatus(), n("sdk.Runtime").getClientID() && n("sdk.Runtime").getUseCookie()) {
            n("sdk.feature")("log_cookies_usage", !1) && r("sdk.Scribe").log("jssdk_error", {
                appId: n("sdk.Runtime").getClientID(),
                error: "jssdk_cookie_toggled_on"
            }), e = r("sdk.Cookie").loadSignedRequest();
            var t;
            if (e) {
                try {
                    t = r("sdk.SignedRequest").parse(e)
                } catch (e) {
                    r("sdk.Cookie").clearSignedRequestCookie()
                }
                t != null && t.user_id != null && n("sdk.Runtime").setCookieUserID(t.user_id)
            }
        }
    }

    function s(e) {
        window.location.protocol !== "https:" && p(e);
        var t = n("sdk.AuthState").getState().timer;
        t && (window.clearTimeout(t), n("sdk.AuthState").setState({
            timer: null
        })), r("sdk.AuthUtils").resetFBAndIGLoginStatus(), t = r("sdk.Cookie").getRaw(r("sdk.AuthUtils").AuthConstants.LOGOUT_COOKIE_PREFIX) === "y";
        var o = d(e),
            a = o.access_token;
        if (o = o.redirect_cancelled, t || o) {
            p(e);
            return
        }
        t = r("sdk.AuthStorageUtils").getLocalStorageTokens(), o = t.fbToken, t = t.igToken, a != null && (c(a, "startsWith", !0, "IG") ? t = a : o = a), n("sdk.Runtime").getShouldLoadFamilyLogin() && n("sdk.feature")("should_enable_ig_login_status_fetch", !1) ? n("sdk.Runtime").getFamilyLoginLoaded() ? r("sdk.AuthUtils").AuthInternalEvent.inform(r("sdk.AuthUtils").AuthConstants.LOAD_XFOA_SUBSCRIBERS) : n("sdk.Runtime").subscribe("FamilyLoginLoaded.change", function(e) {
            e && r("sdk.AuthUtils").AuthInternalEvent.inform(r("sdk.AuthUtils").AuthConstants.LOAD_XFOA_SUBSCRIBERS)
        }) : r("sdk.AuthUtils").AuthInternalEvent.subscribe(r("sdk.AuthUtils").AuthConstants.CORS_FETCH_COMPLETED_EVENT, n("sdk.Auth").setFinalAuthResponse), u(o, t, e)
    }

    function u(e, t, o) {
        n("sdk.statusCORS").getLoginStatusCORS(o, e, n("sdk.AuthState").getState().currentAuthResponse, "facebook"), n("sdk.Runtime").getShouldLoadFamilyLogin() && n("sdk.feature")("should_enable_ig_login_status_fetch", !1) && (t != null ? n("sdk.statusCORS").getLoginStatusCORS(o, t, n("sdk.AuthState").getState().currentAuthResponse, "instagram") : (e = {
            authResponse: null,
            status: "unknown",
            loginSource: "instagram",
            cb: o
        }, r("sdk.AuthUtils").AuthInternalEvent.inform(r("sdk.AuthUtils").AuthConstants.CORS_FETCH_COMPLETED_EVENT, e)))
    }

    function d(t) {
        var o = null,
            a = !1;
        if (n("sdk.Runtime").getLoginStatus() !== "connected" && (document.referrer === "" || e.test(document.referrer))) {
            var i = location.hash.substr(1);
            if (i !== "") {
                var l = n("QueryString").decode(i, !0);
                o = l.access_token;
                var s = l.signed_request;
                if (o != null && r("sdk.AuthUtils").removeLogoutState(), window == top && o != null) {
                    var u = t;
                    t = function(t) {
                        var e;
                        t != null && t.status === "connected" && ((e = t.authResponse) == null ? void 0 : e.accessToken) === o && (delete l.access_token, delete l.code, delete l.signed_request, location.hash = n("QueryString").encode(l), s != null && t.authResponse != null && (t.authResponse.signedRequest = s)), u != null && u(t)
                    }
                }
            }
            i = n("QueryString").decode(location.search), i.error === "access_denied" && (a = !0)
        }
        return {
            access_token: o,
            redirect_cancelled: a
        }
    }

    function m(t, o) {
        o === void 0 && (o = !1);
        var a = n("sdk.Runtime").getClientID();
        if (a == null || a === "") {
            r("Log").warn("FB.getLoginStatus() called before calling FB.init()."), p(t);
            return
        }
        if (!(typeof a == "number" || typeof a == "string") || a === 0 || typeof a == "string" && (a === "0" || !/^\d+$/.test(a))) {
            r("Log").warn("FB.getLoginStatus() not checked for an invalid client ID " + a), p(t);
            return
        }
        if (a = n("sdk.Runtime").getLoginStatus() !== "connected" && e.test(document.referrer) && location.hash.indexOf("cb=") > -1, !a && !o && (a = r("sdk.AuthStorageUtils").getCachedResponse(), a != null)) {
            var i;
            n("sdk.AuthState").setState({
                loadState: "loaded"
            }), n("sdk.Auth").setAuthResponse(a.authResponse, (i = a.status) != null ? i : "unknown", "facebook", !0), r("sdk.AuthUtils").setRevalidateTimer(a.status === "connected" ? r("sdk.AuthUtils").AuthConstants.CONNECTED_REVALIDATE_PERIOD : r("sdk.AuthUtils").AuthConstants.DEFAULT_REVALIDATE_PERIOD)
        }
        if (!o) {
            if (n("sdk.AuthState").getState().loadState === "loaded") {
                t && (i = {
                    authResponse: n("sdk.Auth").getAuthResponse(),
                    status: n("sdk.Runtime").getLoginStatus()
                }, t(i));
                return
            } else if (n("sdk.AuthState").getState().loadState === "loading") {
                t && r("sdk.AuthUtils").AuthInternalEvent.subscribe("FB.loginStatus", t);
                return
            }
        }
        t && r("sdk.AuthUtils").AuthInternalEvent.subscribe("FB.loginStatus", t), n("sdk.AuthState").setState({
            loadState: "loading"
        }), a = function(t) {
            n("sdk.AuthState").setState({
                loadState: "loaded"
            }), r("sdk.AuthUtils").AuthInternalEvent.inform("FB.loginStatus", t), r("sdk.AuthUtils").AuthInternalEvent.clearSubscribers("FB.loginStatus")
        }, s(a)
    }

    function p(e) {
        var t = "unknown";
        n("sdk.Auth").setAuthResponse(null, t, null), t = {
            authResponse: null,
            status: t,
            loginSource: null
        }, e && e(t)
    }
    var _ = {
        getLoginStatus: m,
        fetchLoginStatus: s,
        onSDKInit: l
    };
    t = _, i.default = t
}, 98)