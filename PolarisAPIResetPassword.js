__d("PolarisAPIResetPassword", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r) {
        var a = {
            app_id: n,
            email_or_username: e,
            flow: t,
            source_account_id: r
        };
        return o("PolarisInstapi").apiPost("/api/v1/web/accounts/account_recovery_send_ajax/", {
            body: a
        }).then(function(e) {
            return babelHelpers.extends({}, e.data, {
                status: e.status
            })
        })
    }
    l.resetPassword = e
}), 98)