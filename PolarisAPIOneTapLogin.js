__d("PolarisAPIOneTapLogin", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r) {
        r === void 0 && (r = null);
        var a = {
            login_nonce: t,
            queryParams: n,
            trustedDeviceRecords: r,
            user_id: e
        };
        return o("PolarisInstapi").apiPost("/api/v1/web/accounts/one_tap_web_login/", {
            body: a
        }).then(function(e) {
            return e.data
        })
    }
    l.oneTapLogin = e
}), 98)