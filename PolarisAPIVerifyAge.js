__d("PolarisAPIVerifyAge", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/consent/check_age_eligibility/", {
            body: e
        }).then(function(e) {
            return e.data
        })
    }
    l.verifyAge = e
}), 98)