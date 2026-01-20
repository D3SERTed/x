__d("PolarisAPIUpdateNewUserConsent", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = e.dob,
            r = e.gdpr_s,
            a = e.updates,
            i = babelHelpers.extends({
                current_screen_key: t
            }, n, {
                gdpr_s: r
            });
        return a && (i.updates = JSON.stringify(a)), o("PolarisInstapi").apiPost("/api/v1/web/consent/new_user_flow/", {
            body: i
        }).then(function(e) {
            return e.data
        })
    }
    l.updateNewUserConsent = e
}), 98)