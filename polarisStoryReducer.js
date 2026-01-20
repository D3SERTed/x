__d("polarisStoryReducer", ["invariant", "PolarisReelModel", "PolarisSearchConstants", "PolarisStoryState", "clamp", "filterObject", "immutable-4.0.0-rc.9", "nullthrows", "polarisAdsReducer", "polarisStorySelectors", "uuidv4"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = {
            feedTray: null,
            ranking: (e = o("immutable-4.0.0-rc.9")).Map(),
            traySession: ""
        },
        c = function() {
            var e = {};
            for (var t of o("PolarisStoryState").PolarisStoryTrayVariants.members()) e[t] = babelHelpers.extends({}, u);
            return e
        },
        d = {
            archiveReelsInfo: null,
            archivesIndexLoaded: 0,
            content: c(),
            currentFeed: o("PolarisStoryState").PolarisStoryTrayVariants.HOME,
            currentMediaId: null,
            currentReelId: null,
            currentReelItemIndex: 0,
            currentTrayOrder: [],
            didRequestFullscreenBeforeLastSessionEnded: !1,
            hasOwnReel: !1,
            highlightReelsByUserId: e.Map(),
            initialMediaId: null,
            isAppAttributionOpen: !1,
            isLoading: !1,
            isLoadingStoryViewers: !1,
            loadedStoryArchives: !1,
            localLastIndexByReel: e.Map(),
            reels: e.Map(),
            storyPickerLoadedReels: e.List(),
            tappableObjectsByPostId: e.Map(),
            tappedObjectId: null,
            trayEntrypoint: null,
            trayLoadingId: null,
            trayLoadingSourceElementId: null,
            viewedLoggedOutHighlights: e.Set(),
            viewerSession: "",
            viewersPageInfo: e.Map()
        };

    function m(e, t) {
        var n = {};
        return Object.keys(t).forEach(function(e) {
            n[e] = t[e].tappableObjects
        }), e.withMutations(function(e) {
            Object.keys(n).forEach(function(t) {
                e.set(t, o("immutable-4.0.0-rc.9").List(n[t]))
            })
        })
    }

    function p(e, t) {
        e.id === t.id || s(0, 51640);
        var n = r("filterObject")(t, function(e) {
            return e !== void 0
        });
        return babelHelpers.extends({}, e, n, {
            isLoading: e.isLoading || t.isLoading
        })
    }

    function _(e, t) {
        return babelHelpers.extends({}, p(e, t), {
            isLoading: !1,
            itemIds: t.itemIds
        })
    }

    function f(e, t, n) {
        return n === void 0 && (n = p), e.withMutations(function(e) {
            for (var o of t) {
                o = r("PolarisReelModel").fromGraphResponse(o).toReduxStore();
                var a = e.get(o.id);
                e.set(o.id, a ? n(a, o) : o)
            }
        })
    }

    function g(e, t, n) {
        return n === void 0 && (n = p), e.withMutations(function(e) {
            t.forEach(function(t) {
                var r = e.get(t.id);
                e.set(t.id, r ? n(r, t) : t)
            })
        })
    }

    function h(e, t, n) {
        return e.reels.withMutations(function(e) {
            for (var r of t.reelIds) e.update(r, function(e) {
                return babelHelpers.extends({}, e, {
                    isLoading: n
                })
            })
        })
    }

    function y(e) {
        return e.owner.__typename === "GraphUser" && e.__typename !== "GraphHighlightReel" ? e.latest_reel_media != null && e.latest_reel_media > 0 : !0
    }

    function C(e) {
        return e.ownerType === "GraphUser" && e.type !== "GraphHighlightReel" ? e.latestReelMedia != null && e.latestReelMedia > 0 : !0
    }

    function b(e, t) {
        var n, r, a, i, l, s;
        return {
            end_cursor: (n = (r = e.archiveReelsInfo) == null ? void 0 : r.end_cursor) != null ? n : null,
            has_next_page: (a = (i = e.archiveReelsInfo) == null ? void 0 : i.has_next_page) != null ? a : !0,
            isLoading: t,
            reels: (l = (s = e.archiveReelsInfo) == null ? void 0 : s.reels) != null ? l : o("immutable-4.0.0-rc.9").List()
        }
    }

    function v(e, t, n, r) {
        var a, i, l, s;
        return t.length > 0 ? {
            end_cursor: n,
            has_next_page: r,
            isLoading: (a = (i = e.archiveReelsInfo) == null ? void 0 : i.isLoading) != null ? a : !0,
            reels: o("immutable-4.0.0-rc.9").List([].concat((l = (s = e.archiveReelsInfo) == null ? void 0 : s.reels.toArray()) != null ? l : [], t))
        } : e.archiveReelsInfo
    }

    function S(e, t) {
        return t.length > 0 ? o("immutable-4.0.0-rc.9").List(e.storyPickerLoadedReels.toArray().concat(t).filter(function(e, t, n) {
            return n.findIndex(function(t) {
                return t.id === e.id
            }) === t
        })) : e.storyPickerLoadedReels
    }

    function R(e, t, n) {
        var r, a;
        return e.highlightReelsByUserId.set(t, o("immutable-4.0.0-rc.9").List((r = (a = e.highlightReelsByUserId.get(t)) == null ? void 0 : a.filter(function(e) {
            return e !== n.id
        })) != null ? r : []).unshift(n.id))
    }

    function L(e, t, n, r) {
        var a, i;
        return e.highlightReelsByUserId.set(t, o("immutable-4.0.0-rc.9").List((a = (i = e.highlightReelsByUserId.get(t)) == null ? void 0 : i.filter(function(e) {
            return e !== n.id
        })) != null ? a : []).splice(r, 0, n.id))
    }

    function E(e, t, n) {
        return n.length > 0 ? e.highlightReelsByUserId.set(t, o("immutable-4.0.0-rc.9").List(n.map(function(e) {
            return e.id
        }))) : e.highlightReelsByUserId
    }

    function k(e) {
        var t = Object.keys(e);
        return t.map(function(t) {
            return e[t]
        })
    }

    function I(e) {
        var t = Object.entries(e).reduce(function(e, t) {
            var n = t[0],
                r = t[1],
                o = r.rankedPosition,
                a = r.seenRankedPosition;
            return e.set(n, {
                rankedPosition: o,
                seenRankedPosition: a
            })
        }, new(o("immutable-4.0.0-rc.9")).Map);
        return t
    }

    function T(e, t) {
        e === void 0 && (e = d);
        var n = e.content[e.currentFeed],
            a = t;
        switch (a.type) {
            case "STORY_TRAY_LOADED": {
                var i = a.posts,
                    l = a.reels,
                    s = I(l),
                    u = e.reels;
                return babelHelpers.extends({}, e, {
                    content: D(e, {
                        feedTray: o("immutable-4.0.0-rc.9").Set(Object.keys(l)),
                        ranking: s,
                        traySession: r("uuidv4")()
                    }),
                    reels: g(u, k(l)),
                    tappableObjectsByPostId: m(e.tappableObjectsByPostId, i)
                })
            }
            case "STORY_TRAY_RELAY_SYNC": {
                var c = a.posts,
                    T = a.reels,
                    x = a.variant,
                    $ = I(T),
                    P = e.reels;
                return babelHelpers.extends({}, e, {
                    content: D(e, {
                        feedTray: o("immutable-4.0.0-rc.9").Set(Object.keys(T)),
                        ranking: $
                    }, x),
                    reels: g(P, k(T)),
                    tappableObjectsByPostId: m(e.tappableObjectsByPostId, c)
                })
            }
            case "STORY_AD_ACTIVITY_LOADED":
                return babelHelpers.extends({}, e, {
                    reels: g(e.reels, k(a.reels))
                });
            case "STORY_NEW_HIGHLIGHT_ADDED": {
                var N = a.highlightReels,
                    M = a.posts,
                    w = a.userId,
                    A = Object.keys(N)[0],
                    F = N[A],
                    O = [F];
                return babelHelpers.extends({}, e, {
                    currentReelItemIndex: 0,
                    highlightReelsByUserId: R(e, w, F),
                    reels: g(e.reels, O),
                    tappableObjectsByPostId: m(e.tappableObjectsByPostId, M)
                })
            }
            case "STORY_HIGHLIGHT_EDITED": {
                var B, W, q = a.hasNewReels,
                    U = a.highlightReels,
                    V = a.posts,
                    H = a.userId,
                    G = Object.keys(U)[0],
                    z = U[G],
                    j = [z],
                    K = q ? 0 : (B = (W = e.highlightReelsByUserId.get(H)) == null ? void 0 : W.indexOf(z.id)) != null ? B : 0;
                return babelHelpers.extends({}, e, {
                    currentReelItemIndex: 0,
                    highlightReelsByUserId: L(e, H, z, K),
                    reels: g(e.reels, j),
                    tappableObjectsByPostId: m(e.tappableObjectsByPostId, V)
                })
            }
            case "PROFILE_PAGE_SYNC_RELAY_REEL":
                return babelHelpers.extends({}, e, {
                    reels: g(e.reels, [a.reel])
                });
            case "PROFILE_PAGE_SYNC_RELAY_HIGHLIGHTS":
            case "PROFILE_PAGE_EXTRAS_LOADED": {
                var Q = a.highlightReels,
                    X = a.reel,
                    Y = a.userId,
                    J = [].concat(Q);
                return X != null && C(X) && J.push(X), babelHelpers.extends({}, e, {
                    highlightReelsByUserId: E(e, Y, Q),
                    reels: g(e.reels, J)
                })
            }
            case "POST_PAGE_EXTRAS_LOADED": {
                var Z = a.reel,
                    ee = {};
                return Z != null && y(Z) && (ee = {
                    reels: f(e.reels, [Z])
                }), babelHelpers.extends({}, e, ee)
            }
            case "FOLLOW_LIST_FOLLOWERS_SUCCESS":
            case "FOLLOW_LIST_MUTUAL_FOLLOWERS_SUCCESS":
            case "FOLLOW_LIST_FOLLOWING_SUCCESS": {
                var te = a.response,
                    ne = [];
                for (var re of (oe = te.users) != null ? oe : []) {
                    var oe, ae = re.latest_reel_media,
                        ie = re.pk,
                        le = String(r("nullthrows")(ie));
                    if (ae != null && ae > 0 && !e.reels.has(le)) {
                        var se = {
                            didInvalidate: !1,
                            expiringAt: null,
                            id: le,
                            isCloseFriends: !1,
                            isFanClubStory: !1,
                            isLoading: !1,
                            itemIds: null,
                            latestReelMedia: ae,
                            muted: null,
                            ownerType: "GraphUser",
                            prefetchCount: 0,
                            rankedPosition: null,
                            seen: 0,
                            seenRankedPosition: null,
                            userId: le
                        };
                        ne.push(se)
                    }
                }
                return babelHelpers.extends({}, e, {
                    reels: g(e.reels, ne)
                })
            }
            case "ACTIVITY_FEED_LOADED": {
                var ue = [],
                    ce = babelHelpers.extends({}, a.payload.new_stories, a.payload.old_stories);
                for (var de of Object.keys(ce)) {
                    var me, pe, _e = ce[de],
                        fe = (me = (pe = _e.args) == null || (pe = pe.profile_id) == null ? void 0 : pe.toString()) != null ? me : "";
                    if (_e.user && _e.args.latest_reel_media != null && _e.args.latest_reel_media > 0 && e.reels.get(fe) == null) {
                        var ge, he, ye, Ce, be = {
                            didInvalidate: !1,
                            expiringAt: null,
                            id: fe,
                            isCloseFriends: !1,
                            isFanClubStory: !1,
                            isLoading: !1,
                            itemIds: null,
                            latestReelMedia: (ge = (he = _e.args) == null ? void 0 : he.latest_reel_media) != null ? ge : 0,
                            muted: null,
                            ownerType: "GraphUser",
                            prefetchCount: 0,
                            rankedPosition: null,
                            seen: (ye = (Ce = _e.args) == null ? void 0 : Ce.latest_reel_seen_time) != null ? ye : 0,
                            seenRankedPosition: null,
                            userId: fe
                        };
                        ue.push(be)
                    }
                }
                return babelHelpers.extends({}, e, {
                    reels: g(e.reels, ue)
                })
            }
            case "PARENT_COMMENT_REQUEST_UPDATED_V2":
            case "INITIAL_PARENT_COMMENT_REQUEST_LOADED":
            case "FEED_NEXT_PAGE_LOADED_V2":
            case "FEED_PAGE_LOADED_V2": {
                var ve = [],
                    Se = a.users;
                if (!Se) return e;
                for (var Re of Object.keys(Se)) {
                    var Le = Se[Re];
                    if (Le.latestReelMedia != null && Le.latestReelMedia !== 0 && e.reels.get(Le.id) == null) {
                        var Ee = {
                            didInvalidate: !1,
                            expiringAt: null,
                            id: Le.id,
                            isCloseFriends: !1,
                            isFanClubStory: !1,
                            isLoading: !1,
                            itemIds: null,
                            latestReelMedia: Le.latestReelMedia,
                            muted: null,
                            ownerType: "GraphUser",
                            prefetchCount: 0,
                            rankedPosition: null,
                            seen: 0,
                            seenRankedPosition: null,
                            userId: Le.id
                        };
                        ve.push(Ee)
                    }
                }
                return babelHelpers.extends({}, e, {
                    reels: g(e.reels, ve)
                })
            }
            case "POST_LOADED_V2": {
                var ke = a.users.map(function(t) {
                    return t.latestReelMedia == null || t.latestReelMedia === 0 || e.reels.get(t.id) != null ? null : {
                        didInvalidate: !1,
                        expiringAt: null,
                        id: t.id,
                        isCloseFriends: !1,
                        isFanClubStory: !1,
                        isLoading: !1,
                        itemIds: null,
                        latestReelMedia: t.latestReelMedia,
                        muted: null,
                        ownerType: "GraphUser",
                        prefetchCount: 0,
                        rankedPosition: null,
                        seen: 0,
                        seenRankedPosition: null,
                        userId: t.id
                    }
                }).filter(Boolean);
                return babelHelpers.extends({}, e, {
                    reels: g(e.reels, ke)
                })
            }
            case "RECENT_SEARCH_RESULTS_LOADED": {
                var Ie = [];
                for (var Te of a.recent)
                    if (Te.type === o("PolarisSearchConstants").USER_RESULT && Te.latestReelMedia !== null && Te.latestReelMedia !== 0) {
                        var De = {
                            didInvalidate: !1,
                            expiringAt: null,
                            id: Te.pk,
                            isCloseFriends: !1,
                            isFanClubStory: !1,
                            isLoading: !1,
                            itemIds: null,
                            latestReelMedia: Te.latestReelMedia,
                            muted: null,
                            ownerType: "GraphUser",
                            prefetchCount: 0,
                            rankedPosition: null,
                            seen: Te.seen,
                            seenRankedPosition: null,
                            userId: Te.pk
                        };
                        Ie.push(De)
                    } return babelHelpers.extends({}, e, {
                    reels: g(e.reels, Ie)
                })
            }
            case "SEARCH_RESULTS_LOADED": {
                var xe = [],
                    $e = [];
                for (var Pe of a.results) Pe.type === o("PolarisSearchConstants").USER_RESULT && (Pe.reel && Pe.reel.latest_reel_media != null && Pe.reel.latest_reel_media !== 0 && xe.push(Pe.reel), Pe.reelItem && Pe.reelItem.latestReelMedia != null && Pe.reelItem.latestReelMedia !== 0 && $e.push(Pe.reelItem));
                var Ne = f(e.reels, xe),
                    Me = g(e.reels, $e),
                    we = Ne.merge(Me);
                return babelHelpers.extends({}, e, {
                    reels: we
                })
            }
            case "STORY_REELS_MEDIA_LOADING":
                return babelHelpers.extends({}, e, {
                    reels: h(e, a, !0)
                });
            case "STORY_SET_TRAY":
                return babelHelpers.extends({}, e, {
                    currentTrayOrder: a.trayOrder,
                    localLastIndexByReel: o("immutable-4.0.0-rc.9").Map(),
                    trayLoadingId: a.trayLoadingId,
                    trayLoadingSourceElementId: a.sourceElementId,
                    viewerSession: r("uuidv4")()
                });
            case "STORY_TRAY_PURGE":
                return babelHelpers.extends({}, e, {
                    content: D(e, {
                        feedTray: n.feedTray && n.feedTray.filter(function(t) {
                            return !o("polarisStorySelectors").isExpired(r("nullthrows")(e.reels.get(t)).expiringAt, a.date)
                        })
                    }),
                    trayLoadingId: null
                });
            case "STORY_REELS_MEDIA_LOADED_V2": {
                var Ae = a.posts,
                    Fe = a.reels,
                    Oe = Object.keys(Fe),
                    Be = Oe.map(function(e) {
                        return Fe[e]
                    });
                return babelHelpers.extends({}, e, {
                    reels: g(e.reels, Be, _),
                    tappableObjectsByPostId: m(e.tappableObjectsByPostId, Ae),
                    trayLoadingId: null
                })
            }
            case "STORY_REELS_MEDIA_LOAD_FAILED":
                return babelHelpers.extends({}, e, {
                    reels: h(e, a, !1),
                    trayLoadingId: null
                });
            case "STORY_REELS_SET_CURRENT":
                return babelHelpers.extends({}, e, {
                    currentReelId: a.reelId,
                    currentReelItemIndex: a.reelMediaIndex,
                    isAppAttributionOpen: !1,
                    localLastIndexByReel: e.localLastIndexByReel.set(a.reelId, a.reelMediaIndex),
                    tappedObjectId: null
                });
            case "STORY_REELS_ITEM_SEEN":
                return babelHelpers.extends({}, e, {
                    reels: e.reels.update(a.reelId, function(e) {
                        return babelHelpers.extends({}, r("nullthrows")(e), {
                            seen: Math.max(e.seen || 0, a.reelMediaLastSeen)
                        })
                    })
                });
            case "VIEWER_STORY_RELAY_SYNC":
                return babelHelpers.extends({}, e, {
                    reels: e.reels.update(a.reel.id, function(e) {
                        return e == null ? a.reel : p(e, a.reel)
                    })
                });
            case "UPDATE_STORY_ADS_INJECTION_DATA": {
                var We = a.seenStoryAdIds;
                return babelHelpers.extends({}, e, {
                    reels: e.reels.withMutations(function(e) {
                        e.deleteAll(We)
                    })
                })
            }
            case "STORY_REELS_CLEAR":
                return babelHelpers.extends({}, e, {
                    currentReelItemIndex: 0,
                    currentTrayOrder: [],
                    localLastIndexByReel: o("immutable-4.0.0-rc.9").Map()
                });
            case "STORY_REEL_INVALIDATE":
                return babelHelpers.extends({}, e, {
                    reels: e.reels.update(a.reelId, function(e) {
                        return babelHelpers.extends({}, r("nullthrows")(e), {
                            didInvalidate: !0
                        })
                    })
                });
            case "STORY_SET_TAPPED_OBJECT":
                return babelHelpers.extends({}, e, {
                    tappedObjectId: a.tappedObjectId
                });
            case "STORY_REQUEST_FULLSCREEN":
                return babelHelpers.extends({}, e, {
                    didRequestFullscreenBeforeLastSessionEnded: !0
                });
            case "STORY_EXIT_FULLSCREEN":
                return babelHelpers.extends({}, e, {
                    didRequestFullscreenBeforeLastSessionEnded: !1
                });
            case "STORY_RESUME_SESSION":
                return babelHelpers.extends({}, e, {
                    isAppAttributionOpen: !1,
                    tappedObjectId: null
                });
            case "STORY_OPEN_APP_ATTRIBUTION":
                return babelHelpers.extends({}, e, {
                    isAppAttributionOpen: !0
                });
            case "STORY_PAGE_LOADED":
                return babelHelpers.extends({}, e, {
                    initialMediaId: a.initialMediaId,
                    isLoading: !0
                });
            case "STORY_PAGE_REEL_LOADED_V2": {
                var qe = a.currentReelId,
                    Ue = a.posts,
                    Ve = a.reels,
                    He = Object.keys(Ve),
                    Ge = He.map(function(e) {
                        return Ve[e]
                    });
                return babelHelpers.extends({}, e, {
                    currentReelId: qe,
                    isLoading: !1,
                    reels: g(e.reels, Ge, _),
                    tappableObjectsByPostId: m(e.tappableObjectsByPostId, Ue),
                    trayLoadingId: null
                })
            }
            case "STORY_ARCHIVES_INDEX_LOADED": {
                var ze = a.index,
                    je = a.posts,
                    Ke = Object.keys(je),
                    Qe = Ke.map(function(e) {
                        return je[e]
                    });
                return babelHelpers.extends({}, e, {
                    archiveReelsInfo: b(e, !1),
                    archivesIndexLoaded: ze,
                    loadedStoryArchives: !1,
                    storyPickerLoadedReels: S(e, Qe)
                })
            }
            case "STORY_ARCHIVES_DONE_LOADING":
                return babelHelpers.extends({}, e, {
                    archiveReelsInfo: b(e, !1),
                    loadedStoryArchives: !0
                });
            case "STORY_ARCHIVES_LOADING":
                return babelHelpers.extends({}, e, {
                    archiveReelsInfo: b(e, !0)
                });
            case "STORY_ARCHIVES_LOADED": {
                var Xe = a.maxId,
                    Ye = a.moreAvailable,
                    Je = a.reels,
                    Ze = Object.keys(Je),
                    et = Ze.map(function(e) {
                        return Je[e]
                    });
                return babelHelpers.extends({}, e, {
                    archiveReelsInfo: v(e, et, Xe, Ye)
                })
            }
            case "STORY_VIEWERS_REQUESTED":
                return babelHelpers.extends({}, e, {
                    isLoadingStoryViewers: !0
                });
            case "STORY_VIEWERS_LOADED_V2":
                return babelHelpers.extends({}, e, {
                    isLoadingStoryViewers: !1,
                    viewersPageInfo: e.viewersPageInfo.withMutations(function(e) {
                        e.set(a.itemId, a.pageInfo)
                    })
                });
            case "STORY_VIEWERS_FAILED":
                return babelHelpers.extends({}, e, {
                    isLoadingStoryViewers: !1
                });
            case "STORY_SET_TRAY_ENTRYPOINT":
                return babelHelpers.extends({}, e, {
                    trayEntrypoint: a.trayEntrypoint
                });
            case "STORY_TRAY_CLEAR_SEEN_STORIES":
                return babelHelpers.extends({}, e, {
                    reels: g(e.reels, a.updatedTray)
                });
            case "DELETE_POST_SUCCEEDED": {
                var tt, nt = e.reels.get(a.ownerId);
                if (nt == null) return babelHelpers.extends({}, e);
                var rt = ((tt = nt.itemIds) == null ? void 0 : tt.length) === 1 && nt.itemIds[0] === a.postId,
                    ot = e.reels.withMutations(function(e) {
                        e.update(a.ownerId, function(e) {
                            var t;
                            return babelHelpers.extends({}, e, {
                                itemIds: (t = e.itemIds) == null ? void 0 : t.filter(function(e) {
                                    return e !== a.postId
                                })
                            })
                        })
                    });
                if (rt) {
                    var at = babelHelpers.extends({}, e.content);
                    for (var it of o("PolarisStoryState").PolarisStoryTrayVariants.members()) {
                        var lt;
                        at[it] = babelHelpers.extends({}, at[it], {
                            feedTray: (lt = at[it].feedTray) == null ? void 0 : lt.delete(a.ownerId)
                        })
                    }
                    return babelHelpers.extends({}, e, {
                        content: at,
                        currentMediaId: null,
                        currentReelId: null,
                        currentTrayOrder: [],
                        hasOwnReel: !1,
                        reels: ot.delete(a.ownerId)
                    })
                }
                var st = nt.itemIds;
                if (st != null && st[e.currentReelItemIndex] === a.postId) {
                    var ut = st.filter(function(e) {
                            return e !== a.postId
                        }),
                        ct = r("clamp")(e.currentReelItemIndex, 0, ut.length - 1),
                        dt = ut[ct];
                    return babelHelpers.extends({}, e, {
                        currentMediaId: dt,
                        currentReelItemIndex: ct,
                        reels: ot
                    })
                }
                return babelHelpers.extends({}, e, {
                    reels: ot
                })
            }
            case "FRX_WEB_REPORT_REPORTING_MODAL_CLOSED":
                return o("polarisAdsReducer").shouldHideAd(a) ? babelHelpers.extends({}, e, {
                    currentTrayOrder: e.currentTrayOrder.filter(function(e) {
                        return e !== a.reportedObjectID
                    }),
                    reels: e.reels.withMutations(function(e) {
                        e.delete(a.reportedObjectID)
                    })
                }) : e;
            case "SELECT_FEED_VARIANT":
                if (a.variant === "home" || a.variant === "following") {
                    var mt;
                    return babelHelpers.extends({}, e, {
                        currentFeed: (mt = o("PolarisStoryState").PolarisStoryTrayVariants.cast(String(a.variant))) != null ? mt : o("PolarisStoryState").PolarisStoryTrayVariants.HOME
                    })
                }
                return e;
            case "STORY_LOGGED_OUT_HIGHLIGHT_IMPRESSION":
                return babelHelpers.extends({}, e, {
                    viewedLoggedOutHighlights: e.viewedLoggedOutHighlights.add(a.postId)
                });
            default:
                return e
        }
    }

    function D(e, t, n) {
        var r = n != null ? n : e.currentFeed,
            o = babelHelpers.extends({}, e.content);
        return o[r] = babelHelpers.extends({}, o[r], t), o
    }
    l.INITIAL_STORY_VARIANT_CONTENT = u, l.INITIAL_STATE = d, l.storyReducer = T, l.updatedStoryContent = D
}), 98)