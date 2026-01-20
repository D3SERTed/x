__d("PolarisFXAuthActions", ["FXAuthenticationLogger", "PolarisAPIExtractTwoFactorChallengeIfPresent", "PolarisAPIFXCALAuthLogin", "PolarisAuthStrings", "PolarisNavigationUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r) {
        return function(a, i) {
            return a({
                appId: n,
                etoken: r,
                type: "FX_AUTH_LOGIN_ATTEMPTED"
            }), o("PolarisAPIFXCALAuthLogin").fxcalAuthLogin(e.replace(/\s+$/, ""), t, n, r).then(function(e) {
                e.authenticated ? c(String(e.username), String(e.profile_pic_url), String(e.blob), String(e.token))(a, i) : a({
                    errorDescription: o("PolarisAuthStrings").ERROR_LOGIN_PASSWORD,
                    type: "FX_AUTH_LOGIN_FAILED"
                })
            }, function(e) {
                var t = o("PolarisAPIExtractTwoFactorChallengeIfPresent").extractTwoFactorChallengeIfPresent(e);
                if (t) {
                    a(babelHelpers.extends({
                        fromFB: !1,
                        fromFxAuth: !0,
                        timeReceived: Date.now(),
                        type: "TWO_FACTOR_CHALLENGE_RECEIVED"
                    }, t)), a({
                        type: "FX_AUTH_TWO_FACTOR_REQUIRED"
                    });
                    return
                }
                a({
                    errorDescription: o("PolarisAuthStrings").ERROR_LOGIN_UNKNOWN,
                    type: "FX_AUTH_LOGIN_FAILED"
                })
            }).catch()
        }
    }

    function s() {
        return function(e) {
            e({
                type: "FX_AUTH_LOGOUT"
            }), o("FXAuthenticationLogger").logEvent({
                event: "web_auth_force_logout",
                target_account_type: 1
            })
        }
    }

    function u(e, t, n) {
        return function(r) {
            if (!(e == null || t == null || n == null)) {
                var a = new URL(e);
                a.searchParams.append("blob", t), a.searchParams.append("token", n), r({
                    redirectUrl: a.toString(),
                    type: "FX_AUTH_CONFIRMED"
                }), o("FXAuthenticationLogger").logEvent({
                    event: "web_auth_confirmed_redirect",
                    target_account_type: 1
                });
                var i = a.toString();
                o("PolarisNavigationUtils").openURLWithFullPageReload(i), i.startsWith("accountscenter://") && window.close()
            }
        }
    }

    function c(e, t, n, r) {
        return function(a) {
            a({
                blob: n,
                profilePicUrl: t,
                token: r,
                type: "FX_AUTH_LOGIN_SUCCEEDED",
                username: e
            }), o("FXAuthenticationLogger").logEvent({
                event: "web_auth_confirm_page_view",
                target_account_type: 1
            })
        }
    }
    l.fxAuthLoginAction = e, l.fxAuthLogoutAction = s, l.fxAuthConfirmedAction = u, l.fxAuthSucceededAction = c
}), 98)