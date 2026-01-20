__d("PolarisAPIUpdateConsentDob", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return o("PolarisInstapi").apiPost("/api/v1/web/consent/update_dob/", {
            body: babelHelpers.extends({}, e, {
                current_screen_key: t
            })
        }).then(function(e) {
            return e.data
        })
    }
    l.updateConsentDob = e
}), 98)