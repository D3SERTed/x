__d("PolarisAPIFetchAccountRecoveryOptions", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/accounts/account_recovery_ajax/", {
            body: {
                query: e
            }
        }).then(function(e) {
            return e.data
        })
    }
    l.fetchAccountRecoveryOptions = e
}), 98)