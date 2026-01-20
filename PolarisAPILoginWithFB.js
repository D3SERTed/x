__d("PolarisAPILoginWithFB", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/accounts/login/ajax/facebook/", {
            body: e
        }).then(function(e) {
            return e.data
        })
    }
    l.loginWithFB = e
}), 98)