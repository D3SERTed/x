__d("PolarisAPIUpdateConsentState", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return o("PolarisInstapi").apiPost("/api/v1/web/consent/update/", {
            body: {
                current_screen_key: t,
                updates: JSON.stringify(e)
            }
        }).then(function(e) {
            return e.data
        })
    }
    l.updateConsentState = e
}), 98)