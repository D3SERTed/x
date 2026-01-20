__d("PolarisAPIGetFollowRequests", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisInstapi").apiGet("/api/v1/friendships/pending/", {}).then(function(e) {
            return e.data
        })
    }
    l.getFollowRequests = e
}), 98)