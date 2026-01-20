__d("PolarisAPIFetchUnconsentedConsents", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisInstapi").apiGet("/api/v1/web/consent/get/roadblocking/").then(function(e) {
            return e.data
        })
    }
    l.fetchUnconsentedConsents = e
}), 98)