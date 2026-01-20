__d("PolarisAPIGetAymlData", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("PolarisInstapi").apiPost("/api/v1/discover/ayml/", {
            body: e
        }).then(function(e) {
            return e.data
        })
    }
    l.getAymlData = e
}), 98)