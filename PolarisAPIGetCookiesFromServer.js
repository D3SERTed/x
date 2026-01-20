__d("PolarisAPIGetCookiesFromServer", ["PolarisConfig", "PolarisInstajaxRequestHeader", "PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        e === void 0 && (e = null);
        var t = {},
            n = e != null ? e : o("PolarisConfig").getDeviceId();
        return n != null && (t[r("PolarisInstajaxRequestHeader").DeviceId] = n), o("PolarisInstapi").apiGet("/api/v1/web/data/shared_data/", {}, {
            options: {
                headers: t
            }
        }).then(function(e) {
            return e.data
        })
    }
    l.getCookiesFromServer = e
}), 98)