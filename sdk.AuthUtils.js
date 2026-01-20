__d("sdk.AuthUtils", ["sdk.AuthState", "sdk.Cookie", "sdk.Observable", "sdk.Runtime"], function(t, o, n, r, a, l, i) {
    "use strict";
    var e = 31536e6;

    function t(e) {
        return e != null && e.graphDomain != null ? e.graphDomain === "instagram" : !1
    }

    function o(e) {
        n("sdk.Runtime").getUseCookie() && r("sdk.Cookie").getDomain() == null && r("sdk.Cookie").setDomain("." + e)
    }

    function a() {
        var e = {
                fbAuthResponse: null,
                fbLoginStatus: null,
                igAuthResponse: null,
                igLoginStatus: null
            },
            t = !1;
        n("sdk.AuthState").setState({
            mixedAuthState: e,
            shouldSecondLoginRequestTimeOut: t
        })
    }

    function l(e) {
        e != null ? (n("sdk.Runtime").setGraphDomain(e), e == "instagram" && n("sdk.Runtime").setIsVersioned(!1)) : n("sdk.Runtime").setGraphDomain("")
    }

    function s() {
        r("sdk.Cookie").setRaw(y.LOGOUT_COOKIE_PREFIX, "y", Date.now() + e, !1)
    }

    function u(e) {
        e === void 0 && (e = y.CONNECTED_REVALIDATE_PERIOD);
        var t = n("sdk.AuthState").getState().timer;
        t && window.clearTimeout(t), t = window.setTimeout(function() {
            h.inform(y.REVALIDATE_TIMER_TIMEOUT)
        }, e), n("sdk.AuthState").setState({
            timer: t
        }), n("sdk.AuthState").setState({
            currentTimeOut: e
        })
    }

    function c() {
        r("sdk.Cookie").setRaw(y.LOGOUT_COOKIE_PREFIX, "", 0, !1), r("sdk.Cookie").setRaw(y.LOGOUT_COOKIE_PREFIX, "", 0, !0)
    }
    var d = new(r("sdk.Observable")).Observable;

    function m(e, t) {
        d.inform(e, t)
    }

    function p(e, t) {
        d.subscribe(e, t)
    }

    function _(e) {
        d.clearSubscribers(e)
    }

    function f(e, t) {
        d.unsubscribe(e, t)
    }

    function g(e) {
        return d.getSubscribers(e)
    }
    var h = {
            inform: m,
            subscribe: p,
            clearSubscribers: _,
            unsubscribe: f,
            getSubscribers: g
        },
        y = {
            LOCAL_STORAGE_TOKEN_PREFIX: "fblst_",
            IG_LOCAL_STORAGE_TOKEN_PREFIX: "iglst_",
            SESSION_STORAGE_LOGIN_STATUS_PREFIX: "fbssls_",
            CONNECTED_REVALIDATE_PERIOD: 5400 * 1e3,
            DEFAULT_REVALIDATE_PERIOD: 3600 * 24 * 1e3,
            LOGOUT_COOKIE_PREFIX: "fblo_",
            CORS_FETCH_COMPLETED_EVENT: "cors_fetch_completed",
            XFOA_FINAL_RESPONSE_EVENT: "xfoa_final_response",
            LOAD_XFOA_SUBSCRIBERS: "load_xfoa_subscribers",
            REVALIDATE_TIMER_TIMEOUT: "revalidate_timer_timeout"
        };
    i.isInstagramLogin = t, i.setBaseDomain = o, i.resetFBAndIGLoginStatus = a, i.setGraphDomain = l, i.setLogoutState = s, i.setRevalidateTimer = u, i.removeLogoutState = c, i.AuthInternalEvent = h, i.AuthConstants = y
}, 98)