__d("sdk.statusCORS", ["Log", "UrlMap", "sdk.AuthState", "sdk.AuthStorageUtils", "sdk.AuthUtils", "sdk.Impressions", "sdk.Runtime", "sdk.Scribe", "sdk.URI", "sdk.feature", "sdk.getContextType"], function(s, t, n, r, o, a, i) {
    "use strict";
    var e = 6e4,
        l = 114;

    function s(t, o, a, i) {
        i === void 0 && (i = "facebook");
        var s = p(o),
            m = Date.now();

        function g() {
            var e = new XMLHttpRequest;
            e && (e.open("GET", s.toString(), !0), e.withCredentials = !0, e.onreadystatechange = function() {
                if (e.readyState === 4) {
                    if (n("sdk.feature")("e2e_ping_tracking", !0)) {
                        var o = {
                            init: m,
                            close: Date.now(),
                            method: "cors"
                        };
                        r("Log").debug("e2e: %s", c("JSON", "stringify", !1, o)), r("sdk.Impressions").log(l, {
                            payload: o
                        })
                    }
                    e.status === 200 ? u(t, (o = e.getResponseHeader("fb-s")) != null ? o : "unknown", (o = e.getResponseHeader("fb-ar")) != null ? o : "{}", i) : d(t, e.status, a, i)
                }
            }, e.send())
        }

        function h() {
            _(i) || window.setTimeout(function() {
                f(i === "facebook" ? "instagram" : "facebook"), n("sdk.AuthState").setState({
                    shouldSecondLoginRequestTimeOut: !0
                })
            }, e)
        }

        function y() {
            window.fetch(s.toString(), {
                referrer: "/",
                mode: "cors",
                credentials: "include"
            }).then(function(e) {
                if (n("sdk.AuthState").getState().shouldSecondLoginRequestTimeOut) {
                    n("sdk.AuthState").setState({
                        shouldSecondLoginRequestTimeOut: !1
                    });
                    return
                }
                if (h(), e.status === 200) {
                    var r;
                    u(t, (r = e.headers.get("fb-s")) != null ? r : "unknown", (r = e.headers.get("fb-ar")) != null ? r : "{}", i)
                } else d(t, e.status, a, i)
            }).catch(function(e) {
                if (n("sdk.AuthState").getState().shouldSecondLoginRequestTimeOut) {
                    n("sdk.AuthState").setState({
                        shouldSecondLoginRequestTimeOut: !1
                    });
                    return
                }
                h(), d(t, 0, a, i)
            })
        }
        typeof window.fetch == "function" ? y() : g()
    }

    function u(e, t, o, a) {
        switch (a === void 0 && (a = "facebook"), t) {
            case "connected":
                o = c("JSON", "parse", !1, o);
                var i = {
                    accessToken: o.access_token,
                    userID: o.user_id,
                    expiresIn: Number(o.expires_in),
                    signedRequest: o.signed_request,
                    graphDomain: o.graph_domain
                };
                o.enforce_https != null && n("sdk.Runtime").setEnforceHttps(!0), o.data_access_expiration_time != null && (i.data_access_expiration_time = Number(o.data_access_expiration_time)), o.base_domain != null && r("sdk.AuthUtils").setBaseDomain(o.base_domain), r("sdk.AuthUtils").setGraphDomain(o.graph_domain), r("sdk.AuthStorageUtils").setLocalStorageToken(i, o.long_lived_token), r("sdk.AuthUtils").removeLogoutState(), o = {
                    authResponse: i,
                    status: t,
                    loginSource: a,
                    cb: e
                }, r("sdk.AuthUtils").AuthInternalEvent.inform(r("sdk.AuthUtils").AuthConstants.CORS_FETCH_COMPLETED_EVENT, o);
                break;
            case "not_authorized":
            case "unknown":
            default:
                i = {
                    authResponse: null,
                    status: t,
                    loginSource: a,
                    cb: e
                }, r("sdk.AuthUtils").AuthInternalEvent.inform(r("sdk.AuthUtils").AuthConstants.CORS_FETCH_COMPLETED_EVENT, i)
        }
    }

    function d(e, t, o, a) {
        a === void 0 && (a = "facebook"), t === 0 ? (n("sdk.feature")("cors_status_fetch_cancel_tracking", !1) && r("sdk.Scribe").log("jssdk_error", {
            appId: n("sdk.Runtime").getClientID(),
            error: "CORS_STATUS_FETCH_CANCELLED",
            extra: {
                message: "Status 0 returned."
            }
        }), r("Log").error("Error retrieving login status, fetch cancelled.")) : (r("sdk.Scribe").log("jssdk_error", {
            appId: n("sdk.Runtime").getClientID(),
            error: "CORS_STATUS_FETCH",
            extra: {
                message: "HTTP Status Code " + t
            }
        }), r("Log").error("Error retrieving login status, HTTP status code: " + t)), t = m(), t && t === a ? (t = {
            authResponse: o,
            status: n("sdk.Runtime").getLoginStatus(),
            loginSource: a,
            cb: e,
            shouldSetAuthResponse: !1
        }, r("sdk.AuthUtils").AuthInternalEvent.inform(r("sdk.AuthUtils").AuthConstants.CORS_FETCH_COMPLETED_EVENT, t)) : (o = {
            authResponse: null,
            status: "unknown",
            loginSource: a,
            cb: e,
            shouldSetAuthResponse: !1
        }, r("sdk.AuthUtils").AuthInternalEvent.inform(r("sdk.AuthUtils").AuthConstants.CORS_FETCH_COMPLETED_EVENT, o))
    }

    function m() {
        var e = n("sdk.AuthState").getState().currentAuthResponse;
        return e ? r("sdk.AuthUtils").isInstagramLogin(e) ? "instagram" : "facebook" : null
    }

    function p(e) {
        if (e = new(n("sdk.URI"))(r("UrlMap").resolve("www").replace("web.", "www.") + "/x/oauth/status").addQueryData("client_id", n("sdk.Runtime").getClientID()).addQueryData("input_token", e).addQueryData("redirect_uri", window.location.href).addQueryData("origin", n("sdk.getContextType")()).addQueryData("sdk", "joey").addQueryData("wants_cookie_data", n("sdk.Runtime").getUseCookie()), window.location.ancestorOrigins) {
            var t = window.location.ancestorOrigins;
            if (t.length > 0) {
                for (var o = "", a = 0; a < t.length; a++) o += t[a], o += ",";
                e.addQueryData("ancestor_origins", o.slice(0, -1))
            }
        }
        return e
    }

    function _(e) {
        var t = n("sdk.AuthState").getState().mixedAuthState;
        switch (e) {
            case "facebook":
                return (t == null ? void 0 : t.fbLoginStatus) === null && (t == null ? void 0 : t.igLoginStatus) !== null;
            case "instagram":
                return (t == null ? void 0 : t.igLoginStatus) === null && (t == null ? void 0 : t.fbLoginStatus) !== null;
            default:
                return !1
        }
    }

    function f(e) {
        var t = n("sdk.AuthState").getState().mixedAuthState;
        (t == null ? void 0 : t.fbLoginStatus) != null && (t == null ? void 0 : t.igLoginStatus) != null || (t = {
            authResponse: null,
            status: "unknown",
            loginSource: e
        }, r("sdk.AuthUtils").AuthInternalEvent.inform("xFoAFetchCompleted", t))
    }
    t = {
        getLoginStatusCORS: s
    }, o = t, i.default = o
}, 98)