__d("polarisDirectReducer", ["invariant", "MercuryLocalIDs", "PolarisConfig", "PolarisDirectConstants", "PolarisDirectLogger", "PolarisWebStorage", "immutable-4.0.0-rc.9", "isStringNullOrEmpty", "nullthrows", "polarisNormalizeDirectUsers"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = new(o("PolarisDirectLogger")).DirectLogger("directReducer");

    function u() {
        var e = r("PolarisWebStorage").getLocalStorage(),
            t = e && e.getItem(o("PolarisDirectConstants").HAS_INTEROP_UPGRADED);
        return r("isStringNullOrEmpty")(t) ? null : JSON.parse(t)
    }

    function c() {
        var t, n, r = o("PolarisConfig").getInitialDirectBadgeCountAsJSONString(),
            a = null,
            i = null;
        if (r != null && r.length !== 0) try {
            var l = JSON.parse(r),
                c = l.badge_count,
                d = l.badge_count_at_ms,
                m = l.seq_id;
            a = {
                count: c,
                timestamp: d
            }, i = m
        } catch (e) {
            s(0, 61445, r)
        }
        return e.debugTrace("initial_state", babelHelpers.extends({}, a, {
            seqId: i
        })), {
            badge: a,
            blockedGroupThreadsViewed: o("immutable-4.0.0-rc.9").Map(),
            chatTabs: {
                chatBubbles: o("immutable-4.0.0-rc.9").Map(),
                newMessageOpen: !1,
                threadIds: o("immutable-4.0.0-rc.9").List()
            },
            emojis: {
                frequentlyUsed: o("immutable-4.0.0-rc.9").List(),
                usageFrequenciesCounter: o("immutable-4.0.0-rc.9").Map()
            },
            hasInteropUpgraded: (t = u()) == null ? void 0 : t.status,
            hasInteropUpgradedTimestamp: (n = u()) == null ? void 0 : n.lastCheckedAt,
            inboxLoaded: !1,
            inboxLoading: !1,
            inboxPagination: {
                hasOlder: !1,
                isLoading: !1,
                oldestCursor: null
            },
            inboxSecondaryLoaded: !1,
            isLoadingPendingThreads: !1,
            messages: o("immutable-4.0.0-rc.9").Map(),
            pendingRequestPagination: null,
            realtimeState: {
                irisConnectivity: "Unsubscribed",
                mqttConnectivity: "Disconnected",
                subscriptionType: null
            },
            reply: null,
            restrictedGroupThreadsViewed: o("immutable-4.0.0-rc.9").Map(),
            seqId: i,
            snapshotAt: null,
            threadExitCounter: o("immutable-4.0.0-rc.9").Map(),
            threads: o("immutable-4.0.0-rc.9").Map(),
            users: o("immutable-4.0.0-rc.9").Map(),
            verifiedUserCalling: {
                notEnabledModalOpen: !1,
                notFollowingUsername: null
            }
        }
    }

    function d(e, t, n) {
        var a = e.threads;
        return (a || o("immutable-4.0.0-rc.9").Map()).mergeWith(function(t, o) {
            var a = null,
                i = o.last_permanent_item;
            if (t != null && (o.items != null ? a = new Set([].concat(t.items, o.items)) : a = new Set(t.items), n != null && o.last_permanent_item != null)) {
                var l = e.messages.get(t.last_permanent_item),
                    s = n[o.last_permanent_item];
                l && r("nullthrows")(s).timestamp < l.timestamp && (i = t.last_permanent_item)
            }
            return babelHelpers.extends({}, t, o, {
                items: a != null ? Array.from(a) : o.items,
                last_permanent_item: i
            })
        }, t)
    }

    function m(e, t) {
        var n = e.messages;
        return n == null && (n = new(o("immutable-4.0.0-rc.9")).Map), n.merge(t)
    }

    function p(e, t) {
        var n = e.users;
        return n == null && (n = new(o("immutable-4.0.0-rc.9")).Map), n.mergeWith(function(e, t) {
            return babelHelpers.extends({}, e, t)
        }, t)
    }

    function _(e, t, n) {
        return e.threads.update(t, function(e) {
            if (e == null) return e;
            var t = e.items,
                r = e.last_permanent_item,
                o = t.filter(function(e) {
                    return e !== n
                });
            return n === r && (r = o[0]), babelHelpers.extends({}, e, {
                items: o,
                last_permanent_item: r
            })
        })
    }

    function f(e, t, n) {
        return e.users.update(t, function(e) {
            return babelHelpers.extends({}, e, {
                friendship_status: babelHelpers.extends({}, e == null ? void 0 : e.friendship_status, {
                    blocking: n
                })
            })
        })
    }

    function g(e, t, n) {
        return e.users.update(t, function(e) {
            return babelHelpers.extends({}, e, {
                friendship_status: babelHelpers.extends({}, e == null ? void 0 : e.friendship_status, {
                    is_restricted: n
                })
            })
        })
    }

    function h(e, t) {
        switch (e === void 0 && (e = c()), t.type) {
            case "DIRECT_CLEAR": {
                var n, a = t.viewerId,
                    i = r("nullthrows")(e.users.get(a)),
                    l = c();
                return babelHelpers.extends({}, l, {
                    users: p(l, (n = {}, n[a] = i, n))
                })
            }
            case "VIEWER_DATA_LOADED": {
                var s = o("polarisNormalizeDirectUsers").normalizeDirectUsers([t.viewerData]).entities.users;
                return babelHelpers.extends({}, e, {
                    users: p(e, s)
                })
            }
            case "DIRECT_INBOX_READY":
                return babelHelpers.extends({}, e, {
                    inboxLoading: !1
                });
            case "DIRECT_INBOX_LOADING":
                return babelHelpers.extends({}, e, {
                    inboxLoading: !0
                });
            case "DIRECT_INBOX_LOADED": {
                var u = babelHelpers.extends({}, e, {
                    inboxPagination: t.inboxPagination,
                    isLoadingPendingThreads: t.pendingRequestsTotal === 0 ? !1 : e.isLoadingPendingThreads,
                    messages: m(e, t.messages),
                    seqId: t.seqId != null ? t.seqId : e.seqId,
                    snapshotAt: e.snapshotAt != null ? e.snapshotAt : t.at,
                    threads: d(e, t.threads, t.messages),
                    users: p(e, t.users)
                });
                return t.secondaryInbox === !0 ? babelHelpers.extends({}, u, {
                    inboxSecondaryLoaded: !0
                }) : babelHelpers.extends({}, u, {
                    inboxLoaded: !0,
                    inboxLoading: !1
                })
            }
            case "DIRECT_INBOX_LOAD_FAILED":
                return babelHelpers.extends({}, e, {
                    inboxLoading: !1,
                    inboxPagination: babelHelpers.extends({}, e.inboxPagination, {
                        isLoading: !1
                    })
                });
            case "DIRECT_INTEROP_STATUS_UPDATED":
                return babelHelpers.extends({}, e, {
                    hasInteropUpgraded: t.hasInteropUpgraded,
                    hasInteropUpgradedTimestamp: t.hasInteropUpgradedTimestamp
                });
            case "DIRECT_THREAD_LOADED":
                return babelHelpers.extends({}, e, {
                    messages: m(e, t.messages),
                    threads: d(e, t.threads, t.messages),
                    users: p(e, t.users)
                });
            case "DIRECT_REMOVE_THREAD":
                return babelHelpers.extends({}, e, {
                    threads: e.threads.delete(t.threadId)
                });
            case "DIRECT_MESSAGE_REMOVED": {
                var h = t.itemId,
                    y = t.threadId,
                    C = _(e, y, h),
                    b = e.messages.delete(h);
                return babelHelpers.extends({}, e, {
                    messages: b,
                    threads: C
                })
            }
            case "DIRECT_MESSAGE_REACTION_UPDATED": {
                var v, S, R = t.emoji,
                    L = t.itemId,
                    E = t.likeAction,
                    k = t.superReactType,
                    I = t.timestamp,
                    T = t.userId,
                    D = e.messages.get(L),
                    x = (D == null || (v = D.reactions) == null ? void 0 : v.likes) || [],
                    $ = (D == null || (S = D.reactions) == null ? void 0 : S.emojis) || [];
                if (E === o("PolarisDirectConstants").LikeAction.CREATED) {
                    var P = x.find(function(e) {
                            return e.sender_id === T
                        }),
                        N = $.findIndex(function(e) {
                            return e.sender_id === T
                        });
                    !P && (t.emoji == null || t.emoji === o("PolarisDirectConstants").DEFAULT_EMOJI_REACTION) && (x = [].concat(x, [{
                        client_context: o("MercuryLocalIDs").generateOfflineThreadingID(),
                        sender_id: T,
                        timestamp: I != null ? I : Date.now() * 1e3
                    }]));
                    var M = {
                        client_context: o("MercuryLocalIDs").generateOfflineThreadingID(),
                        emoji: R != null ? R : o("PolarisDirectConstants").DEFAULT_EMOJI_REACTION,
                        sender_id: T,
                        super_react_type: k,
                        timestamp: I != null ? I : Date.now() * 1e3
                    };
                    N >= 0 ? $ = $.slice(0, N).concat(M).concat($.slice(N + 1, $.length)) : $ = [].concat($, [M])
                } else E === o("PolarisDirectConstants").LikeAction.DELETED && (x = x.filter(function(e) {
                    return e.sender_id !== T
                }), $ = $.filter(function(e) {
                    return e.sender_id !== T
                }));
                var w = e.messages.update(L, function(e) {
                    return e == null ? e : babelHelpers.extends({}, e, {
                        reactions: babelHelpers.extends({}, e == null ? void 0 : e.reactions, {
                            emojis: $,
                            likes: x,
                            likes_count: x.length
                        })
                    })
                });
                return babelHelpers.extends({}, e, {
                    messages: w
                })
            }
            case "DIRECT_MESSAGE_UPDATED": {
                var A = t.message,
                    F = t.mutationToken,
                    O = t.threadId,
                    B = t.users,
                    W = t.viewerId,
                    q = e,
                    U = q.chatTabs,
                    V = e,
                    H = V.messages,
                    G = V.threads;
                F != null && (G = _(e, O, F), H = H.delete(F)), G = G.update(O, function(e) {
                    if (e == null) return e;
                    var t = new Set([].concat(e.items)),
                        n = e.last_activity_at,
                        r = e.last_permanent_item,
                        a = {};
                    if (A != null && !t.has(A.id)) {
                        var i;
                        if (A.item_type !== o("PolarisDirectConstants").ThreadItemType.RAVEN_MEDIA) {
                            (n == null || n < A.timestamp) && (n = A.timestamp);
                            var l = H.get(r);
                            (l == null || l.timestamp < A.timestamp) && (r = A.id)
                        }
                        if (t.add(A.id), W === A.user_id && (((i = e.last_seen_at[W]) == null ? void 0 : i.timestamp) == null || A.timestamp > e.last_seen_at[W].timestamp)) {
                            var s;
                            a = (s = {}, s[W] = {
                                item_id: A.id,
                                timestamp: A.timestamp
                            }, s)
                        }
                    }
                    return babelHelpers.extends({}, e, {
                        items: Array.from(t),
                        last_activity_at: n,
                        last_permanent_item: r,
                        last_seen_at: babelHelpers.extends({}, e.last_seen_at, a)
                    })
                }), A != null && (H = H.set(A.id, A));
                var z = B != null ? p(e, B) : e.users,
                    j = U.chatBubbles;
                return babelHelpers.extends({}, e, {
                    chatTabs: babelHelpers.extends({}, U, {
                        chatBubbles: j
                    }),
                    messages: H,
                    threads: G,
                    users: z
                })
            }
            case "DIRECT_INBOX_PENDING_THREADS_LOADED":
                return babelHelpers.extends({}, e, {
                    isLoadingPendingThreads: !1,
                    messages: m(e, t.messages),
                    pendingRequestPagination: t.pagination,
                    threads: d(e, t.threads, t.messages),
                    users: p(e, t.users)
                });
            case "DIRECT_SEEN_STATE_UPDATED": {
                var K = t.messageId,
                    Q = t.threadId,
                    X = t.timestamp,
                    Y = t.userId,
                    J = e.threads;
                return J = J.update(Q, function(e) {
                    var t;
                    return e == null ? e : babelHelpers.extends({}, e, {
                        last_seen_at: babelHelpers.extends({}, e.last_seen_at, (t = {}, t[Y] = {
                            item_id: K,
                            timestamp: X
                        }, t))
                    })
                }), babelHelpers.extends({}, e, {
                    threads: J
                })
            }
            case "DIRECT_THREAD_ADMIN_ADDED": {
                var Z = t.adminUserId,
                    ee = t.threadId,
                    te = e.threads;
                return te = te.update(ee, function(e) {
                    if (e == null) return e;
                    var t = new Set([].concat(e.admin_user_ids, [Z])),
                        n = Array.from(t);
                    return babelHelpers.extends({}, e, {
                        admin_user_ids: n
                    })
                }), babelHelpers.extends({}, e, {
                    threads: te
                })
            }
            case "DIRECT_THREAD_ADMIN_REMOVED": {
                var ne = t.adminUserId,
                    re = t.threadId,
                    oe = e.threads;
                return oe = oe.update(re, function(e) {
                    if (e == null) return e;
                    var t = e.admin_user_ids.filter(function(e) {
                        return e !== ne
                    });
                    return babelHelpers.extends({}, e, {
                        admin_user_ids: t
                    })
                }), babelHelpers.extends({}, e, {
                    threads: oe
                })
            }
            case "DIRECT_THREAD_DM_SETTINGS_UPDATED": {
                var ae = t.dm_settings,
                    ie = t.threadId,
                    le = e.threads;
                return le = le.update(ie, function(e) {
                    return e == null ? e : babelHelpers.extends({}, e, {
                        dm_settings: ae
                    })
                }), babelHelpers.extends({}, e, {
                    threads: le
                })
            }
            case "DIRECT_TYPING_INDICATOR_STOPPED": {
                var se = t.senderId,
                    ue = t.threadId,
                    ce = t.timestamp,
                    de = e.threads;
                return de = de.update(ue, function(e) {
                    if (e == null) return e;
                    var t = e.users_typing;
                    t == null && (t = new Map);
                    var n = t.get(se);
                    return n && n.timestamp <= ce && (window.clearTimeout(n.timerId), t.delete(se)), babelHelpers.extends({}, e, {
                        users_typing: t
                    })
                }), babelHelpers.extends({}, e, {
                    threads: de
                })
            }
            case "DIRECT_SEQ_ID_UPDATED": {
                var me = t.seqId;
                return babelHelpers.extends({}, e, {
                    seqId: me
                })
            }
            case "DIRECT_UNSEEN_COUNT_UPDATED": {
                var pe = t.count;
                return babelHelpers.extends({}, e, {
                    badge: babelHelpers.extends({}, e.badge, {
                        count: pe,
                        timestamp: Date.now()
                    })
                })
            }
            case "DIRECT_MQTT_CONNECTIVITY_CHANGED":
                return babelHelpers.extends({}, e, {
                    realtimeState: babelHelpers.extends({}, e.realtimeState, {
                        mqttConnectivity: t.mqttConnectivity
                    })
                });
            case "DIRECT_IRIS_CONNECTIVITY_CHANGED": {
                var _e = t.irisConnectivity,
                    fe = t.subscriptionType;
                return babelHelpers.extends({}, e, {
                    realtimeState: babelHelpers.extends({}, e.realtimeState, {
                        irisConnectivity: _e,
                        subscriptionType: fe
                    })
                })
            }
            case "DIRECT_BLOCK_USER":
                return babelHelpers.extends({}, e, {
                    users: f(e, t.userId, !0)
                });
            case "DIRECT_UNBLOCK_USER":
                return babelHelpers.extends({}, e, {
                    users: f(e, t.userId, !1)
                });
            case "DIRECT_RESTRICT_USER": {
                var ge = t.threadId,
                    he = t.userId,
                    ye = e.threads;
                return ge != null && (ye = ye.update(ge, function(e) {
                    return e == null ? e : babelHelpers.extends({}, e, {
                        pending: !0
                    })
                })), babelHelpers.extends({}, e, {
                    threads: ye,
                    users: g(e, he, !0)
                })
            }
            case "DIRECT_UNRESTRICT_USER":
                return babelHelpers.extends({}, e, {
                    users: g(e, t.userId, !1)
                });
            default:
                return e
        }
    }
    l.getInitialState = c, l.directReducer = h
}), 98)