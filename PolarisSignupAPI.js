__d("PolarisSignupAPI", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("PolarisInstapi").apiPost("/api/v1/accounts/check_confirmation_code/", {
            body: e
        }).then(function(e) {
            return e.data
        })
    }

    function s(e) {
        return o("PolarisInstapi").apiPost("/api/v1/accounts/send_verify_email/", {
            body: e
        }).then(function(e) {
            return e.data
        })
    }
    l.checkEmailConfirmationCode = e, l.sendVerifyEmail = s
}), 98)