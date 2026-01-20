__d("polarisFollowRequestReducer", ["invariant", "PolarisFollowRequestState"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        error: null,
        loading: !1,
        requests: null
    };

    function u(e) {
        return e.map(function(e) {
            var t;
            return {
                error: null,
                status: o("PolarisFollowRequestState").FollowRequestStatus.Pending,
                userId: (t = e.id) != null ? t : ""
            }
        })
    }

    function c(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "FOLLOW_REQUESTS_REQUESTED":
                return babelHelpers.extends({}, t, {
                    error: null,
                    loading: !0
                });
            case "FOLLOW_REQUESTS_LOADED": {
                var r = [];
                for (var a of Object.keys(n.payload.follow_requests)) r.push(n.payload.follow_requests[a]);
                return babelHelpers.extends({}, t, {
                    error: null,
                    loading: !1,
                    requests: u(r)
                })
            }
            case "FOLLOW_REQUESTS_FAILED":
                return babelHelpers.extends({}, t, {
                    error: n.error,
                    loading: !1
                });
            case "FOLLOW_REQUEST_APPROVE_ATTEMPTED": {
                t.requests || s(0, 51374);
                var i = [].concat(t.requests),
                    l = t.requests.findIndex(function(e) {
                        return e.userId === n.userId
                    });
                return l === -1 ? t : (i[l] = babelHelpers.extends({}, i[l], {
                    status: o("PolarisFollowRequestState").FollowRequestStatus.Approving
                }), babelHelpers.extends({}, t, {
                    requests: i
                }))
            }
            case "FOLLOW_REQUEST_APPROVE_SUCCEEDED": {
                if (t.requests == null) return t;
                var c = [].concat(t.requests),
                    d = c.findIndex(function(e) {
                        return e.userId === n.userId
                    });
                return d === -1 ? t : (c[d] = babelHelpers.extends({}, c[d], {
                    error: null,
                    status: o("PolarisFollowRequestState").FollowRequestStatus.Approved
                }), babelHelpers.extends({}, t, {
                    requests: c
                }))
            }
            case "FOLLOW_REQUEST_APPROVE_FAILED": {
                if (t.requests == null) return t;
                var m = [].concat(t.requests),
                    p = m.findIndex(function(e) {
                        return e.userId === n.userId
                    });
                return p === -1 ? t : (m[p] = babelHelpers.extends({}, m[p], {
                    error: n.error && n.error.responseObject,
                    status: o("PolarisFollowRequestState").FollowRequestStatus.Pending
                }), babelHelpers.extends({}, t, {
                    requests: m
                }))
            }
            case "FOLLOW_REQUEST_IGNORE_ATTEMPTED": {
                t.requests || s(0, 51376);
                var _ = [].concat(t.requests),
                    f = _.findIndex(function(e) {
                        return e.userId === n.userId
                    });
                return f === -1 ? t : (_[f] = babelHelpers.extends({}, _[f], {
                    status: o("PolarisFollowRequestState").FollowRequestStatus.Ignoring
                }), babelHelpers.extends({}, t, {
                    requests: _
                }))
            }
            case "FOLLOW_REQUEST_IGNORE_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    requests: t.requests && t.requests.filter(function(e) {
                        return e.userId !== n.userId
                    })
                });
            case "FOLLOW_REQUEST_IGNORE_FAILED": {
                if (t.requests == null) return t;
                var g = [].concat(t.requests),
                    h = g.findIndex(function(e) {
                        return e.userId === n.userId
                    });
                return h === -1 ? t : (g[h] = babelHelpers.extends({}, g[h], {
                    status: o("PolarisFollowRequestState").FollowRequestStatus.Pending
                }), babelHelpers.extends({}, t, {
                    requests: g
                }))
            }
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.followRequestReducer = c
}), 98)