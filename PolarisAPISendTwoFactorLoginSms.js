__d("PolarisAPISendTwoFactorLoginSms", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = {
            identifier: t,
            username: e
        };
        return o("PolarisInstapi").apiPost("/api/v1/web/accounts/send_two_factor_login_sms/", {
            body: n
        }).then(function(e) {
            return e.data
        })
    }
    l.sendTwoFactorLoginSms = e
}), 98)