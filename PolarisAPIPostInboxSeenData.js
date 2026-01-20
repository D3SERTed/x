__d("PolarisAPIPostInboxSeenData", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisInstapi").apiPost("/api/v1/news/inbox_seen/", {}).then(function(e) {
            return e.data
        })
    }
    l.postInboxSeenData = e
}), 98)