__d("PolarisLoginActionLoginWithFBAccessToken", ["PolarisAPIExtractTwoFactorChallengeIfPresent", "PolarisAPILoginWithFB", "PolarisAuthStrings", "PolarisFBConnectActions", "PolarisInstajax", "PolarisLoginActionConstants", "PolarisLoginActionGetErrorDescription", "PolarisLoginActionGoToTwoFactorLogin", "PolarisLoginLogger", "PolarisOneTapLogin", "PolarisQueryParams", "PolarisRedirectHelper", "PolarisToastActions", "PolarisTrustedDevicesUtils", "justknobx", "polarisGetAppPlatform", "polarisLogAction", "polarisUpdateFBLoginNoncesFromResponse"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n, r;
        return [e == null || (t = e.signup) == null || (t = t.fbProfile) == null ? void 0 : t.id, e == null || (n = e.fb) == null || (n = n.authResponse) == null ? void 0 : n.userID, e == null || (r = e.auth) == null || (r = r.signup) == null || (r = r.fbProfile) == null ? void 0 : r.id].filter(Boolean)[0]
    }

    function s(e) {
        var t, n, r, o;
        return [e == null || (t = e.auth) == null || (t = t.signup) == null ? void 0 : t.lastFBAccessToken, e == null || (n = e.fb) == null || (n = n.authResponse) == null ? void 0 : n.accessToken, e == null || (r = e.auth) == null || (r = r.signup) == null || (r = r.fbOAuth) == null ? void 0 : r.accessToken, e == null || (o = e.signup) == null || (o = o.fbOAuth) == null ? void 0 : o.accessToken].filter(Boolean)[0]
    }

    function u(t, n, a) {
        var i = t.loginSource,
            l = t.next,
            u = t.onBefore2Fac,
            c = t.skipped,
            d = c === void 0 ? !1 : c,
            m = t.source,
            p = {
                fb: !0,
                platform: o("polarisGetAppPlatform").getAppPlatform(),
                source: m
            },
            _ = JSON.stringify(o("PolarisTrustedDevicesUtils").getTrustedDevicesNonces());
        return function(t, c) {
            var m = c(),
                f = e(m),
                g = s(m),
                h = m.auth,
                y = h.dyiJobID,
                C = h.login,
                b = h.next,
                v = m.fb.status,
                S = l != null ? l : b;
            t({
                fbUserId: f,
                igUsername: n,
                next: S,
                skipped: d,
                type: "FB_LOGIN_ATTEMPTED"
            }), r("polarisLogAction")(d ? "signupSkipToLoginAttempt" : "loginAttempt", p), o("PolarisLoginLogger").logLoginEvent({
                event_name: d ? "signup_skip_to_login_attempt" : "fb_login_attempt",
                fbconnect_status: v,
                login_source: i != null ? i : C == null ? void 0 : C.source,
                login_type: "fbconnect_oidc"
            });

            function R(e, n) {
                var a = n ? o("PolarisLoginActionGetErrorDescription").getErrorDescription(n) : o("PolarisAuthStrings").ERROR_LOGIN_UNKNOWN;
                t({
                    errorDescription: a,
                    skipped: d,
                    type: "FB_LOGIN_FAILED"
                }), r("polarisLogAction")(d ? "signupSkipToLoginFailure" : "loginFailure", p), o("PolarisLoginLogger").logLoginEvent({
                    event_category: d ? null : "login_failure",
                    event_flow: d ? null : "aymh",
                    event_name: d ? "signup_skip_to_login_failure" : "login_failure",
                    fbconnect_status: v,
                    login_error_type: e,
                    login_source: i != null ? i : C == null ? void 0 : C.source,
                    login_type: "fbconnect_oidc"
                })
            }
            o("PolarisAPILoginWithFB").loginWithFB({
                accessToken: g,
                fbUserId: f,
                igUsername: n,
                queryParams: o("PolarisOneTapLogin").queryParamStringWithOneTapInfo(o("PolarisQueryParams").parseQueryParams()),
                stopDeletionNonce: a,
                trustedDeviceRecords: _,
                useOIDCFlow: !0
            }).then(function(e) {
                if (e.authenticated) {
                    t({
                        next: S,
                        reactivated: !!e.reactivated,
                        skipped: d,
                        type: "FB_LOGIN_SUCCEEDED"
                    }), r("polarisLogAction")(d ? "signupSkipToLoginSuccess" : "loginSuccess", p), o("PolarisLoginLogger").logLoginEvent({
                        event_category: d ? null : "login_success",
                        event_flow: d ? null : "aymh",
                        event_name: d ? "signup_skip_to_login_success" : "login_success",
                        fbconnect_status: v,
                        ig_userid: e.userId,
                        login_source: i != null ? i : C == null ? void 0 : C.source,
                        login_type: "fbconnect_oidc"
                    }), r("polarisUpdateFBLoginNoncesFromResponse")(e);
                    var n = !!e.oneTapPrompt;
                    e.authenticated && (n = !1), o("PolarisRedirectHelper").redirectAfterLogin(S, !!e.reactivated, n, e.nonce != null && e.nonce !== "" ? e.nonce : "", y)
                } else e.stopDeletionDate != null && e.stopDeletionNonce != null ? t({
                    deletionDate: e.stopDeletionDate,
                    deletionNonce: e.stopDeletionNonce,
                    type: "FB_LOGIN_ACCOUNT_RECOVERY"
                }) : R("fb_not_authenticated")
            }).catch(function(e) {
                var n = o("PolarisAPIExtractTwoFactorChallengeIfPresent").extractTwoFactorChallengeIfPresent(e);
                if (n) {
                    u && u(), t(o("PolarisLoginActionGoToTwoFactorLogin").goToTwoFactorLogin(n, p, S));
                    return
                }
                if (o("PolarisLoginActionGetErrorDescription").getErrorDescription(e) !== o("PolarisLoginActionConstants").FB_SSO_DISABLED && t(o("PolarisToastActions").showToast({
                        persistOnNavigate: !0,
                        text: o("PolarisAuthStrings").LOGIN_FAILED_TEXT
                    })), e instanceof o("PolarisInstajax").AjaxError && e.statusCode === 403) {
                    if (R("fb_403_forbidden", e), r("justknobx")._("757") && o("PolarisLoginActionGetErrorDescription").getErrorDescription(e) === o("PolarisLoginActionConstants").FB_SSO_DISABLED) {
                        var a, i;
                        t(o("PolarisFBConnectActions").setShowSSODisabledModal((a = (i = e.responseObject) == null ? void 0 : i.fb_name) != null ? a : ""))
                    }
                } else R("fb_unknown", e)
            })
        }
    }
    l.loginWithFBAccessToken = u
}), 98)