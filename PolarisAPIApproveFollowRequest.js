__d("PolarisAPIApproveFollowRequest", ["PolarisInstapi"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return t === void 0 && (t = !1), o("PolarisInstapi").apiPost("/api/v1/web/friendships/{user_id}/approve/", {
            body: {
                has_seen_uk_osa_prompt: t
            },
            path: {
                user_id: e
            }
        })
    }
    l.approveFollowRequest = e
}), 98)