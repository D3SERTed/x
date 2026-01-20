__d("PolarisLoginActionOneTapLogin", ["PolarisAPIExtractTwoFactorChallengeIfPresent", "PolarisAPIOneTapLogin", "PolarisAuthActionConstants", "PolarisAuthActions", "PolarisAuthStrings", "PolarisGenericStrings", "PolarisLoginActionGetErrorDescription", "PolarisLoginActionGoToTwoFactorLogin", "PolarisLoginErrorType", "PolarisLoginLogger", "PolarisOneTapLogin", "PolarisQueryParams", "PolarisRedirectHelper", "PolarisToastActions", "PolarisTrustedDevicesUtils", "polarisGetAppPlatform", "polarisLogAction", "polarisUpdateOneTapLoginNoncesFromResponse"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.loginNonce,
            n = e.next,
            a = e.onBefore2Fac,
            i = e.onSuccess,
            l = e.retry,
            s = e.userId,
            u = {
                fb: !1,
                platform: o("polarisGetAppPlatform").getAppPlatform(),
                source: "device_based_login"
            },
            c = JSON.stringify(o("PolarisTrustedDevicesUtils").getTrustedDevicesNonces());
        return function(e, d) {
            var m = d(),
                p = m.auth,
                _ = p.dyiJobID,
                f = p.login,
                g = p.next,
                h = JSON.stringify(o("PolarisQueryParams").parseQueryParams()),
                y = m.fb.status,
                C = n != null ? n : g;
            e({
                next: C,
                type: "LOGIN_ATTEMPTED",
                userId: s
            }), r("polarisLogAction")("loginAttempt", u), o("PolarisLoginLogger").logLoginEvent({
                event_name: "login_form_submit",
                fbconnect_status: y,
                ig_userid: s,
                login_source: f == null ? void 0 : f.source,
                login_type: "device_based_login"
            }), o("PolarisAPIOneTapLogin").oneTapLogin(s, t, h, c).then(function(t) {
                t.authenticated ? (e({
                    next: C,
                    reactivated: !!t.reactivated,
                    type: "LOGIN_SUCCEEDED",
                    userId: s
                }), r("polarisLogAction")("loginSuccess", u), o("PolarisLoginLogger").logLoginEvent({
                    event_category: "login_success",
                    event_flow: "aymh",
                    event_name: "login_success",
                    fbconnect_status: y,
                    ig_userid: s,
                    login_source: f == null ? void 0 : f.source,
                    login_type: "device_based_login"
                }), i == null || i(), r("polarisUpdateOneTapLoginNoncesFromResponse")(s, t), o("PolarisRedirectHelper").redirectAfterLogin(C, !!t.reactivated, !1, t.nonce != null && t.nonce !== "" ? t.nonce : "", _)) : (e({
                    errorDescription: t.user === !0 ? o("PolarisAuthStrings").ERROR_LOGIN_PASSWORD : o("PolarisAuthStrings").ERROR_LOGIN_USERNAME,
                    type: "LOGIN_FAILED"
                }), r("polarisLogAction")("loginFailure", u), o("PolarisLoginLogger").logLoginEvent({
                    event_category: "login_failure",
                    event_flow: "aymh",
                    event_name: "login_failure",
                    fbconnect_status: y,
                    ig_userid: s,
                    login_source: f == null ? void 0 : f.source,
                    login_type: "device_based_login"
                }))
            }, function(t) {
                var n = o("PolarisAPIExtractTwoFactorChallengeIfPresent").extractTwoFactorChallengeIfPresent(t);
                if (n) {
                    a && a(), e(o("PolarisLoginActionGoToTwoFactorLogin").goToTwoFactorLogin(n, u, C));
                    return
                }
                var i = t.responseObject && t.responseObject.error_type ? String(t.responseObject.error_type) : "fb_unknown";
                e({
                    errorDescription: o("PolarisLoginActionGetErrorDescription").getErrorDescription(t),
                    type: "LOGIN_FAILED"
                }), r("polarisLogAction")("loginFailure", u), r("PolarisLoginErrorType").cast(i) === r("PolarisLoginErrorType").InvalidOneTapNonce ? (o("PolarisOneTapLogin").removeLoginNonce(s), e(o("PolarisToastActions").showToast({
                    persistOnNavigate: !0,
                    text: o("PolarisAuthStrings").LOGIN_FAILED_TEXT
                })), e(o("PolarisAuthActions").switchAuthType(o("PolarisAuthActionConstants").AUTH.login))) : e(o("PolarisToastActions").showToast({
                    actionHandler: l,
                    actionText: o("PolarisGenericStrings").RETRY_TEXT,
                    persistOnNavigate: !0,
                    text: o("PolarisAuthStrings").LOGIN_FAILED_TEXT
                })), o("PolarisLoginLogger").logLoginEvent({
                    event_category: "login_failure",
                    event_flow: "aymh",
                    event_name: "login_failure",
                    fbconnect_status: y,
                    ig_userid: s,
                    login_error_type: i,
                    login_source: f == null ? void 0 : f.source,
                    login_type: "device_based_login"
                })
            })
        }
    }

    function s(t) {
        return function(n) {
            n(e(t))
        }
    }
    l.oneTapLogin = e, l.switchAccountLogin = s
}), 98)