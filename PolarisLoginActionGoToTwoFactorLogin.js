__d("PolarisLoginActionGoToTwoFactorLogin", ["CAAWebLoginLoggingUtils", "InstagramQueryParamsHelper", "PolarisLoginQPL", "browserHistory_DO_NOT_USE", "isStringNullOrEmpty", "polarisLogAction", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (e = r("qex")._("1003")) != null ? e : !1,
        c = (s = r("qex")._("80")) != null ? s : !1;

    function d(e, t, n) {
        return function(a, i) {
            a(babelHelpers.extends({
                fromFB: !!t.fb,
                fromFxAuth: !1,
                timeReceived: Date.now(),
                type: "TWO_FACTOR_CHALLENGE_RECEIVED"
            }, e)), r("PolarisLoginQPL").addPointTwoFactorFormLoad();
            var l = i().navigation,
                s = l.isAccountSwitcherOpen,
                d = l.isLoginDialogOpen;
            if (!(s || d && !u && !c)) {
                var m = "/accounts/login/two_factor" + o("browserHistory_DO_NOT_USE").browserHistory.location.search,
                    p = "/accounts/login/two_step_verification";
                r("isStringNullOrEmpty")(n) || (m = o("InstagramQueryParamsHelper").appendQueryParams(m, {
                    next: n
                }), p = o("InstagramQueryParamsHelper").appendQueryParams(p, {
                    next: n
                })), r("isStringNullOrEmpty")(e.encryptedContext) ? o("browserHistory_DO_NOT_USE").browserHistory.push(m) : (p = o("InstagramQueryParamsHelper").appendQueryParams(p, {
                    encrypted_context: e.encryptedContext,
                    flow: "two_factor_login".valueOf()
                }), o("browserHistory_DO_NOT_USE").browserHistory.push(p))
            }
            o("CAAWebLoginLoggingUtils").logLoginRedirection("two_fac_redirect", "two_fac", 1), r("polarisLogAction")("loginTwoFactorRequired", t)
        }
    }
    l.goToTwoFactorLogin = d
}), 98)