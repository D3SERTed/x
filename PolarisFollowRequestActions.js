__d("PolarisFollowRequestActions", ["PolarisAPIApproveFollowRequest", "PolarisAPIGetFollowRequests", "PolarisAPIIgnoreFollowRequest", "asyncToGeneratorRuntime", "polarisNormalizeUserDicts", "polarisTransformActivityFeedUserEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return (function() {
            var r = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n) {
                n({
                    type: "FOLLOW_REQUEST_APPROVE_ATTEMPTED",
                    userId: e
                });
                try {
                    yield o("PolarisAPIApproveFollowRequest").approveFollowRequest(e, t), n({
                        type: "FOLLOW_REQUEST_APPROVE_SUCCEEDED",
                        userId: e
                    })
                } catch (t) {
                    n({
                        error: t,
                        type: "FOLLOW_REQUEST_APPROVE_FAILED",
                        userId: e
                    })
                }
            });
            return function(e) {
                return r.apply(this, arguments)
            }
        })()
    }

    function s(e, t) {
        return (function() {
            var r = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n) {
                n({
                    type: "FOLLOW_REQUEST_IGNORE_ATTEMPTED",
                    userId: e
                });
                try {
                    yield o("PolarisAPIIgnoreFollowRequest").ignoreFollowRequest(e), t == null || t.onSuccess == null || t.onSuccess(), n({
                        type: "FOLLOW_REQUEST_IGNORE_SUCCEEDED",
                        userId: e
                    })
                } catch (t) {
                    n({
                        error: t,
                        type: "FOLLOW_REQUEST_IGNORE_FAILED",
                        userId: e
                    })
                }
            });
            return function(e) {
                return r.apply(this, arguments)
            }
        })()
    }

    function u() {
        return (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                e({
                    type: "FOLLOW_REQUESTS_REQUESTED"
                });
                try {
                    var t, n = yield o("PolarisAPIGetFollowRequests").getFollowRequests(), a = (t = r("polarisTransformActivityFeedUserEntities")(o("polarisNormalizeUserDicts").normalizeUserDicts(n.users).entities.userDicts).users) != null ? t : {};
                    e({
                        payload: {
                            follow_requests: a
                        },
                        type: "FOLLOW_REQUESTS_LOADED"
                    })
                } catch (t) {
                    e({
                        error: t,
                        type: "FOLLOW_REQUESTS_FAILED"
                    })
                }
            });
            return function(t) {
                return e.apply(this, arguments)
            }
        })()
    }
    l.approveFollowRequest = e, l.ignoreFollowRequest = s, l.loadFollowRequests = u
}), 98)