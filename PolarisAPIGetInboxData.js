__d("PolarisAPIGetInboxData", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return o("PolarisInstapi").apiPost("/api/v1/news/inbox/", {
            body: {
                max_id: t,
                selected_filters: e
            }
        }).then(function(e) {
            return e.data
        })
    }
    l.getInboxData = e
}), 98)