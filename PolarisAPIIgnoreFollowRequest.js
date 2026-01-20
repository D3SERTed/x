__d("PolarisAPIIgnoreFollowRequest", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return o("PolarisInstapi").apiPost("/api/v1/web/friendships/{user_id}/ignore/", {
            path: {
                user_id: e
            }
        })
    }
    l.ignoreFollowRequest = e
}), 98)