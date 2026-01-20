__d("PolarisAPIConnectAccountToFB", ["PolarisAPIConstants", "PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = {
            fb_access_token: e
        };
        return t != null && (n.profile_pic_size = t), o("PolarisInstapi").apiPost("/api/v1/web/fb/connect/ajax/", {
            body: n
        }, {
            options: {
                timeout: o("PolarisAPIConstants").SIGNUP_TIMEOUT
            }
        }).then(function(e) {
            return e.data
        })
    }
    l.connectAccountToFB = e
}), 98)