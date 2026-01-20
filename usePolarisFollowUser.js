__d("usePolarisFollowUser", ["CometRelay", "FBLogger", "Promise", "QPLUserFlow", "RelayFBConnectionHandler", "polarisGetXDTUserDict", "qpl", "react", "react-compiler-runtime", "usePolarisFollowUserFollowMutation.graphql", "usePolarisFollowUserUnfollowMutation.graphql"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = (c || (c = o("react"))).useCallback,
        m = e !== void 0 ? e : e = n("usePolarisFollowUserFollowMutation.graphql"),
        p = s !== void 0 ? s : s = n("usePolarisFollowUserUnfollowMutation.graphql");

    function _() {
        var e = o("react-compiler-runtime").c(3),
            t = o("CometRelay").useMutation(m),
            a = t[0],
            i = o("CometRelay").useMutation(p),
            l = i[0],
            s;
        return e[0] !== a || e[1] !== l ? (s = function(t, i) {
            var e = i ? r("qpl")._(379204720, "1722") : r("qpl")._(379193744, "299"),
                s = function(n) {
                    var e = o("RelayFBConnectionHandler").getAllConnectionsWithKey(n, n.getRoot(), "PolarisFeedPage__xdt_api__v1__feed__timeline__connection");
                    e == null || e.forEach(function(e) {
                        var n, r = (n = e == null ? void 0 : e.getValue("unfollowed_users")) != null ? n : [];
                        Array.isArray(r) && (i ? e.setValue(r.filter(function(e) {
                            return e !== t
                        }), "unfollowed_users") : e.setValue([].concat(r, [t]), "unfollowed_users"))
                    });
                    var a = r("polarisGetXDTUserDict")(n, t);
                    if (a == null) {
                        r("FBLogger")("ig_web").warn("Cannot find user to update friendship status");
                        return
                    }
                    var l = a.getOrCreateLinkedRecord("friendship_status", "XDTRelationshipInfoDict");
                    l.setValue(i, "following"), i || l.setValue(!1, "outgoing_request")
                };
            return new(u || (u = n("Promise")))(function(n, o) {
                i ? a({
                    onCompleted: function(o) {
                        r("QPLUserFlow").endSuccess(e), n(o.xdt_api__v1__friendships__create__target_user_id.friendship_status.following === !0)
                    },
                    onError: function(n) {
                        r("QPLUserFlow").endFailure(e, "request_failed"), o(n)
                    },
                    optimisticUpdater: s,
                    updater: s,
                    variables: {
                        target_user_id: Number(t)
                    }
                }) : l({
                    onCompleted: function(o) {
                        r("QPLUserFlow").endSuccess(e), n(o.xdt_api__v1__friendships__destroy__target_user_id.friendship_status.following === !0)
                    },
                    onError: function(n) {
                        r("QPLUserFlow").endFailure(e, "request_failed"), o(n)
                    },
                    optimisticUpdater: s,
                    updater: s,
                    variables: {
                        target_user_id: Number(t)
                    }
                })
            })
        }, e[0] = a, e[1] = l, e[2] = s) : s = e[2], s
    }
    l.default = _
}), 98)