__d("polarisFollowListReducer", ["PolarisFollowListState", "PolarisPaginationUtils", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {};

    function s(e, t, n) {
        var r, a, i, l, s = (r = e[t]) == null ? void 0 : r[n].pagination,
            u = (a = e[t]) != null ? a : o("PolarisFollowListState").EMPTY_LISTS;
        return babelHelpers.extends({}, e, (l = {}, l[t] = babelHelpers.extends({}, u, (i = {}, i[n] = babelHelpers.extends({}, u[n], {
            pagination: o("PolarisPaginationUtils").setPaginationFetching(s, !0),
            shouldLimitListOfFollowers: !1
        }), i)), l))
    }

    function u(e, t, n, a, i, l, s, u) {
        var c, d, m, p, _, f;
        s === void 0 && (s = !1);
        var g = s ? [] : ((c = e[t]) != null ? c : o("PolarisFollowListState").EMPTY_LISTS)[n].userIds,
            h = (a != null ? a : []).concat((d = u == null || (m = u.find(function(e) {
                return e.group === "self_deactivated_followers"
            })) == null ? void 0 : m.facepile) != null ? d : []).map(function(e) {
                return String(r("nullthrows")(e.pk))
            }).filter(function(e) {
                return !g.includes(e)
            }),
            y = g.concat(h),
            C = o("PolarisPaginationUtils").createPaginationState({
                endCursor: i,
                hasNextPage: i != null,
                isFetching: !1,
                loadedCount: y.length,
                visibleCount: y.length
            }),
            b = (p = e[t]) != null ? p : o("PolarisFollowListState").EMPTY_LISTS;
        return babelHelpers.extends({}, e, (f = {}, f[t] = babelHelpers.extends({}, b, (_ = {}, _[n] = {
            pagination: C,
            shouldLimitListOfFollowers: l === null ? !1 : l,
            userIds: y
        }, _)), f))
    }

    function c(t, n) {
        t === void 0 && (t = e);
        var r = n;
        switch (r.type) {
            case "FOLLOW_LIST_FOLLOWERS_REQUEST":
                return s(t, r.userId, "inbound");
            case "FOLLOW_LIST_MUTUAL_FOLLOWERS_REQUEST":
                return s(t, r.userId, "inboundMutual");
            case "FOLLOW_LIST_FOLLOWING_REQUEST":
                return s(t, r.userId, "outbound");
            case "FOLLOW_LIST_FOLLOWERS_SUCCESS": {
                var o = r.resetPagination,
                    a = r.response,
                    i = r.userId;
                return u(t, i, "inbound", a.users, a.next_max_id, a.should_limit_list_of_followers, o, a.groups)
            }
            case "FOLLOW_LIST_MUTUAL_FOLLOWERS_SUCCESS": {
                var l = r.resetPagination,
                    c = r.response,
                    d = r.userId;
                return u(t, d, "inboundMutual", c.users, c.next_max_id, void 0, l)
            }
            case "FOLLOW_LIST_FOLLOWING_SUCCESS": {
                var m = r.resetPagination,
                    p = r.response,
                    _ = r.userId;
                return u(t, _, "outbound", p.users, p.next_max_id, void 0, m)
            }
            case "FOLLOW_LIST_RESET_STATE":
                return e;
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.followListReducer = c
}), 98)