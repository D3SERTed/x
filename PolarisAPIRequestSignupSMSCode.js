__d("PolarisAPIRequestSignupSMSCode", ["PolarisAPIConstants", "PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        var r = {
            captcha_token: n,
            client_id: e,
            phone_number: t
        };
        return o("PolarisInstapi").apiPost("/api/v1/web/accounts/send_signup_sms_code_ajax/", {
            body: r
        }, {
            options: {
                timeout: o("PolarisAPIConstants").SIGNUP_TIMEOUT
            }
        }).then(function(e) {
            return e.data
        })
    }
    l.requestSignupSMSCode = e
}), 98)