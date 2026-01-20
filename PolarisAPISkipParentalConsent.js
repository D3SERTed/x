__d("PolarisAPISkipParentalConsent", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = {
            action: "skip",
            current_screen_key: e
        };
        return o("PolarisInstapi").apiPost("/api/v1/web/consent/update/", {
            body: t
        }).then(function(e) {
            return e.data
        })
    }
    l.skipParentalConsent = e
}), 98)