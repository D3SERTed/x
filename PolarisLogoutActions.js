__d("PolarisLogoutActions", ["PolarisLoginLogger", "PolarisOneTapLogin", "PolarisSettingsActionLogout", "polarisSendLogoutRequest"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.redirectRoute,
            n = e.showOneTapOnLogout,
            r = e.source,
            a = e.viewerId;
        return function(e) {
            if (o("PolarisLoginLogger").logLoginEvent({
                    event_name: "logout_attempt",
                    login_source: r
                }), a == null || a === "") {
                o("polarisSendLogoutRequest").sendLogoutRequest();
                return
            }
            var i = o("PolarisOneTapLogin").isOneTapEnabledForUser(a),
                l = o("PolarisOneTapLogin").isInCookieBasedOneTapLoginOnLogOut();
            i ? (o("PolarisLoginLogger").logLoginEvent({
                event_name: "one_tap_login_request_nonce_on_logout",
                login_source: r
            }), e(o("PolarisSettingsActionLogout").logout({
                oneTapLogin: !0,
                redirectRoute: t,
                source: r,
                userId: a
            }))) : n != null && l ? n() : e(o("PolarisSettingsActionLogout").logout({
                oneTapLogin: !1,
                redirectRoute: t,
                source: r,
                userId: a
            }))
        }
    }
    l.logout = e
}), 98)