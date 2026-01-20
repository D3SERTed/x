__d("polarisLiveSelectors", ["nullthrows", "polarisCreateSelectorWithArg", "polarisNavigationSelectors", "reselect"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n;
        return ((n = e.live.liveStatus) == null ? void 0 : n[t]) === !0
    }
    var s = r("polarisCreateSelectorWithArg")(function(e) {
            return e.live.broadcasts
        }, function(e) {
            return function(t) {
                var n, r = Object.values(e).find(function(e) {
                    if (e.broadcast_owner === t) return !0;
                    if (e.cobroadcasters != null) {
                        for (var n of e.cobroadcasters)
                            if (n === t) return !0
                    }
                    return !1
                });
                return (n = r == null ? void 0 : r.id) != null ? n : null
            }
        }),
        u = r("polarisCreateSelectorWithArg")(function(e) {
            return e.live.broadcasts
        }, function(e) {
            return function(t) {
                var n, r = Object.values(e).find(function(e) {
                    if (e.broadcast_owner === t) return !0;
                    if (e.cobroadcasters != null) {
                        for (var n of e.cobroadcasters)
                            if (n === t) return !0
                    }
                    return !1
                });
                return (n = r == null ? void 0 : r.visibility) != null ? n : null
            }
        });

    function c(e, t) {
        return r("nullthrows")(e.live.users[t])
    }

    function d(e, t) {
        var n = f(e, t);
        return c(e, r("nullthrows")(n == null ? void 0 : n.broadcast_owner))
    }

    function m(e, t) {
        var n, r = f(e, t),
            o = r == null || (n = r.cobroadcasters) == null ? void 0 : n[0];
        return o == null ? null : c(e, o)
    }
    var p = o("reselect").createSelector([d, m], function(e, t) {
        var n;
        return (e == null || (n = e.friendship_status) == null ? void 0 : n.following) !== !0 && t != null ? {
            primary: t,
            secondary: e
        } : {
            primary: e,
            secondary: t
        }
    });

    function _(e) {
        return Object.values(e.live.broadcasts).filter(function(e) {
            return e.ranked_position != null
        })
    }

    function f(e, t) {
        var n;
        return (n = e.live.broadcasts) == null ? void 0 : n[t]
    }

    function g(e, t) {
        var n;
        return (n = e.live.broadcasts) == null || (n = n[t]) == null ? void 0 : n.is_affiliate
    }

    function h(e, t) {
        var n, r = e.live.broadcasts[t];
        if (r == null || e.live.users == null) return null;
        var o = e.live.users[r.broadcast_owner],
            a = (n = r.cobroadcasters) == null ? void 0 : n.map(function(t) {
                return e.live.users[t]
            });
        return {
            broadcastOwner: o,
            cobroadcasters: a
        }
    }

    function y(e, t) {
        var n = e.live.comments[t];
        return n != null ? n : []
    }
    var C = o("reselect").createSelector(o("polarisNavigationSelectors").getEntrypoint, function(e) {
        return v(e)
    });

    function b(e) {
        var t = C(e);
        return t != null ? t : "unknown"
    }

    function v(e) {
        switch (e) {
            case null:
                return null;
            case "/":
                return "live_feed_timeline";
            default:
                return "live_profile"
        }
    }

    function S(e) {
        return e.live.appInstallSheetOpen
    }
    l.isLive = e, l.getBroadcastIdByUserId = s, l.getBroadcastVisibilityByUserId = u, l.getLiveUserById = c, l.getBroadcastOwner = d, l.getDisplayedBroadcasters = p, l.getBroadcastStoryTrayItems = _, l.getBroadcast = f, l.getIsAffiliate = g, l.getBroadcastersFromBroadcastId = h, l.getCommentsForBroadcastId = y, l.getLiveContainerModuleNullable = C, l.getLiveContainerModule = b, l.isAppInstallSheetOpen = S
}), 98)