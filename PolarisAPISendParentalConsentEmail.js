__d("PolarisAPISendParentalConsentEmail", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = {
            current_screen_key: t,
            guardian_email: e
        };
        return o("PolarisInstapi").apiPost("/api/v1/web/consent/send_parental_consent_email/", {
            body: n
        }).then(function(e) {
            return e.data
        })
    }
    l.sendParentalConsentEmail = e
}), 98)