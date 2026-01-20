__d("PolarisAPISendAccountRecoveryEmail", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/accounts/send_account_recovery_email_ajax/", {
            body: {
                query: e
            }
        }).then(function(e) {
            return e.data
        })
    }
    l.sendAccountRecoveryEmail = e
}), 98)