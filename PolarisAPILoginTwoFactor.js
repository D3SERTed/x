__d("PolarisAPILoginTwoFactor", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r, a, i, l) {
        l === void 0 && (l = !1);
        var s = {
            identifier: e,
            isPrivacyPortalReq: l,
            queryParams: i,
            trust_signal: t,
            username: n,
            verification_method: a,
            verificationCode: r
        };
        return o("PolarisInstapi").apiPost("/api/v1/web/accounts/login/ajax/two_factor/", {
            body: s
        }).then(function(e) {
            return e.data
        })
    }
    l.loginTwoFactor = e
}), 98)