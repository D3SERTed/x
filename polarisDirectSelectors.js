__d("polarisDirectSelectors", ["nullthrows", "polarisCreateSelectorWithArg", "reselect"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 20;

    function u() {
        return o("reselect").createSelector(function(e, t) {
            return e.direct.users
        }, function(e, t) {
            return t.users
        }, function(e, t) {
            return t.map(function(t) {
                return r("nullthrows")(e.get(t))
            })
        })
    }

    function c(e, t) {
        return r("nullthrows")(e.direct.users.get(String(t)))
    }
    var d = r("polarisCreateSelectorWithArg")(function(e) {
        return e.direct.users
    }, function(e) {
        return function(t) {
            return t.map(function(t) {
                var n = r("nullthrows")(e.get(String(t)));
                return n.username
            })
        }
    });

    function m(e) {
        return e.direct.threads
    }

    function p(e) {
        return e.direct.pendingRequestPagination
    }
    var _ = (e = o("reselect")).createSelector(m, function(e) {
            return e.filter(function(e) {
                return !e.pending
            })
        }),
        f = e.createSelector(_, function(e, t) {
            return t.activeTab
        }, function(e, t) {
            return e.filter(function(e) {
                return t == null || t === e.folder
            })
        });

    function g(e) {
        return e.sort(function(e, t) {
            return t.last_activity_at - e.last_activity_at
        })
    }

    function h(e) {
        var t = g(e);
        return t.keySeq().toArray()
    }
    var y = e.createSelector(_, h),
        C = e.createSelector(f, h);

    function b(e, t) {
        var n = t.filteredCandidates || [];
        return e.direct.users.filter(function(e) {
            return !n.includes(e.id)
        })
    }
    var v = e.createSelector([_, b, function(e, t) {
        return t.includeGroup
    }], function(e, t, n) {
        var r = g(e),
            o = new Map;
        return r.forEach(function(e) {
            if (!e.is_group && e.users.length === 1) {
                var r = t.get(e.users[0]);
                r && o.set(r.id, {
                    candidate: r,
                    type: "user"
                })
            } else n === !0 && e.is_group && o.set(e.id, {
                candidate: e,
                type: "thread"
            })
        }), o
    });

    function S(e, t) {
        return r("nullthrows")(e.direct.messages.get(t.messageId))
    }

    function R(e, t) {
        var n = r("nullthrows")(e.users.viewerId);
        return E(e, t, n)
    }
    var L = e.createSelector([y, function(e) {
        return e
    }], function(e, t) {
        return e.slice(0, s).reduce(function(e, n) {
            var r = R(t, n);
            return r ? e : e + 1
        }, 0)
    });

    function E(e, t, n) {
        var r = e.direct.threads.get(t);
        if (r != null && r.last_activity_at != null) {
            var o = r.last_activity_at,
                a = r.last_seen_at && r.last_seen_at[n];
            if (r.last_permanent_item != null) {
                var i = e.direct.messages.get(r.last_permanent_item);
                if (i != null && i.user_id != null && i.user_id === n) return !0
            }
            if (a) return o <= a.timestamp
        }
        return !1
    }

    function k(e, t) {
        var n;
        return (n = e.direct.messages.get(t.messageId)) == null || (n = n.reactions) == null ? void 0 : n.emojis
    }
    var I = r("polarisCreateSelectorWithArg")(function(e) {
        return e.direct.threads
    }, function(e) {
        return function(t) {
            return e.findKey(function(e) {
                return !e.is_group && e.users.length === 1 && e.users[0] === t || e.users.length === 0 && e.viewer_id === t
            })
        }
    });

    function T(e, t) {
        var n = e.direct.threads.get(t);
        return n ? n.messaging_thread_key : null
    }

    function D(e, t) {
        return e.direct.threadExitCounter.get(t)
    }
    l.makeGetDirectUsersByIds = u, l.getDirectUserById = c, l.getDirectUsernameById = d, l.getPendingRequestsPagination = p, l.getCreatorInboxThreadIds = C, l.getFallbackCandidates = v, l.getMessageFromId = S, l.getThreadSeenByViewer = R, l.getBadgeCount = L, l.getEmojiList = k, l.getThreadIdForUserId = I, l.getMessagingThreadKeyForThreadId = T, l.getThreadExitCounter = D
}), 98)