__d("sdk.AuthStorageUtils", ["sdk.AuthUtils", "sdk.Runtime", "sdk.WebStorage", "sdk.feature"], function(e, t, n, r, o, l, i) {
    "use strict";

    function e(e, t) {
        if (a() && t != null && t !== "") {
            var o = r("sdk.WebStorage").getLocalStorage();
            o && (e = r("sdk.AuthUtils").isInstagramLogin(e) ? r("sdk.AuthUtils").AuthConstants.IG_LOCAL_STORAGE_TOKEN_PREFIX : r("sdk.AuthUtils").AuthConstants.LOCAL_STORAGE_TOKEN_PREFIX, o.setItem(e + n("sdk.Runtime").getClientID(), t))
        }
    }

    function t(e) {
        var t = r("sdk.WebStorage").getLocalStorage();
        t && (e === "instagram" ? t.removeItem(r("sdk.AuthUtils").AuthConstants.IG_LOCAL_STORAGE_TOKEN_PREFIX + n("sdk.Runtime").getClientID()) : t.removeItem(r("sdk.AuthUtils").AuthConstants.LOCAL_STORAGE_TOKEN_PREFIX + n("sdk.Runtime").getClientID()))
    }

    function o(e, t) {
        if (a()) {
            var o = r("sdk.WebStorage").getSessionStorage();
            o && o.setItem(r("sdk.AuthUtils").AuthConstants.SESSION_STORAGE_LOGIN_STATUS_PREFIX + n("sdk.Runtime").getClientID(), c("JSON", "stringify", !1, {
                authResponse: e,
                status: t,
                expiresAt: e != null && e.expiresIn && e.expiresIn !== 0 ? Date.now() + Math.min(e.expiresIn * .75 * 1e3, r("sdk.AuthUtils").AuthConstants.CONNECTED_REVALIDATE_PERIOD) : Date.now() + r("sdk.AuthUtils").AuthConstants.DEFAULT_REVALIDATE_PERIOD
            }))
        }
    }

    function a() {
        return n("sdk.feature")("cache_auth_response", !1) && n("sdk.Runtime").getUseLocalStorage() && location.protocol === "https:"
    }

    function l() {
        var e = null,
            t = null;
        if (n("sdk.Runtime").getUseLocalStorage()) {
            var o = r("sdk.WebStorage").getLocalStorageForRead();
            o && (e = o.getItem(r("sdk.AuthUtils").AuthConstants.LOCAL_STORAGE_TOKEN_PREFIX + n("sdk.Runtime").getClientID()), t = o.getItem(r("sdk.AuthUtils").AuthConstants.IG_LOCAL_STORAGE_TOKEN_PREFIX + n("sdk.Runtime").getClientID()))
        }
        return {
            fbToken: e,
            igToken: t
        }
    }

    function s() {
        if (!a()) return null;
        var e = r("sdk.WebStorage").getSessionStorageForRead();
        if (e && (e = e.getItem(r("sdk.AuthUtils").AuthConstants.SESSION_STORAGE_LOGIN_STATUS_PREFIX + n("sdk.Runtime").getClientID()), e != null)) try {
            if (e = c("JSON", "parse", !1, e), e != null && e.expiresAt != null && e.expiresAt > Date.now()) return e
        } catch (e) {
            return null
        }
        return null
    }
    i.setLocalStorageToken = e, i.removeLocalStorageToken = t, i.setSessionStorage = o, i.getLocalStorageTokens = l, i.getCachedResponse = s
}, 98)