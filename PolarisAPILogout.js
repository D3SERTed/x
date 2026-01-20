__d("PolarisAPILogout", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = {
            one_tap_app_login: t ? 1 : 0,
            user_id: e
        };
        return o("PolarisInstapi").apiPost("/api/v1/web/accounts/logout/ajax/", {
            body: n
        }).then(function(e) {
            return e.data
        })
    }
    l.logout = e
}), 98)