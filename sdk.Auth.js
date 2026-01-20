__d("sdk.Auth", ["Log", "UrlMap", "sdk.AuthState", "sdk.AuthStorageUtils", "sdk.AuthUtils", "sdk.Cookie", "sdk.Frictionless", "sdk.LoggingUtils", "sdk.Runtime", "sdk.Scribe", "sdk.SignedRequest", "sdk.URI", "sdk.ui"], function(o, t, n, r, l, m, i) {
    t("sdk.Frictionless");
    var e = 5 * 1e3;

    function o(e, t) {
        t && t.perms && !t.scope && (t.scope = t.perms, delete t.perms, r("Log").warn("OAuth2 specification states that 'perms' should now be called 'scope'.  Please update."));
        var o = n("sdk.Runtime").isEnvironment(n("sdk.Runtime").ENVIRONMENTS.CANVAS) || n("sdk.Runtime").isEnvironment(n("sdk.Runtime").ENVIRONMENTS.PAGETAB);
        n("sdk.ui")(d.extends({
            method: "permissions.oauth",
            display: o ? "async" : "popup",
            domain: location.hostname
        }, t || {}), e)
    }

    function a(e) {
        switch (e) {
            case "connected":
                return "connected";
            case "not_authorized":
                return "not_authorized";
            default:
                return "unknown"
        }
    }

    function l(e) {
        (e == null ? void 0 : e.shouldSetAuthResponse) !== !1 && ((e == null ? void 0 : e.status) === "connected" && r("sdk.AuthUtils").setRevalidateTimer(), s(e == null ? void 0 : e.authResponse, a(e == null ? void 0 : e.status), e == null ? void 0 : e.loginSource));
        var t = e == null ? void 0 : e.cb;
        t != null && (e = {
            authResponse: e == null ? void 0 : e.authResponse,
            status: a(e == null ? void 0 : e.status),
            loginSource: e == null ? void 0 : e.loginSource
        }, t(e)), r("sdk.AuthUtils").AuthInternalEvent.clearSubscribers(r("sdk.AuthUtils").AuthConstants.CORS_FETCH_COMPLETED_EVENT), r("sdk.AuthUtils").AuthInternalEvent.clearSubscribers(r("sdk.AuthUtils").AuthConstants.XFOA_FINAL_RESPONSE_EVENT)
    }

    function s(e, t, o, a) {
        o === void 0 && (o = "facebook"), a === void 0 && (a = !1);
        var i = n("sdk.Runtime").getUserID(),
            l = n("sdk.Runtime").getLoginStatus(),
            s = "";
        if (e != null) {
            if (n("sdk.AuthState").setState({
                    loadState: "loaded"
                }), e.userID != null && e.userID !== "") s = e.userID;
            else if (e.signedRequest != null && e.signedRequest !== "") {
                var u = r("sdk.SignedRequest").parse(e.signedRequest);
                u != null && u !== "" && u.user_id != null && u.user_id !== "" && (s = u.user_id)
            }
            n("sdk.Runtime").getUseCookie() && (u = e.expiresIn === 0 ? 0 : Date.now() + e.expiresIn * 1e3, r("sdk.Cookie").setSignedRequestCookie(e.signedRequest, u))
        } else n("sdk.Runtime").getUseCookie() && r("sdk.Cookie").clearSignedRequestCookie(), n("sdk.Runtime").getUseLocalStorage() && r("sdk.AuthStorageUtils").removeLocalStorageToken((u = o) != null ? u : "facebook");
        u = l === "unknown" && e != null || n("sdk.Runtime").getUseCookie() && n("sdk.Runtime").getCookieUserID() !== s;
        var c = i != null && i !== "" && e == null;
        i = e != null && i != null && i !== "" && i != s;
        var d = e != n("sdk.AuthState").getState().currentAuthResponse;
        return l = t != l, n("sdk.Runtime").setLoginStatus(t), n("sdk.Runtime").setAccessToken(e && e.accessToken || null), n("sdk.Runtime").setUserID(s), n("sdk.Runtime").setGraphDomain(e && e.graphDomain || ""), n("sdk.AuthState").setState({
            currentAuthResponse: e
        }), s = {
            authResponse: e,
            status: t,
            loginSource: o
        }, (c || i) && r("sdk.AuthUtils").AuthInternalEvent.inform("logout", s), (u || i) && r("sdk.AuthUtils").AuthInternalEvent.inform("login", s), d && r("sdk.AuthUtils").AuthInternalEvent.inform("authresponse.change", s), l && r("sdk.AuthUtils").AuthInternalEvent.inform("status.change", s), a || r("sdk.AuthStorageUtils").setSessionStorage(e, t), s
    }

    function u() {
        return n("sdk.AuthState").getState().currentAuthResponse
    }

    function m(e) {
        var t = u(),
            o = r("sdk.AuthUtils").isInstagramLogin(t) ? "instagram" : "facebook";
        if (s(null, "unknown", o), r("sdk.AuthUtils").setLogoutState(), t != null && t.accessToken != null) {
            o = new(n("sdk.URI"))(r("UrlMap").resolve("www").replace("web.", "www.") + "/x/oauth/logout").addQueryData("access_token", t.accessToken);
            var a = new XMLHttpRequest,
                i = !1;
            a && (a.open("GET", o.toString(), !0), a.withCredentials = !0, e && (a.onreadystatechange = function() {
                if (a.readyState >= 2) {
                    if (i) return;
                    e({
                        authResponse: u(),
                        status: n("sdk.Runtime").getLoginStatus()
                    }), i = !0
                }
            }), a.send())
        }
        r("sdk.Scribe").log("jssdk_error", {
            appId: n("sdk.Runtime").getClientID(),
            error: "PLATFORM_AUTH_LOGOUT",
            extra: {
                args: {
                    fblo: !0
                }
            }
        })
    }

    function p(e, t, o, a) {
        return function(o) {
            if (o && o.access_token) {
                var i = r("sdk.SignedRequest").parse(o.signed_request);
                i = i != null && i.user_id != null ? i.user_id : null, t = {
                    accessToken: o.access_token,
                    userID: i,
                    expiresIn: Number(o.expires_in),
                    signedRequest: o.signed_request,
                    graphDomain: o.graph_domain
                }, o.asset_scopes && (t = d.extends({}, t, {
                    asset_scopes: c("JSON", "parse", !1, o.asset_scopes)
                })), t = f(t, o), r("sdk.AuthUtils").removeLogoutState(), i = "connected", s(t, i), _(a)
            } else if (o && o.asset_scopes) t = {
                asset_scopes: c("JSON", "parse", !1, o.asset_scopes)
            }, t = f(t, o), r("sdk.AuthUtils").removeLogoutState(), i = "connected", s(t, i), _(a);
            else if (o && (o.error || o.error_message || o.error_description || o.error_code || o.error_reason || o.result && o.result.closeWindow)) {
                r("sdk.AuthUtils").setLogoutState(), i = "unknown", s(null, i);
                var l = o.error_message || o.error_description;
                i = {
                    authResponse: u(),
                    status: i,
                    message: l
                }, o.error === "access_denied" || o.result && o.result.closeWindow ? r("sdk.AuthUtils").AuthInternalEvent.inform("loginDenied", i) : r("sdk.AuthUtils").AuthInternalEvent.inform("loginError", i)
            } else o && o.result && (r("sdk.AuthUtils").removeLogoutState(), t = o.result.authResponse);
            return e && (l = {
                authResponse: t,
                status: n("sdk.Runtime").getLoginStatus()
            }, e(l)), t
        }
    }

    function _(t) {
        t && t.tp && t.tp !== "unspecified" || (r("sdk.LoggingUtils").logLoginEvent(t, r("sdk.LoggingUtils").logEventName.loginEnd), window.setTimeout(function() {
            r("sdk.LoggingUtils").logLoginEvent(t, r("sdk.LoggingUtils").logEventName.loginCompleteHeartbeat)
        }, e))
    }

    function f(e, t) {
        return t.granted_scopes && (e = d.extends({}, e, {
            grantedScopes: t.granted_scopes
        })), t.data_access_expiration_time && (e = d.extends({}, e, {
            data_access_expiration_time: Number(t.data_access_expiration_time)
        })), t.base_domain != null && r("sdk.AuthUtils").setBaseDomain(t.base_domain), r("sdk.AuthUtils").setGraphDomain(t.graph_domain), t.enforce_https && n("sdk.Runtime").setEnforceHttps(!0), t.referred && (e = d.extends({}, e, {
            referred: t.referred
        })), r("sdk.AuthStorageUtils").setLocalStorageToken(e, t.long_lived_token), e
    }
    t = {
        setFinalAuthResponse: l,
        login: o,
        logout: m,
        setAuthResponse: s,
        getAuthResponse: u,
        parseSignedRequest: r("sdk.SignedRequest").parse,
        xdResponseWrapper: p,
        subscribe: r("sdk.AuthUtils").AuthInternalEvent.subscribe,
        unsubscribe: r("sdk.AuthUtils").AuthInternalEvent.unsubscribe
    }, l = t, i.default = l
}, 98)