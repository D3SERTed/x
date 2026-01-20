__d("PolarisAPIGetUsernameSuggestions", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = {
            email: e,
            name: t
        };
        return o("PolarisInstapi").apiPost("/api/v1/web/accounts/username_suggestions/", {
            body: n
        }).then(function(e) {
            return e.data
        })
    }
    l.getUsernameSuggestions = e
}), 98)