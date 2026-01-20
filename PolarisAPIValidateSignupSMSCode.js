__d("PolarisAPIValidateSignupSMSCode", ["PolarisAPIConstants", "PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        return o("PolarisInstapi").apiPost("/api/v1/web/accounts/validate_signup_sms_code_ajax/", {
            body: {
                client_id: e,
                phone_number: t,
                sms_code: n
            }
        }, {
            options: {
                timeout: o("PolarisAPIConstants").SIGNUP_TIMEOUT
            }
        }).then(function(e) {
            return e.data
        })
    }
    l.validateSignupSMSCode = e
}), 98)