__d("PolarisAPIFetchFXSSOLinkedUsers", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisInstapi").apiPost("/api/v1/web/fxcal/ig_sso_users/").then(function(e) {
            return e.data
        })
    }
    l.fetchFXSSOLinkedUsers = e
}), 98)