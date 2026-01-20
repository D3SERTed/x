__d("PolarisAPIFetchParentalConsent", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisInstapi").apiGet("/api/v1/web/consent/fetch_parental_consent_reg/").then(function(e) {
            return e.data
        })
    }
    l.fetchParentalConsent = e
}), 98)