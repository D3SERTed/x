__d("polarisRelationshipReducer", ["FBLogger", "PolarisRelationshipState", "PolarisRelationshipTypes", "filterObject", "nullthrows", "polarisGetRelationshipFromUserDict", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = Object.keys(o("PolarisRelationshipState").EMPTY_RELATIONSHIP);

    function s(t) {
        for (var n = babelHelpers.extends({}, t), r = arguments.length, o = new Array(r > 1 ? r - 1 : 0), a = 1; a < r; a++) o[a - 1] = arguments[a];
        for (var i of o)
            for (var l of e) i[l] && (n[l] ? n[l] = {
                stable: n[l].stable && i[l].stable,
                state: i[l].state || n[l].state
            } : n[l] = {
                stable: i[l].stable,
                state: i[l].state
            });
        return n
    }

    function u(e, t) {
        return e === !0 && t !== !0 ? o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING) : t === !0 && e !== !0 ? o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_PRIVATE_REQUESTED) : e === !0 && t === !0 ? o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING) : e === !1 && t === !1 ? o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING) : o("PolarisRelationshipState").stable(null)
    }

    function c(e) {
        return {
            blockedByViewer: o("PolarisRelationshipState").stable(e.blocking == null ? null : e.blocking ? o("PolarisRelationshipTypes").BLOCK_STATUS_BLOCKED : o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
            closeFriendOfViewer: o("PolarisRelationshipState").stable(e.is_bestie == null ? null : e.is_bestie ? o("PolarisRelationshipTypes").CLOSE_FRIEND_STATUS_BESTIE : o("PolarisRelationshipTypes").CLOSE_FRIEND_STATUS_NOT_BESTIE),
            favoritedByViewer: o("PolarisRelationshipState").stable(e.is_feed_favorite == null ? null : e.is_feed_favorite ? o("PolarisRelationshipTypes").FAVORITE_STATUS_FAVORITED : o("PolarisRelationshipTypes").FAVORITE_STATUS_NOT_FAVORITED),
            followedByViewer: u(e.following, e.outgoing_request),
            followsViewer: u(e.followed_by, e.incoming_request),
            guardianOfViewer: o("PolarisRelationshipState").stable(e.is_guardian_of_viewer == null ? null : e.is_guardian_of_viewer ? o("PolarisRelationshipTypes").SUPERVISION_STATUS_SUPERVISED : o("PolarisRelationshipTypes").SUPERVISION_STATUS_NOT_SUPERVISED),
            hasBlockedViewer: o("PolarisRelationshipState").stable(null),
            mutedPostsByViewer: o("PolarisRelationshipState").stable(e.muting == null ? null : e.muting ? o("PolarisRelationshipTypes").MUTE_POSTS_STATUS_MUTED : o("PolarisRelationshipTypes").MUTE_POSTS_STATUS_NOT_MUTED),
            mutedStoryByViewer: o("PolarisRelationshipState").stable(e.is_muting_reel == null ? null : e.is_muting_reel ? o("PolarisRelationshipTypes").MUTE_STORY_STATUS_MUTED : o("PolarisRelationshipTypes").MUTE_STORY_STATUS_NOT_MUTED),
            restrictedByViewer: o("PolarisRelationshipState").stable(e.is_restricted == null ? null : e.is_restricted ? o("PolarisRelationshipTypes").RESTRICT_STATUS_RESTRICTED : o("PolarisRelationshipTypes").RESTRICT_STATUS_UNRESTRICTED),
            supervisedByViewer: o("PolarisRelationshipState").stable(e.is_guardian_of_viewer == null ? null : e.is_supervised_by_viewer === !0 ? o("PolarisRelationshipTypes").SUPERVISION_STATUS_SUPERVISED : o("PolarisRelationshipTypes").SUPERVISION_STATUS_NOT_SUPERVISED)
        }
    }

    function d(e) {
        var t, n, r, a, i, l, s, c, d, m, p;
        return {
            blockedByViewer: o("PolarisRelationshipState").stable(((t = e.friendship_status) == null ? void 0 : t.blocking) === null ? null : ((n = e.friendship_status) == null ? void 0 : n.blocking) === !0 ? o("PolarisRelationshipTypes").BLOCK_STATUS_BLOCKED : o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
            closeFriendOfViewer: o("PolarisRelationshipState").stable(((r = e.friendship_status) == null ? void 0 : r.is_bestie) == null ? null : e.friendship_status.is_bestie ? o("PolarisRelationshipTypes").CLOSE_FRIEND_STATUS_BESTIE : o("PolarisRelationshipTypes").CLOSE_FRIEND_STATUS_NOT_BESTIE),
            favoritedByViewer: o("PolarisRelationshipState").stable(e.is_favorite === null ? null : e.is_favorite === !0 ? o("PolarisRelationshipTypes").FAVORITE_STATUS_FAVORITED : o("PolarisRelationshipTypes").FAVORITE_STATUS_NOT_FAVORITED),
            followedByViewer: o("PolarisRelationshipState").stable(null),
            followsViewer: u((a = e.friendship_status) == null ? void 0 : a.following, (i = e.friendship_status) == null ? void 0 : i.incoming_request),
            guardianOfViewer: o("PolarisRelationshipState").stable(((l = e.supervision_info) == null ? void 0 : l.is_guardian_of_viewer) == null ? null : (s = e.supervision_info) != null && s.is_guardian_of_viewer ? o("PolarisRelationshipTypes").SUPERVISION_STATUS_SUPERVISED : o("PolarisRelationshipTypes").SUPERVISION_STATUS_NOT_SUPERVISED),
            hasBlockedViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
            restrictedByViewer: o("PolarisRelationshipState").stable(((c = e.friendship_status) == null ? void 0 : c.is_restricted) == null ? null : (d = e.friendship_status) != null && d.is_restricted ? o("PolarisRelationshipTypes").RESTRICT_STATUS_RESTRICTED : o("PolarisRelationshipTypes").RESTRICT_STATUS_UNRESTRICTED),
            supervisedByViewer: o("PolarisRelationshipState").stable(((m = e.supervision_info) == null ? void 0 : m.is_supervised_by_viewer) == null ? null : (p = e.supervision_info) != null && p.is_supervised_by_viewer ? o("PolarisRelationshipTypes").SUPERVISION_STATUS_SUPERVISED : o("PolarisRelationshipTypes").SUPERVISION_STATUS_NOT_SUPERVISED)
        }
    }

    function m(e) {
        return {
            blockedByViewer: o("PolarisRelationshipState").stable(e.blocked_by_viewer == null ? null : e.blocked_by_viewer ? o("PolarisRelationshipTypes").BLOCK_STATUS_BLOCKED : o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
            followedByViewer: u(e.followed_by_viewer, e.requested_by_viewer),
            followsViewer: u(e.follows_viewer, e.has_requested_viewer),
            guardianOfViewer: o("PolarisRelationshipState").stable(e.is_guardian_of_viewer == null ? null : e.is_guardian_of_viewer ? o("PolarisRelationshipTypes").SUPERVISION_STATUS_SUPERVISED : o("PolarisRelationshipTypes").SUPERVISION_STATUS_NOT_SUPERVISED),
            hasBlockedViewer: o("PolarisRelationshipState").stable(e.has_blocked_viewer == null ? null : e.has_blocked_viewer ? o("PolarisRelationshipTypes").BLOCK_STATUS_BLOCKED : o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
            restrictedByViewer: o("PolarisRelationshipState").stable(e.restricted_by_viewer == null ? null : e.restricted_by_viewer ? o("PolarisRelationshipTypes").RESTRICT_STATUS_RESTRICTED : o("PolarisRelationshipTypes").RESTRICT_STATUS_UNRESTRICTED),
            supervisedByViewer: o("PolarisRelationshipState").stable(e.is_supervised_by_viewer == null ? null : e.is_supervised_by_viewer ? o("PolarisRelationshipTypes").SUPERVISION_STATUS_SUPERVISED : o("PolarisRelationshipTypes").SUPERVISION_STATUS_NOT_SUPERVISED)
        }
    }

    function p(e) {
        return {
            blockedByViewer: o("PolarisRelationshipState").stable(e.blockedByViewer == null ? null : e.blockedByViewer ? o("PolarisRelationshipTypes").BLOCK_STATUS_BLOCKED : o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
            favoritedByViewer: o("PolarisRelationshipState").stable(e.favoritedByViewer == null ? null : e.favoritedByViewer ? o("PolarisRelationshipTypes").FAVORITE_STATUS_FAVORITED : o("PolarisRelationshipTypes").FAVORITE_STATUS_NOT_FAVORITED),
            followedByViewer: u(e.followedByViewer, e.requestedByViewer),
            followsViewer: u(e.followsViewer, e.hasRequestedViewer),
            guardianOfViewer: o("PolarisRelationshipState").stable(e.guardianOfViewer == null ? null : e.guardianOfViewer ? o("PolarisRelationshipTypes").SUPERVISION_STATUS_SUPERVISED : o("PolarisRelationshipTypes").SUPERVISION_STATUS_NOT_SUPERVISED),
            hasBlockedViewer: o("PolarisRelationshipState").stable(e.hasBlockedViewer == null ? null : e.hasBlockedViewer ? o("PolarisRelationshipTypes").BLOCK_STATUS_BLOCKED : o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
            mutedPostsByViewer: o("PolarisRelationshipState").stable(e.mutedPostsByViewer == null ? null : e.mutedPostsByViewer ? o("PolarisRelationshipTypes").MUTE_POSTS_STATUS_MUTED : o("PolarisRelationshipTypes").MUTE_POSTS_STATUS_NOT_MUTED),
            mutedStoryByViewer: o("PolarisRelationshipState").stable(e.mutedStoryByViewer == null ? null : e.mutedStoryByViewer ? o("PolarisRelationshipTypes").MUTE_STORY_STATUS_MUTED : o("PolarisRelationshipTypes").MUTE_STORY_STATUS_NOT_MUTED),
            restrictedByViewer: o("PolarisRelationshipState").stable(e.restrictedByViewer == null ? null : e.restrictedByViewer ? o("PolarisRelationshipTypes").RESTRICT_STATUS_RESTRICTED : o("PolarisRelationshipTypes").RESTRICT_STATUS_UNRESTRICTED),
            supervisedByViewer: o("PolarisRelationshipState").stable(e.supervisedByViewer == null ? null : e.supervisedByViewer ? o("PolarisRelationshipTypes").SUPERVISION_STATUS_SUPERVISED : o("PolarisRelationshipTypes").SUPERVISION_STATUS_NOT_SUPERVISED)
        }
    }

    function _(e, t) {
        switch (e.__typename) {
            case "GraphImage":
            case "GraphSidecar":
            case "GraphVideo": {
                var n;
                r("vulture")("Z_Ck1t1cjS-yJy92MFYWulPPFDc=");
                var a = r("nullthrows")(e.owner),
                    i = r("nullthrows")(a.id);
                return [
                    [i, s((n = t[i]) != null ? n : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, m(a), {
                        blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
                        hasBlockedViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED)
                    })]
                ]
            }
            case "GraphSuggestedUserFeedUnit":
                return r("vulture")("ZKs-1XHTcix6LqJ3q3YaKqjXkD4="), e.aysf.map(function(e) {
                    var n, a = r("nullthrows")(e.user.id);
                    return [a, s((n = t[a]) != null ? n : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, m(e.user), {
                        blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
                        followedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING),
                        hasBlockedViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED)
                    })]
                });
            default:
                return r("vulture")("r6JIm4M6pCwwBPrcoZEHN__cXxo="), []
        }
    }

    function f(e, t, n, a) {
        switch (e.type) {
            case "GraphImage":
            case "GraphSidecar":
            case "GraphVideo": {
                var i, l;
                if (t == null || n == null) return [];
                var u = e.postId,
                    c = r("nullthrows")(t[u]),
                    d = r("nullthrows")(c.ownerId),
                    m = r("nullthrows")(n[d]),
                    _ = [
                        [d, s((i = a[d]) != null ? i : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, p(m), {
                            blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
                            hasBlockedViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED)
                        })]
                    ],
                    f = c.group != null ? n[(l = c.group) == null ? void 0 : l.id] : null;
                if (f != null) {
                    var g;
                    _.push([f.id, s((g = a[f.id]) != null ? g : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, p(f), {
                        blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
                        hasBlockedViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED)
                    })])
                }
                return _
            }
            case "GraphSuggestedUserFeedUnit": {
                if (n == null) return [];
                var h = [];
                for (var y of e.userIds) {
                    var C, b = n[y];
                    h.push([y, s((C = a[y]) != null ? C : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, p(b), {
                        blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
                        followedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING),
                        hasBlockedViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED)
                    })])
                }
                return h
            }
        }
        return []
    }

    function g(e, t, n) {
        var r, a;
        return babelHelpers.extends({}, e, (a = {}, a[t] = n((r = e[t]) != null ? r : o("PolarisRelationshipState").EMPTY_RELATIONSHIP), a))
    }

    function h(e, t) {
        return t.reduce(function(t, n) {
            var r, a = n[0],
                i = n[1];
            return t[a] = typeof i == "function" ? i((r = e[a]) != null ? r : o("PolarisRelationshipState").EMPTY_RELATIONSHIP) : i, t
        }, babelHelpers.extends({}, e))
    }
    var y = {};

    function C(e, t) {
        e === void 0 && (e = y);
        var n = t;
        switch (n.type) {
            case "POST_PAGE_LOADED": {
                var a = r("nullthrows")(n.postData.owner);
                return g(e, r("nullthrows")(a.id), function(e) {
                    return s(e, m(a))
                })
            }
            case "POST_LOADED_V2": {
                var i, l, u, C, b = n.posts[0],
                    v = r("nullthrows")((i = b.owner) == null ? void 0 : i.id),
                    S = r("nullthrows")(n.users.find(function(e) {
                        return e.id === v
                    })),
                    R = babelHelpers.extends({}, e, (u = {}, u[v] = s((l = e[v]) != null ? l : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, p(S)), u)),
                    L = (b == null || (C = b.group) == null ? void 0 : C.id) != null ? n.users.find(function(e) {
                        var t;
                        return e.id === ((t = b.group) == null ? void 0 : t.id)
                    }) : null;
                if (L != null) {
                    var E, k;
                    R = babelHelpers.extends({}, R, (k = {}, k[L.id] = s((E = e[L.id]) != null ? E : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, p(L)), k))
                }
                return R
            }
            case "BLOCK_USER":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        blockedByViewer: o("PolarisRelationshipState").unstable(e.blockedByViewer.state),
                        followedByViewer: o("PolarisRelationshipState").unstable(e.followedByViewer.state),
                        followsViewer: o("PolarisRelationshipState").unstable(e.followsViewer.state)
                    })
                });
            case "BLOCK_USER_FAILED":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        blockedByViewer: o("PolarisRelationshipState").stable(e.blockedByViewer.state),
                        followedByViewer: o("PolarisRelationshipState").stable(e.followedByViewer.state),
                        followsViewer: o("PolarisRelationshipState").stable(e.followsViewer.state)
                    })
                });
            case "BLOCK_USER_SUCCEEDED":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_BLOCKED),
                        followedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING),
                        followsViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING)
                    })
                });
            case "DIRECT_INBOX_LOADED": {
                var I = n.users;
                return h(e, Object.keys(I != null ? I : {}).map(function(t) {
                    var n;
                    return [t, s((n = e[t]) != null ? n : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, d(I[t]))]
                }))
            }
            case "ADD_FEED_FAVORITE":
                return g(e, n.subjectUserId, function(e) {
                    var t;
                    return babelHelpers.extends({}, e, {
                        favoritedByViewer: o("PolarisRelationshipState").unstable((t = e.favoritedByViewer) == null ? void 0 : t.state)
                    })
                });
            case "ADD_FEED_FAVORITE_SUCCEEDED":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        favoritedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FAVORITE_STATUS_FAVORITED)
                    })
                });
            case "ADD_FEED_FAVORITE_FAILED":
                return r("vulture")("-AtJ0PdaZ7IYliYZtzig0ffnGz0="), g(e, n.subjectUserId, function(e) {
                    var t;
                    return babelHelpers.extends({}, e, {
                        favoritedByViewer: o("PolarisRelationshipState").stable((t = e.favoritedByViewer) == null ? void 0 : t.state)
                    })
                });
            case "REMOVE_FEED_FAVORITE":
                return g(e, n.subjectUserId, function(e) {
                    var t;
                    return babelHelpers.extends({}, e, {
                        favoritedByViewer: o("PolarisRelationshipState").unstable((t = e.favoritedByViewer) == null ? void 0 : t.state)
                    })
                });
            case "REMOVE_FEED_FAVORITE_SUCCEEDED":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        favoritedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FAVORITE_STATUS_NOT_FAVORITED)
                    })
                });
            case "REMOVE_FEED_FAVORITE_FAILED":
                return r("vulture")("msHvzxB9QPJm8tFwif_l4rfEsm4="), g(e, n.subjectUserId, function(e) {
                    var t;
                    return babelHelpers.extends({}, e, {
                        favoritedByViewer: o("PolarisRelationshipState").stable((t = e.favoritedByViewer) == null ? void 0 : t.state)
                    })
                });
            case "ADD_CLOSE_FRIEND_ATTEMPTED":
            case "ADD_CLOSE_FRIEND_FAILED":
            case "REMOVE_CLOSE_FRIEND_ATTEMPTED":
            case "REMOVE_CLOSE_FRIEND_FAILED":
                return r("vulture")("7REjCraCcAfcB-9fYRNptdxKtTs="), g(e, n.userId, function(e) {
                    var t;
                    return babelHelpers.extends({}, e, {
                        closeFriendOfViewer: o("PolarisRelationshipState").stable((t = e.closeFriendOfViewer) == null ? void 0 : t.state)
                    })
                });
            case "ADD_CLOSE_FRIEND_SUCCEEDED":
                return r("vulture")("Th4Ds6kHSEFZxnpSJgEx2zHUsdQ="), g(e, n.userId, function(e) {
                    return babelHelpers.extends({}, e, {
                        closeFriendOfViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").CLOSE_FRIEND_STATUS_BESTIE)
                    })
                });
            case "REMOVE_CLOSE_FRIEND_SUCCEEDED":
                return r("vulture")("rcWOaOMY0hgBCNrQ4UO2gCGlfEg="), g(e, n.userId, function(e) {
                    return babelHelpers.extends({}, e, {
                        closeFriendOfViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").CLOSE_FRIEND_STATUS_NOT_BESTIE)
                    })
                });
            case "FOLLOW_USER":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        blockedByViewer: o("PolarisRelationshipState").unstable(e.blockedByViewer.state),
                        followedByViewer: o("PolarisRelationshipState").unstable(e.followedByViewer.state)
                    })
                });
            case "FOLLOW_SUCCEEDED": {
                var T;
                switch (n.followResult) {
                    case "requested":
                        T = o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_PRIVATE_REQUESTED);
                        break;
                    case "following":
                        T = o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING);
                        break;
                    default:
                        r("vulture")("Poi3b0-E-AKZZkJ7cpMZROONzB0="), r("FBLogger")("ig_web").mustfix("Got invalid followResult from server: " + n.followResult), n.isPrivate === !0 ? T = o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_PRIVATE_REQUESTED) : T = o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING);
                        break
                }
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
                        followedByViewer: T
                    })
                })
            }
            case "FOLLOW_FAILED":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        blockedByViewer: o("PolarisRelationshipState").stable(e.blockedByViewer.state),
                        followedByViewer: o("PolarisRelationshipState").stable(e.followedByViewer.state)
                    })
                });
            case "REMOVE_FOLLOWER":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        followsViewer: o("PolarisRelationshipState").unstable(e.followsViewer.state)
                    })
                });
            case "REMOVE_FOLLOWER_FAILED":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        followsViewer: o("PolarisRelationshipState").stable(e.followsViewer.state)
                    })
                });
            case "REMOVE_FOLLOWER_SUCCEEDED":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        followsViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING)
                    })
                });
            case "UNBLOCK_USER":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        blockedByViewer: o("PolarisRelationshipState").unstable(e.blockedByViewer.state)
                    })
                });
            case "UNBLOCK_USER_SUCCEEDED":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED)
                    })
                });
            case "UNFOLLOW_USER":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        followedByViewer: o("PolarisRelationshipState").unstable(e.followedByViewer.state)
                    })
                });
            case "UNFOLLOW_SUCCEEDED":
                return g(e, n.subjectUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        followedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING)
                    })
                });
            case "MUTE_OR_UNMUTE_USER_ATTEMPTED":
                return r("vulture")("aLToQ_8601MI7YVmpF9X30XH3OQ="), g(e, n.targetUserId, function(e) {
                    var t, r;
                    return babelHelpers.extends({}, e, {
                        mutedPostsByViewer: n.mutePosts != null ? o("PolarisRelationshipState").unstable((t = e.mutedPostsByViewer) == null ? void 0 : t.state) : e.mutedPostsByViewer,
                        mutedStoryByViewer: n.muteStory != null ? o("PolarisRelationshipState").unstable((r = e.mutedStoryByViewer) == null ? void 0 : r.state) : e.mutedStoryByViewer
                    })
                });
            case "MUTE_OR_UNMUTE_USER_SUCCEEDED":
                return r("vulture")("zOcxXDKdtpP0gprCv4cuxwaadPo="), g(e, n.targetUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        mutedPostsByViewer: n.mutePosts != null ? o("PolarisRelationshipState").stable(n.mutePosts ? o("PolarisRelationshipTypes").MUTE_POSTS_STATUS_MUTED : o("PolarisRelationshipTypes").MUTE_POSTS_STATUS_NOT_MUTED) : e.mutedPostsByViewer,
                        mutedStoryByViewer: n.muteStory != null ? o("PolarisRelationshipState").stable(n.muteStory ? o("PolarisRelationshipTypes").MUTE_STORY_STATUS_MUTED : o("PolarisRelationshipTypes").MUTE_STORY_STATUS_NOT_MUTED) : e.mutedStoryByViewer
                    })
                });
            case "MUTE_OR_UNMUTE_USER_FAILED":
                return r("vulture")("zuy1eLn0hJ5-NvOne2nE43Qkb24="), g(e, n.targetUserId, function(e) {
                    var t, r;
                    return babelHelpers.extends({}, e, {
                        mutedPostsByViewer: n.mutePosts != null ? o("PolarisRelationshipState").stable((t = e.mutedPostsByViewer) == null ? void 0 : t.state) : e.mutedPostsByViewer,
                        mutedStoryByViewer: n.muteStory != null ? o("PolarisRelationshipState").stable((r = e.mutedStoryByViewer) == null ? void 0 : r.state) : e.mutedStoryByViewer
                    })
                });
            case "ADS_FEED_HISTORY_LOADED":
            case "FEED_NEXT_PAGE_LOADED_V2":
            case "FEED_PAGE_LOADED_V2": {
                var D = n.feedItems,
                    x = n.posts,
                    $ = n.users;
                if (D == null) return e;
                var P = D.map(function(t) {
                    return f(t, x, $, e)
                }).flat();
                return h(e, P)
            }
            case "DISCOVER_CHAINING_POSTS_LOADED": {
                r("vulture")("DgipbZ_B5ge2rpPH6y06UQ3h-xk=");
                var N = n.posts.map(function(t) {
                    return _(t, e)
                }).flat();
                return h(e, N)
            }
            case "KEYWORD_EXPLORE_GRID_LOADED": {
                var M = n.media.filter(function(e) {
                    return e.user != null
                }).map(function(t) {
                    var n, a = r("nullthrows")(t.user),
                        i = r("nullthrows")(a.pk).toString();
                    return [i, s((n = e[i]) != null ? n : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, r("polarisGetRelationshipFromUserDict")(a), {
                        blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
                        hasBlockedViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED)
                    })]
                });
                return h(e, M)
            }
            case "PROFILE_PAGE_RELATIONSHIP_SYNC":
                return g(e, n.userID, function(e) {
                    return s(e, n.relationship)
                });
            case "PROFILE_PAGE_LOADED":
                return g(e, r("nullthrows")(n.user.id), function(e) {
                    return s(e, m(n.user))
                });
            case "PROFILE_PAGE_USERS_LOADED": {
                var w = n.users;
                return w == null ? e : h(e, w.map(function(t) {
                    var n, r = t.id;
                    return [r, s((n = e[r]) != null ? n : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, p(t), {})]
                }))
            }
            case "PROFILE_PAGE_EXTRAS_LOADED": {
                var A = n.chainingUsers;
                return !n.configuration.chaining || A == null ? e : h(e, A.map(function(t) {
                    var n, r = t.id;
                    return [r, s((n = e[r]) != null ? n : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, p(t), {
                        blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
                        followedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING),
                        hasBlockedViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED)
                    })]
                }))
            }
            case "SUL_LOADED_V2": {
                var F = n.suggestedUsersList;
                return h(e, F.map(function(t) {
                    var n, r = t.id;
                    return [r, s((n = e[r]) != null ? n : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, p(t), {
                        blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
                        followedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_NOT_FOLLOWING),
                        hasBlockedViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED)
                    })]
                }))
            }
            case "FOLLOW_ALL_SUCCEEDED":
                return r("vulture")("OFNfa4K_ayqDqT3Xy0RsvKWJFCw="), h(e, Object.keys(n.users).map(function(e) {
                    var t = n.users[e],
                        a;
                    switch (!0) {
                        case t.outgoing_request:
                            r("vulture")("wBwohl2_5FR0da4tlmSajvfvIEY="), a = o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_PRIVATE_REQUESTED);
                            break;
                        case t.following:
                            r("vulture")("h2nPXQc02-TNherlrNGe6vcJtPQ="), a = o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING);
                            break;
                        default:
                            r("vulture")("27YDRJZzU7OfMSpXbHT7CQ-AkC0="), r("FBLogger")("ig_web").mustfix("Got invalid followResult from server: " + t.toString()), t.is_private ? a = o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_PRIVATE_REQUESTED) : a = o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").FOLLOW_STATUS_FOLLOWING);
                            break
                    }
                    return [e, function(e) {
                        return babelHelpers.extends({}, e, {
                            blockedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").BLOCK_STATUS_UNBLOCKED),
                            followedByViewer: a
                        })
                    }]
                }));
            case "STORY_NEW_HIGHLIGHT_ADDED":
            case "STORY_PAGE_REEL_LOADED_V2":
            case "STORY_VIEWERS_LOADED_V2":
            case "STORY_REELS_MEDIA_LOADED_V2":
            case "STORY_AD_ACTIVITY_LOADED":
            case "STORY_TRAY_LOADED":
            case "STORY_TRAY_RELAY_SYNC":
                return h(e, Object.keys(n.relationships).map(function(t) {
                    var r;
                    return [t, s((r = e[t]) != null ? r : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, n.relationships[t])]
                }));
            case "UPDATE_STORY_ADS_INJECTION_DATA": {
                var O = n.seenStoryAdUserIds;
                return O == null ? e : r("filterObject")(e, function(e, t) {
                    return !O.includes(t)
                })
            }
            case "LIVE_USERS_LOADED":
                return h(e, Object.keys(n.relationships).map(function(t) {
                    var r;
                    return [t, s((r = e[t]) != null ? r : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, n.relationships[t])]
                }));
            case "COMMENT_LIKE_LISTS_REQUEST_UPDATED":
                return h(e, n.users.map(function(t) {
                    var n, a = r("nullthrows")(t.id);
                    return [a, s((n = e[a]) != null ? n : o("PolarisRelationshipState").EMPTY_RELATIONSHIP, m(t))]
                }));
            case "RESTRICT_USER":
                return g(e, n.targetUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        restrictedByViewer: o("PolarisRelationshipState").unstable(e.restrictedByViewer.state)
                    })
                });
            case "RESTRICT_USER_SUCCEEDED":
                return g(e, n.targetUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        restrictedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").RESTRICT_STATUS_RESTRICTED)
                    })
                });
            case "RESTRICT_USER_FAILED":
                return g(e, n.targetUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        restrictedByViewer: o("PolarisRelationshipState").stable(e.restrictedByViewer.state)
                    })
                });
            case "UNRESTRICT_USER":
                return g(e, n.targetUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        restrictedByViewer: o("PolarisRelationshipState").unstable(e.restrictedByViewer.state)
                    })
                });
            case "UNRESTRICT_USER_SUCCEEDED":
                return g(e, n.targetUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        restrictedByViewer: o("PolarisRelationshipState").stable(o("PolarisRelationshipTypes").RESTRICT_STATUS_UNRESTRICTED)
                    })
                });
            case "UNRESTRICT_USER_FAILED":
                return g(e, n.targetUserId, function(e) {
                    return babelHelpers.extends({}, e, {
                        restrictedByViewer: o("PolarisRelationshipState").stable(e.restrictedByViewer.state)
                    })
                });
            case "RELATIONSHIP_INFO_LOADED":
                return g(e, r("nullthrows")(n.targetUserId), function(e) {
                    return s(e, c(n.relationshipInfo))
                });
            default:
                return e
        }
    }
    l.getFollowStatus = u, l.INITIAL_STATE = y, l.relationshipReducer = C
}), 98)