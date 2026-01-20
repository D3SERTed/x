__d("polarisLiveReducer", ["PolarisLiveConstants", "uuidv4", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        appInstallSheetOpen: !1,
        broadcasts: {},
        comments: {},
        liveStatus: {},
        pinnedComment: null,
        pinnedQuestion: null,
        users: {},
        viewerSessionId: r("uuidv4")()
    };

    function s(e, t) {
        return t == null ? e.broadcasts : babelHelpers.extends({}, e.broadcasts, t)
    }

    function u(e, t) {
        return babelHelpers.extends({}, e.users, t)
    }

    function c(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "LIVE_BROADCAST_HEARTBEAT_LOADED": {
                var a, i = n.broadcastId,
                    l = n.charityDonationInfo,
                    c = n.cobroadcasters,
                    d = n.status,
                    m = n.viewerCount,
                    p = t.broadcasts,
                    _ = p[n.broadcastId];
                if (_ == null) return t;
                var f = babelHelpers.extends({}, _, {
                        broadcast_status: d,
                        cobroadcasters: c,
                        viewer_count: m
                    }),
                    g = _ == null ? void 0 : _.charity_info;
                return g != null && (f.charity_info = babelHelpers.extends({}, g, l)), babelHelpers.extends({}, t, {
                    broadcasts: babelHelpers.extends({}, p, (a = {}, a[i] = f, a))
                })
            }
            case "LIVE_BROADCASTS_LOADED":
                return babelHelpers.extends({}, t, {
                    broadcasts: n.broadcasts,
                    users: n.users
                });
            case "LIVE_BROADCASTS_UPDATED":
                return babelHelpers.extends({}, t, {
                    broadcasts: s(t, n.broadcasts),
                    users: u(t, n.users)
                });
            case "LIVE_COMMENTS_LOADED": {
                var h, y, C = n.broadcastId,
                    b = n.comments,
                    v = n.muted,
                    S = n.pinnedComment,
                    R = n.viewerUsername,
                    L = babelHelpers.extends({}, t),
                    E = [].concat((h = t.comments[C]) != null ? h : []);
                if (b.length > 0) {
                    var k;
                    b.reverse().filter(function(e) {
                        var t;
                        return (e == null || (t = e.user) == null ? void 0 : t.username) !== R
                    }).forEach(function(e) {
                        var t = E.findIndex(function(t) {
                            return t.pk === e.pk
                        });
                        t !== -1 ? E[t] = e : E.push(e)
                    }), L = babelHelpers.extends({}, L, {
                        comments: babelHelpers.extends({}, t.comments, (k = {}, k[C] = E.slice(-o("PolarisLiveConstants").MAX_COMMENTS_TO_PERSIST), k))
                    })
                }
                var I = t.broadcasts,
                    T = I[C];
                if (T != null && T.comments_muted !== v) {
                    var D, x = babelHelpers.extends({}, T, {
                        comments_muted: v
                    });
                    L = babelHelpers.extends({}, L, {
                        broadcasts: babelHelpers.extends({}, I, (D = {}, D[C] = x, D))
                    })
                }
                return ((y = t.pinnedComment) == null ? void 0 : y.pk) !== (S == null ? void 0 : S.pk) && (L = babelHelpers.extends({}, L, {
                    pinnedComment: S
                })), L
            }
            case "LIVE_COMMENTS_MUTED": {
                var $, P = n.broadcastId,
                    N = t.broadcasts,
                    M = N[P];
                return M == null ? t : babelHelpers.extends({}, t, {
                    broadcasts: babelHelpers.extends({}, N, ($ = {}, $[P] = babelHelpers.extends({}, M, {
                        comments_muted: !0
                    }), $))
                })
            }
            case "LIVE_COMMENTS_UNMUTED": {
                var w, A = n.broadcastId,
                    F = t.broadcasts,
                    O = F[A];
                return O == null ? t : babelHelpers.extends({}, t, {
                    broadcasts: babelHelpers.extends({}, F, (w = {}, w[A] = babelHelpers.extends({}, O, {
                        comments_muted: !1
                    }), w))
                })
            }
            case "LIVE_INITIALIZE_PLAYER": {
                var B, W;
                return babelHelpers.extends({}, t, {
                    broadcasts: babelHelpers.extends({}, t.broadcasts, (B = {}, B[n.broadcast.id] = n.broadcast, B)),
                    users: n.user != null ? babelHelpers.extends({}, t.users, (W = {}, W[n.user.id] = n.user, W)) : t.users
                })
            }
            case "LIVE_MEDIA_LOADED": {
                var q;
                return babelHelpers.extends({}, t, {
                    broadcasts: babelHelpers.extends({}, t.broadcasts, (q = {}, q[n.broadcastId] = babelHelpers.extends({}, t.broadcasts[n.broadcastId], {
                        media_id: n.mediaId
                    }), q))
                })
            }
            case "LIVE_POST_COMMENT": {
                var U, V, H = n.broadcastId,
                    G = n.comment,
                    z = (U = t.comments[H]) != null ? U : [];
                return babelHelpers.extends({}, t, {
                    comments: babelHelpers.extends({}, t.comments, (V = {}, V[H] = [].concat(z, [G]), V))
                })
            }
            case "LIVE_PIN_COMMENT": {
                var j = n.pinnedComment;
                return babelHelpers.extends({}, t, {
                    pinnedComment: j
                })
            }
            case "LIVE_UNPIN_COMMENT":
                return babelHelpers.extends({}, t, {
                    pinnedComment: null
                });
            case "PROFILE_PAGE_EXTRAS_LOADED": {
                var K;
                return babelHelpers.extends({}, t, {
                    liveStatus: babelHelpers.extends({}, t.liveStatus, (K = {}, K[n.userId] = n.isLive, K))
                })
            }
            case "LIVE_APP_UPSELL_SHEET_OPEN":
                return r("vulture")("Hy0QgQLaGvQRgv1ZfmfhQBUulsA="), babelHelpers.extends({}, t, {
                    appInstallSheetOpen: !0
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.liveReducer = c
}), 98)