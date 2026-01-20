__d("polarisUserReducer", ["invariant", "InstagramSEOCrawlBot", "PolarisCreationMode", "PolarisSearchConstants", "PolarisUserModel", "immutable-4.0.0-rc.9", "justknobx", "merge", "nullthrows", "polarisGetSuggestedUserFromGraphSuggestedUser", "polarisGetUserFromCommentUser", "polarisGetUserFromUserDict", "polarisGetUsersFromGraphMedia"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["profilePictureUrl"];

    function u(e, t, n) {
        var r = e.users.update(String(t), function(e) {
            return e && e.counts ? babelHelpers.extends({}, e, {
                counts: babelHelpers.extends({}, e.counts, {
                    followedBy: e.counts.followedBy + n
                })
            }) : e
        });
        return babelHelpers.extends({}, e, {
            users: r
        })
    }

    function c(e, t, n) {
        if (!t) return babelHelpers.extends({}, e);
        var r = e.users.update(String(t), function(e) {
            return e && e.counts ? babelHelpers.extends({}, e, {
                counts: babelHelpers.extends({}, e.counts, {
                    follows: e.counts.follows + n
                })
            }) : e
        });
        return babelHelpers.extends({}, e, {
            users: r
        })
    }

    function d(e, t, n) {
        var r = e.users.update(String(t), function(e) {
            if (e && e.counts && e.counts.media != null) {
                var t = e.counts.media + n;
                return babelHelpers.extends({}, e, {
                    counts: babelHelpers.extends({}, e.counts, {
                        media: t >= 0 ? t : 0
                    })
                })
            }
            return e
        });
        return babelHelpers.extends({}, e, {
            users: r
        })
    }

    function m(t, n) {
        if (!t) return n;
        if (!r("justknobx")._("2719") || r("InstagramSEOCrawlBot").is_allowlisted_crawl_bot !== !0 || r("InstagramSEOCrawlBot").should_fix_media_profile_picture_ssr_error !== !0) return r("merge").recursive(!0, t, n);
        var o = n != null ? n : {},
            a = o.profilePictureUrl,
            i = babelHelpers.objectWithoutPropertiesLoose(o, e);
        return r("merge").recursive(!0, t, t.profilePictureUrl == null ? n : i)
    }

    function p(e) {
        var t;
        return {
            counts: {},
            fullName: (t = e.fullName) != null ? t : "",
            id: String(e.pk),
            isVerified: e.isVerified,
            profilePictureUrl: e.profilePictureUrl,
            username: e.username
        }
    }

    function _(e) {
        return e.reduce(function(e, t) {
            return t.type === o("PolarisSearchConstants").USER_RESULT ? e.concat(p(t)) : e
        }, [])
    }

    function f(e, t) {
        return e.usernameToId.withMutations(function(e) {
            for (var n of t) e.set(n.username, String(n.id))
        })
    }

    function g(e, t) {
        var n = e.users,
            r = n.withMutations(function(e) {
                for (var n of t) {
                    var r = e.get(String(n.id));
                    e.set(String(n.id), m(r, n))
                }
            });
        return {
            usernameToId: f(e, t),
            users: r
        }
    }
    var h = {
        profilePicBlob: null,
        profilePicUploadIsInFlight: !1,
        setProfilePicState: null,
        showProfilePicFirstPostUpsell: !1,
        usernameToId: new(o("immutable-4.0.0-rc.9")).Map,
        users: new(o("immutable-4.0.0-rc.9")).Map,
        viewerId: null
    };

    function y(e, t) {
        switch (e === void 0 && (e = h), t.type) {
            case "CHILD_COMMENT_REQUEST_UPDATED": {
                var n = t.comments.map(function(e) {
                    return r("PolarisUserModel").fromGraphResponse(r("nullthrows")(e.owner)).toReduxStore()
                });
                return babelHelpers.extends({}, e, g(e, n))
            }
            case "CHILD_COMMENT_REQUEST_UPDATED_V2": {
                var a = [];
                for (var i in t.users) a.push(t.users[i]);
                return babelHelpers.extends({}, e, g(e, a))
            }
            case "PARENT_COMMENT_REQUEST_UPDATED_V2": {
                var l = [];
                for (var m in t.users) l.push(t.users[m]);
                return babelHelpers.extends({}, e, g(e, l))
            }
            case "INITIAL_PARENT_COMMENT_REQUEST_LOADED": {
                var f = [];
                for (var y in t.users) f.push(t.users[y]);
                return babelHelpers.extends({}, e, g(e, f))
            }
            case "BLOCK_USER_SUCCEEDED":
                return t.wasFollowedByViewer ? u(e, t.subjectUserId, -1) : e;
            case "FOLLOW_SUCCEEDED":
                return t.followResult === "following" ? c(u(e, t.subjectUserId, 1), t.viewerId, 1) : e;
            case "UNFOLLOW_SUCCEEDED":
                return t.wasFollowing ? c(u(e, t.subjectUserId, -1), t.viewerId, -1) : e;
            case "DYNAMIC_EXPLORE_GRID_LOADED":
            case "DYNAMIC_EXPLORE_GRID_RELAY_SYNC":
            case "KEYWORD_EXPLORE_GRID_LOADED": {
                var C = [];
                return t.media.forEach(function(e) {
                    e.user && C.push(r("polarisGetUserFromUserDict")(e.user)), e.preview_comments && e.preview_comments.forEach(function(e) {
                        e.user != null && C.push(r("polarisGetUserFromCommentUser")(e.user))
                    })
                }), babelHelpers.extends({}, e, g(e, C))
            }
            case "ACTIVITY_FEED_LOADED": {
                var b = [];
                for (var v of Object.keys(t.payload.new_stories)) t.payload.new_stories[v].user && b.push(t.payload.new_stories[v].user);
                for (var S of Object.keys(t.payload.old_stories)) t.payload.old_stories[S].user && b.push(t.payload.old_stories[S].user);
                for (var R of Object.keys(t.payload.suggested_users)) b.push(t.payload.suggested_users[R]);
                return babelHelpers.extends({}, e, g(e, b))
            }
            case "FOLLOW_REQUESTS_LOADED": {
                var L = [];
                for (var E of Object.keys(t.payload.follow_requests)) L.push(t.payload.follow_requests[E]);
                return babelHelpers.extends({}, e, g(e, L))
            }
            case "LIVE_USERS_LOADED": {
                var k = t.users;
                return babelHelpers.extends({}, e, g(e, k))
            }
            case "SUL_LOADED_V2":
                return babelHelpers.extends({}, e, g(e, t.suggestedUsersList));
            case "POST_PAGE_EXTRAS_LOADED":
                return t.updatedUser == null ? e : babelHelpers.extends({}, e, g(e, [t.updatedUser].map(function(e) {
                    return r("PolarisUserModel").fromGraphResponse(e).toReduxStore()
                })));
            case "PROFILE_PAGE_EXTRAS_LOADED": {
                if (!Object.values(t.configuration).some(function(e) {
                        return e
                    })) return e;
                var I = [];
                return t.configuration.chaining && (I = [].concat(r("nullthrows")(t.chainingUsers))), t.updatedUser && (I = [].concat(I, [t.updatedUser])), babelHelpers.extends({}, e, g(e, I))
            }
            case "POST_PAGE_LOADED": {
                var T, D = (((T = t.postData) == null || (T = T.edge_related_profiles) == null ? void 0 : T.edges) || []).map(function(e) {
                        return e.node
                    }),
                    x = r("polarisGetUsersFromGraphMedia")(t.postData);
                return babelHelpers.extends({}, e, g(e, D.map(function(e) {
                    return r("PolarisUserModel").fromGraphResponse(e).toReduxStore()
                }).concat(x)))
            }
            case "POST_LOADED_V2":
                return babelHelpers.extends({}, e, g(e, t.users));
            case "FEED_PAGE_LOADED_V2": {
                var $, P = ((($ = t.suggestedUserData) == null ? void 0 : $.suggestedUsersList) || []).map(r("polarisGetSuggestedUserFromGraphSuggestedUser")),
                    N = Object.keys(t.users || {}).map(function(e) {
                        return r("nullthrows")(t.users)[e]
                    });
                return babelHelpers.extends({}, e, g(e, [].concat(N, P)))
            }
            case "ADS_FEED_HISTORY_LOADED":
            case "FEED_NEXT_PAGE_LOADED_V2": {
                var M = Object.keys(t.users || {}).map(function(e) {
                    return r("nullthrows")(t.users)[e]
                });
                return babelHelpers.extends({}, e, g(e, M))
            }
            case "STORY_PAGE_LOADED": {
                var w = [].concat(t.users.map(function(e) {
                    return r("PolarisUserModel").fromGraphResponse(e).toReduxStore()
                }));
                return babelHelpers.extends({}, e, g(e, w))
            }
            case "PROFILE_PAGE_LOADED": {
                var A, F = [t.user].concat((((A = t.user.edge_related_profiles) == null ? void 0 : A.edges) || []).map(function(e) {
                    return e.node
                }));
                return babelHelpers.extends({}, e, g(e, F.map(function(e) {
                    return r("PolarisUserModel").fromGraphResponse(e).toReduxStore()
                })))
            }
            case "PROFILE_POSTS_UPDATED":
            case "PROFILE_POSTS_UPDATED_V2":
            case "TAGGED_POSTS_UPDATED":
            case "LOCATION_PAGE_LOADED_V2":
            case "LOCATION_POSTS_RELAY_SYNC":
            case "SAVED_COLLECTION_MEDIA_UPDATED":
            case "TRENDING_USERS_LOADED":
            case "DISCOVER_TOP_ACCOUNTS_LOADED":
                return babelHelpers.extends({}, e, g(e, t.users));
            case "VIEWER_DATA_LOADED": {
                var O = t.viewerData ? [r("PolarisUserModel").fromGraphResponse(t.viewerData).toReduxStore()] : [];
                return babelHelpers.extends({}, e, {
                    viewerId: t.viewerData ? t.viewerData.id : e.viewerId
                }, g(e, O))
            }
            case "SAVE_PROFILE_CONFIRMED":
                return e.viewerId != null || s(0, 51390), babelHelpers.extends({}, e, g(e, [babelHelpers.extends({}, t.profileData, {
                    id: e.viewerId
                })]));
            case "SET_PROFILE_PIC_REQUESTED":
                return babelHelpers.extends({}, e, {
                    profilePicUploadIsInFlight: !0
                });
            case "CHANGE_PROFILE_PIC_CONFIRM_DIALOG_SHOWN":
                return babelHelpers.extends({}, e, {
                    setProfilePicState: {
                        blob: t.setProfilePicBlob,
                        showConfirmDialog: t.showChangeProfilePicConfirmDialog,
                        source: t.setProfilePicSource,
                        type: t.setProfilePicType
                    }
                });
            case "CHANGE_PROFILE_PIC_CONFIRM_DIALOG_DISMISSED":
                return babelHelpers.extends({}, e, {
                    setProfilePicState: null
                });
            case "SET_PROFILE_PIC_SUCCEEDED": {
                var B = t.partialViewerData ? [r("PolarisUserModel").fromGraphResponse(babelHelpers.extends({}, t.partialViewerData, {
                    id: e.viewerId
                })).toReduxStore()] : [];
                return babelHelpers.extends({}, e, g(e, B), {
                    profilePicBlob: t.profilePicBlob,
                    profilePicUploadIsInFlight: !1,
                    showProfilePicFirstPostUpsell: !!t.showProfilePicFirstPostUpsell || !1
                })
            }
            case "SET_PROFILE_PIC_FAILED": {
                var W = t.partialViewerData ? [r("PolarisUserModel").fromGraphResponse(babelHelpers.extends({}, t.partialViewerData, {
                    id: e.viewerId
                })).toReduxStore()] : [];
                return babelHelpers.extends({}, e, g(e, W), {
                    profilePicUploadIsInFlight: !1
                })
            }
            case "SUGGESTED_SEARCHES_LOADED": {
                var q = [];
                for (var U of t.suggested) U.type === o("PolarisSearchConstants").USER_RESULT && q.push(p(U));
                return babelHelpers.extends({}, e, g(e, q))
            }
            case "RECENT_SEARCH_RESULTS_LOADED":
                return babelHelpers.extends({}, e, g(e, _(t.recent)));
            case "SEARCH_RESULTS_LOADED": {
                var V = [];
                for (var H of t.results) H.type === o("PolarisSearchConstants").USER_RESULT && V.push(p(H));
                return babelHelpers.extends({}, e, g(e, V))
            }
            case "CREATION_SESSION_STARTED":
                return t.creationMode === o("PolarisCreationMode").CreationMode.PROFILE_PIC_POST_UPSELL ? babelHelpers.extends({}, e, {
                    profilePicBlob: null,
                    showProfilePicFirstPostUpsell: !1
                }) : e;
            case "PROFILE_PIC_POST_UPSELL_DISMISSED":
                return babelHelpers.extends({}, e, {
                    profilePicBlob: null,
                    showProfilePicFirstPostUpsell: !1
                });
            case "STORY_NEW_HIGHLIGHT_ADDED":
            case "STORY_PAGE_REEL_LOADED_V2":
            case "STORY_REELS_MEDIA_LOADED_V2":
                return babelHelpers.extends({}, e, g(e, Object.keys(t.users).map(function(e) {
                    return t.users[e]
                })));
            case "STORY_VIEWERS_LOADED_V2":
                return babelHelpers.extends({}, e, g(e, t.users));
            case "STORY_SLIDER_VOTERS_LOADED":
                return babelHelpers.extends({}, e, g(e, t.users));
            case "STORY_AD_ACTIVITY_LOADED":
            case "STORY_TRAY_LOADED":
            case "STORY_TRAY_RELAY_SYNC":
                return babelHelpers.extends({}, e, g(e, Object.keys(t.users).map(function(e) {
                    return t.users[e]
                })));
            case "FAVORITES_LIST_USERS_SUCCESS":
            case "FOLLOW_LIST_FOLLOWERS_SUCCESS":
            case "FOLLOW_LIST_MUTUAL_FOLLOWERS_SUCCESS":
            case "FOLLOW_LIST_FOLLOWING_SUCCESS": {
                var G, z, j, K = ((G = t.response.users) != null ? G : []).concat((z = (j = t.response.groups) == null || (j = j.find(function(e) {
                    return e.group === "self_deactivated_followers"
                })) == null ? void 0 : j.facepile) != null ? z : []).map(function(e) {
                    return r("PolarisUserModel").fromNativeResponse(e).toReduxStore()
                });
                return babelHelpers.extends({}, e, g(e, K))
            }
            case "LIKED_BY_LIST_NATIVE_REQUEST_UPDATED":
                return babelHelpers.extends({}, e, g(e, t.users));
            case "AYML_FOLLOW_CHAINING_LIST_LOADED":
            case "COMMENT_LIKE_LISTS_REQUEST_UPDATED": {
                var Q = t.users.map(function(e) {
                    return r("PolarisUserModel").fromGraphResponse(e).toReduxStore()
                });
                return babelHelpers.extends({}, e, g(e, Q))
            }
            case "USER_INFO_LOADED": {
                var X = t.user;
                return babelHelpers.extends({}, e, g(e, [X]))
            }
            case "SHOW_NEW_UPLOADED_POST":
                return babelHelpers.extends({}, e, g(e, [t.user]));
            case "PROFILE_SHARE_URL_LOADED": {
                var Y = e.users.update(String(e.usernameToId.get(t.username)), function(e) {
                    if (e) {
                        var n, r = (n = e.shareUrls) != null ? n : {};
                        return r[t.sharePlatform] = t.shareUrl, babelHelpers.extends({}, e, {
                            shareUrls: r
                        })
                    }
                    return e
                });
                return babelHelpers.extends({}, e, {
                    users: Y
                })
            }
            case "DELETE_POST_SUCCEEDED": {
                var J = t.ownerId;
                return d(e, J, -1)
            }
            case "RELATED_PROFILES_UPDATED_GQL": {
                var Z = (t.profiles || []).map(function(e) {
                    return e.node
                });
                return babelHelpers.extends({}, e, g(e, Z.map(function(e) {
                    return r("PolarisUserModel").fromGraphResponse(e).toReduxStore()
                })))
            }
            case "VIEWER_HIDE_LIKE_AND_VIEW_COUNTS_UPDATED": {
                var ee = e,
                    te = ee.viewerId;
                if (te == null) return e;
                var ne = e.users.update(te, function(e) {
                    return e && babelHelpers.extends({}, e, {
                        hideLikeAndViewCounts: t.hideLikeAndViewCounts
                    })
                });
                return babelHelpers.extends({}, e, {
                    users: ne
                })
            }
            default:
                return e
        }
    }
    l.INITIAL_STATE = h, l.userReducer = y
}), 98)