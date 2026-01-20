__d("PolarisOneTapLogin", ["fbt", "CAAWebClientLoggingEvent", "CAAWebLoggingUtils", "FBLogger", "InstagramQueryParamsHelper", "PolarisConfig", "PolarisDismissEntry", "PolarisIsLoggedIn", "PolarisLoginLogger", "PolarisMachineID", "PolarisNavigationUtils", "PolarisOneTapLoginStorage", "PolarisQueryParams", "PolarisUA", "PolarisWebStorage", "WebBloksURLUtils", "WebDriverConfig", "XPolarisSyncClientStoredUsersControllerRouteBuilder", "gkx", "justknobx", "requireDeferred"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = r("requireDeferred")("XAsyncRequest").__setRef("PolarisOneTapLogin"),
        u = 5;

    function c() {
        var e = o("PolarisOneTapLoginStorage").getLoginNonces();
        return Object.keys(e).length >= u
    }
    var d = s._( /*BTDS*/ "You already have the maximum number of accounts active"),
        m = s._( /*BTDS*/ "You already have the maximum number of accounts saved."),
        p = s._( /*BTDS*/ "You already have the maximum number of accounts saved. You can manage saved accounts when logged out.");

    function _(e) {
        var t = o("PolarisOneTapLoginStorage").getLoginNonces();
        return t[e] && !!t[e].nonce
    }

    function f(e, t, n, a, i) {
        var l, s = o("PolarisOneTapLoginStorage").getLoginNonces(),
            u = babelHelpers.extends({}, s, (l = {}, l[e] = {
                mid: o("PolarisMachineID").getMID(),
                nonce: t,
                profilePicUrl: a,
                username: n
            }, l)),
            c = r("PolarisWebStorage").getLocalStorage();
        if (c) try {
            c.setItem(o("PolarisOneTapLoginStorage").getLocalStorageVersion(), JSON.stringify(u)), i && i()
        } catch (e) {
            r("FBLogger")("ig_web").mustfix("Unable to add login nonce")
        }
    }

    function g(e) {
        var t = o("PolarisOneTapLoginStorage").getLoginNonces();
        delete t[e];
        var n = r("PolarisWebStorage").getLocalStorage();
        if (n) try {
            n.setItem(o("PolarisOneTapLoginStorage").getLocalStorageVersion(), JSON.stringify(t)), o("PolarisLoginLogger").logLoginEvent({
                event_flow: "aymh",
                event_name: "one_tap_account_remove_success",
                login_type: "device_based_login"
            })
        } catch (e) {
            r("FBLogger")("ig_web").mustfix("Unable to delete login nonce")
        }
    }

    function h(e) {
        var t = o("PolarisOneTapLoginStorage").getLoginNonces();
        for (var n in t)
            if (t[n].username === e) {
                delete t[n];
                break
            } var a = r("PolarisWebStorage").getLocalStorage();
        if (a) try {
            a.setItem(o("PolarisOneTapLoginStorage").getLocalStorageVersion(), JSON.stringify(t)), o("PolarisLoginLogger").logLoginEvent({
                event_flow: "aymh",
                event_name: "one_tap_account_remove_success",
                login_type: "device_based_login"
            })
        } catch (e) {
            r("FBLogger")("ig_web").mustfix("Unable to delete login nonce")
        }
    }

    function y(e, t) {
        var n = o("PolarisOneTapLoginStorage").getLoginNonces(),
            r = n[e];
        r && f(e, t, r.username, r.profilePicUrl)
    }

    function C(t, n) {
        if (r("justknobx")._("3204") && t) {
            if (n) {
                o("CAAWebLoggingUtils").logIGmWebAymhClientSyncEvent(o("CAAWebClientLoggingEvent").CAAWebAYMHClientLoggingEvent.IG_MWEB_CLIENT_SYNC_TO_SERVER_ALREADY_CALLED);
                return
            }
            o("CAAWebLoggingUtils").logIGmWebAymhClientSyncEvent(o("CAAWebClientLoggingEvent").CAAWebAYMHClientLoggingEvent.IG_MWEB_CLIENT_SYNC_TO_SERVER_START);
            var a = o("PolarisOneTapLoginStorage").getLoginNonces(),
                i = [];
            for (var l of Object.keys(a)) i.push(l);
            if (i.length === 0) {
                o("CAAWebLoggingUtils").logIGmWebAymhClientSyncEvent(o("CAAWebClientLoggingEvent").CAAWebAYMHClientLoggingEvent.IG_MWEB_CLIENT_SYNC_TO_SERVER_NO_VALUE_SYNCED);
                return
            }
            e.onReady(function(e) {
                var t = r("XPolarisSyncClientStoredUsersControllerRouteBuilder").buildUri({}).toString();
                new e(t).setMethod("POST").setAutoProcess(!1).setData({
                    uids: i
                }).setHandler(function(e) {
                    if (e.payload === !0) {
                        o("CAAWebLoggingUtils").logIGmWebAymhClientSyncEvent(o("CAAWebClientLoggingEvent").CAAWebAYMHClientLoggingEvent.IG_MWEB_CLIENT_SYNC_TO_SERVER_VALUE_SYNCED);
                        var t = o("InstagramQueryParamsHelper").getQueryParams(window.location.search);
                        t.scs = "1";
                        var n = o("WebBloksURLUtils").addQueryParamsToUrl("/", t);
                        o("PolarisNavigationUtils").openURLWithFullPageReload(n)
                    } else o("CAAWebLoggingUtils").logIGmWebAymhClientSyncEvent(o("CAAWebClientLoggingEvent").CAAWebAYMHClientLoggingEvent.IG_MWEB_CLIENT_SYNC_TO_SERVER_PREVIOUSLY_SYNCED)
                }).send()
            })
        }
    }

    function b() {
        return !1
    }

    function v(e) {
        return Object.keys(e).length === 0
    }

    function S() {
        return !r("justknobx")._("76")
    }

    function R() {
        return S() ? o("PolarisQueryParams").isFromBusinessContext() ? !v(o("PolarisOneTapLoginStorage").getLoginNonces()) : !v(o("PolarisOneTapLoginStorage").getLoginNonces()) && !o("PolarisQueryParams").hasForceAuthenticationParam() : !1
    }

    function L(e) {
        if (o("PolarisUA").isDesktop() || o("PolarisUA").isMobile() && (o("WebDriverConfig").isJestE2ETestRun && r("gkx")("10390") || !r("gkx")("6708") && !r("gkx")("6181")) || !S()) return !1;
        var t = window.location.href,
            n = t.includes("instagram.com/oauth/oidc");
        if (n) return !1;
        var a = o("PolarisConfig").getViewerId(),
            i = a !== null ? o("PolarisOneTapLoginStorage").getLoginNonceForUser(a != null ? a : "") !== null : !1;
        return !(o("PolarisQueryParams").hasForceAuthenticationParam() || e && !o("PolarisIsLoggedIn").isLoggedIn() || o("PolarisDismissEntry").isDismissed(o("PolarisDismissEntry").CAA_SPI_DIALOG_TYPE) || o("PolarisDismissEntry").getTransientDismissEntry(o("PolarisDismissEntry").CAA_SPI_DIALOG_TYPE) || i)
    }

    function E() {
        var e = L(!0);
        return e && (o("CAAWebLoggingUtils").logMWebLoginSPIEvent("login_password_saving_eligible"), o("CAAWebLoggingUtils").logWebLoginSPIEvent("login_password_saving_eligible", 1)), e
    }

    function k(e) {
        var t = Object.keys(o("PolarisOneTapLoginStorage").getLoginNonces());
        return t.length > 0 && (e.oneTapUsers = JSON.stringify(t)), JSON.stringify(e)
    }
    l.hasMaxOneTapNonces = c, l.TOO_MANY_ACCOUNTS_TEXT = d, l.isOneTapEnabledForUser = _, l.addLoginNonce = f, l.removeLoginNonce = g, l.removeLoginNonceByUsername = h, l.updateLoginNonce = y, l.syncLoginNoncesToServer = C, l.isInCookieBasedOneTapLoginOnLogOut = b, l.isOneTapEnabled = S, l.isOneTapLoginEligible = R, l.doCAASpiDialogPreconditionsPass = L, l.isCAASpiDialogEligible = E, l.queryParamStringWithOneTapInfo = k
}), 226)