__d("polarisPostReducer", ["PolarisBoostedStatusEnum", "PolarisConfig", "PolarisPostModel", "PolarisPostReducerHelper", "PolarisProfileMediaEdgesType", "PolarisProfileRelayExp", "PolarisUrlHelpers", "immutable-4.0.0-rc.9", "nullthrows", "polarisGetMediaDictFromDynamicExploreGridItem", "polarisGetPostFromGraphMediaInterface", "polarisGetPostFromMediaDict", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e) {
        var t = [];
        if (e != null)
            for (var n of e) {
                var r = {
                    user: {
                        fullName: "",
                        id: n.userId,
                        isVerified: !1,
                        profilePictureUrl: "",
                        username: n.username
                    },
                    x: n.position[0],
                    y: n.position[1]
                };
                t.push(r)
            }
        return t
    }

    function u(e, t, n) {
        var o = r("nullthrows")(e.get(t)),
            a = o.likedByViewer;
        if (a === n) return e;
        var i = o.numLikes || 0,
            l = o.numPreviewLikes || 0;
        return a === !0 && n === !1 ? (i--, l !== -1 && l--) : a !== !0 && n === !0 && (i++, l !== -1 && l++), e.set(t, babelHelpers.extends({}, o, {
            likedByViewer: n,
            numLikes: i,
            numPreviewLikes: l
        }))
    }

    function c(e, t) {
        var n = t.isSidecar === !1 ? t == null ? void 0 : t.id : t.sidecarChildren != null ? t.sidecarChildren[0].id : "";
        return e != null ? e.get(n) : ""
    }

    function d(e, t, r, o) {
        var a, i, l = e.get(t);
        if (l == null) return e;
        var s = (a = l.floating_context_items) != null ? a : [],
            u = n("PolarisConfig").getViewerId();
        if (u == null) return e;
        var c = s.map(function(e) {
            return e.media_note
        }).filter(Boolean).find(function(e) {
            return e.user_id === u
        });
        if (c != null) return e;
        var d = o != null ? o : {
                id: r,
                user_id: u
            },
            m = {
                media_note: d
            };
        return e.set(t, babelHelpers.extends({}, l, {
            floating_context_items: [m].concat((i = l.floating_context_items) != null ? i : [])
        }))
    }

    function m(e, t, n) {
        var r, o = e.get(t);
        if (o == null) return e;
        var a = (r = o.floating_context_items) != null ? r : [],
            i = a.filter(function(e) {
                var t;
                return ((t = e.media_note) == null ? void 0 : t.id) !== n
            });
        return e.set(t, babelHelpers.extends({}, o, {
            floating_context_items: i
        }))
    }

    function p(e, t, n, r, o) {
        var a, i = e.get(t);
        if (i == null) return e;
        var l = (a = i.floating_context_items) != null ? a : [],
            s = l.map(function(e) {
                var t;
                if (((t = e.media_note) == null ? void 0 : t.id) === n) {
                    var a = o != null ? o : babelHelpers.extends({}, e.media_note, {
                        text: r
                    });
                    return babelHelpers.extends({}, e, {
                        media_note: a
                    })
                }
                return e
            });
        return e.set(t, babelHelpers.extends({}, i, {
            floating_context_items: s
        }))
    }

    function _(e, t, n) {
        var r = e.get(t),
            o = n;
        return r != null ? e.set(t, babelHelpers.extends({}, r, {
            likeAndViewCountsDisabled: o
        })) : e
    }

    function f(e, t, n) {
        var r = e.get(t),
            o = n;
        return r != null ? e.set(t, babelHelpers.extends({}, r, {
            commentsDisabled: o
        })) : e
    }

    function g(e, t, n) {
        var r = e.get(n);
        if (r != null) {
            if (r.isSidecar === !1) return e;
            var o = r.sidecarChildren,
                a, i, l;
            if (o != null) {
                for (var s = 0; s < o.length;)
                    if (t.includes(o[s].id)) s += 1;
                    else {
                        l = o[s].src, a = o[s].src, i = o[s].displayResources;
                        break
                    } var u = function(t) {
                    o != null && (o = o.filter(function(e) {
                        return e.id !== t
                    }))
                };
                for (var c of t) u(c)
            }
            return e.set(n, babelHelpers.extends({}, r, {
                sidecarChildren: o,
                src: l,
                thumbnailResources: i,
                thumbnailSrc: a
            }))
        }
        return e
    }

    function h(e, t, n, a) {
        var i, l, u, d = e.get(t),
            m = d != null ? d.captionIsEdited : !1,
            p = d != null ? d.caption : "",
            _ = (i = d == null ? void 0 : d.location) != null ? i : null,
            f = "",
            g = d != null ? d.sidecarChildren : [],
            h;
        if (p = n.caption, ((l = _) == null ? void 0 : l.id) !== ((u = n.location) == null ? void 0 : u.external_id)) {
            var y, C, b, v, S;
            _ = {
                id: r("nullthrows")((y = n.location) == null ? void 0 : y.external_id),
                lat: r("nullthrows")((C = n.location) == null ? void 0 : C.lat),
                lng: r("nullthrows")((b = n.location) == null ? void 0 : b.lng),
                name: r("nullthrows")((v = n.location) == null ? void 0 : v.name),
                slug: o("PolarisUrlHelpers").slugify(r("nullthrows")((S = n.location) == null ? void 0 : S.name))
            }
        }
        if (d != null) {
            var R, L = (R = n.altTextMap) != null ? R : n.altTextMap;
            f = c(L, d), n.altTextMap != null && g != null && g.length > 0 && n.altTextMap.forEach(function(e, t) {
                var n = g.find(function(e) {
                        return e.id === t
                    }),
                    r = g.indexOf(n);
                (n == null ? void 0 : n.accessibilityCaption) !== e && r !== -1 && (g[r].accessibilityCaption = e)
            });
            var E = n.userTags;
            return E != null && (d.isSidecar === !1 ? (h = s(E.values().next().value), h == null && (h = d.usertags)) : g != null && g.length > 0 && E.forEach(function(e, t) {
                var n = g.find(function(e) {
                        return e.id === t
                    }),
                    r = g.indexOf(n);
                if ((n == null ? void 0 : n.usertags) !== e && r !== -1) {
                    var o;
                    g[r].usertags = (o = s(e)) != null ? o : n == null ? void 0 : n.usertags
                }
            })), e.set(t, babelHelpers.extends({}, d, {
                accessibilityCaption: f,
                caption: p,
                captionIsEdited: a || m,
                location: _,
                sidecarChildren: g,
                usertags: h != null ? h : []
            }))
        }
        return e
    }

    function y(e, t, n) {
        var r = e.get(n);
        if (r == null) return e;
        var o = r.highlightReelIds,
            a = o == null ? void 0 : o.filter(function(e) {
                return e !== t
            });
        return r.highlightReelIds = a, e.set(n, babelHelpers.extends({}, r, {
            highlightReelIds: a
        }))
    }

    function C(e, t, n) {
        var o = r("nullthrows")(e.get(t)),
            a = o.savedByViewer;
        return a === n ? e : e.set(t, babelHelpers.extends({}, o, {
            savedByViewer: n,
            savedByViewerToCollection: o.savedByViewerToCollection === !0 && n === !0,
            savedCollectionIds: n === !0 ? o.savedCollectionIds : []
        }))
    }

    function b(e, t, n) {
        return e.withMutations(function(e) {
            n.forEach(function(n) {
                var o = r("nullthrows")(e.get(n)),
                    a = o.savedCollectionIds;
                e.set(n, babelHelpers.extends({}, o, {
                    savedByViewer: !0,
                    savedByViewerToCollection: !0,
                    savedCollectionIds: a == null ? [t] : a.includes(t) ? a : [].concat(a, [t])
                }))
            })
        })
    }

    function v(e, t, n) {
        var o = r("nullthrows")(e.get(n)),
            a = o.savedCollectionIds;
        if (a == null) return e;
        var i = a.filter(function(e) {
            return e !== t
        });
        return e.set(n, babelHelpers.extends({}, o, {
            savedByViewerToCollection: i.length > 0,
            savedCollectionIds: i
        }))
    }

    function S(e, t, n) {
        var o = r("nullthrows")(e.get(t));
        return e.set(t, babelHelpers.extends({}, o, {
            savedCollectionIds: n
        }))
    }

    function R(e, t, n) {
        return e.withMutations(function(e) {
            e.forEach(function(o) {
                var a = o.sidecarChildren,
                    i = o.upcomingEvent;
                i && i.eventId === t && (i.reminderEnabled = n, a && a.forEach(function(e) {
                    r("nullthrows")(e.upcomingEvent).reminderEnabled = n
                }), L(e, o))
            })
        })
    }

    function L(e, t, n) {
        var a = r("nullthrows")(t.id),
            i = e.get(a),
            l = i ? babelHelpers.extends({}, i, t, {
                owner: i.owner ? babelHelpers.extends({}, r("nullthrows")(i.owner), t.owner) : t.owner
            }) : t;
        return n === !0 && i != null && o("PolarisPostReducerHelper").preservePostImageSources(l, i), e.set(a, l)
    }

    function E(e, t, n) {
        return e.withMutations(function(e) {
            for (var r of t) L(e, r, n)
        })
    }

    function k(e, t) {
        return e.withMutations(function(e) {
            for (var n of t) n.__typename != null && n.__typename.startsWith("XDT") && (n = babelHelpers.extends({}, n, {
                __typename: n.__typename.slice(3)
            })), L(e, o("polarisGetPostFromGraphMediaInterface").getPostFromGraphMediaInterface(n))
        })
    }

    function I(e, t) {
        return e.withMutations(function(e) {
            for (var n of t) L(e, o("polarisGetPostFromMediaDict").getPostFromMediaDict(n))
        })
    }

    function T(e, t) {
        return e.withMutations(function(e) {
            for (var n of t) {
                var r, a = n == null || (r = n.user) == null ? void 0 : r.edge_owner_to_timeline_media;
                if (a)
                    for (var i of a.edges || []) L(e, o("polarisGetPostFromGraphMediaInterface").getPostFromGraphMediaInterface(i.node))
            }
        })
    }

    function D(e, t, n) {
        var o = r("nullthrows")(e.get(t));
        return e.set(t, babelHelpers.extends({}, o, {
            storyViewers: o.storyViewers ? Array.from(new Set([].concat(o.storyViewers, n))) : []
        }))
    }

    function x(e, t, n) {
        var o, a, i = r("nullthrows")(e.get(t));
        return e.set(t, babelHelpers.extends({}, i, {
            storySliderVoterInfos: [{
                latest_slider_vote_time: n.latest_slider_vote_time,
                max_id: n.max_id,
                more_available: n.more_available,
                slider_id: n.slider_id,
                voters: (o = (a = n.voters) == null ? void 0 : a.map(function(e) {
                    var t, n;
                    return {
                        ts: e.ts,
                        user: (t = (n = e.user) == null ? void 0 : n.pk) != null ? t : "",
                        vote: e.vote
                    }
                })) != null ? o : []
            }]
        }))
    }

    function $(e, t, n) {
        var r = e.get(t);
        return r != null ? e.set(t, babelHelpers.extends({}, r, {
            turnOffOpenCarousel: n
        })) : e
    }
    var P = {
        byId: (e = o("immutable-4.0.0-rc.9")).Map(),
        completePostShortcodes: e.Set(),
        deletedIds: e.Set(),
        infoByUserId: e.Map(),
        loadingShortcodes: e.Set(),
        relatedProfilesById: e.Map()
    };

    function N(e, t) {
        e === void 0 && (e = P);
        var n = t.user;
        return n ? Object.keys(o("PolarisProfileMediaEdgesType").PROFILE_MEDIA_EDGE_QUERIES).map(function(e) {
            var t = o("PolarisProfileMediaEdgesType").PROFILE_MEDIA_EDGE_QUERIES[e].getRawConnection;
            return t(n)
        }).filter(Boolean).reduce(function(e, t) {
            return babelHelpers.extends({}, e, {
                byId: k(e.byId, r("nullthrows")(t).edges.map(function(e) {
                    return e.node
                }))
            })
        }, e) : e
    }

    function M(e, t) {
        return babelHelpers.extends({}, e, {
            byId: e.byId.filter(function(e) {
                return e.id !== t.postId
            }),
            deletedIds: e.deletedIds.add(t.postId)
        })
    }

    function w(e, t) {
        var n;
        switch (e === void 0 && (e = P), t.type) {
            case "DELETE_POST_SUCCEEDED":
                return M(e, t);
            case "ADS_FEED_HISTORY_LOADED":
            case "FEED_PAGE_LOADED_V2": {
                var a, i = e.byId;
                if (((a = t.suggestedUserData) == null ? void 0 : a.suggestedUsersList) != null) {
                    var l;
                    i = T(i, (l = t.suggestedUserData) == null ? void 0 : l.suggestedUsersList)
                }
                if (t.posts == null) return babelHelpers.extends({}, e, {
                    byId: i
                });
                var s = Object.keys(t.posts).map(function(e) {
                    return r("nullthrows")(t.posts)[e]
                });
                return babelHelpers.extends({}, e, {
                    byId: E(i, s)
                })
            }
            case "FEED_NEXT_PAGE_LOADED_V2": {
                if (t.posts == null) return e;
                var c = e.byId,
                    w = Object.keys(t.posts).map(function(e) {
                        return r("nullthrows")(t.posts)[e]
                    });
                return babelHelpers.extends({}, e, {
                    byId: E(c, w)
                })
            }
            case "SHOW_NEW_UPLOADED_POST":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        L(e, t.post)
                    })
                });
            case "POST_PAGE_LOADING":
                return babelHelpers.extends({}, e, {
                    completePostShortcodes: e.completePostShortcodes.remove(t.shortcode),
                    loadingShortcodes: e.loadingShortcodes.add(t.shortcode)
                });
            case "POST_PAGE_LOADED": {
                var A, F, O, B = (((A = t.postData) == null || (A = A.edge_related_profiles) == null ? void 0 : A.edges) || []).map(function(e) {
                        return e.node
                    }),
                    W = B.reduce(function(e, t) {
                        var n, r;
                        return ((n = (r = t.edge_owner_to_timeline_media) == null ? void 0 : r.edges) != null ? n : []).forEach(function(t) {
                            e.push(t.node)
                        }), e
                    }, []),
                    q = [t.postData].filter(Boolean).concat(W),
                    U = (F = t.postData) == null ? void 0 : F.shortcode,
                    V = o("immutable-4.0.0-rc.9").Set(e.loadingShortcodes),
                    H = o("immutable-4.0.0-rc.9").Set(e.completePostShortcodes);
                return U != null && (V = V.remove(U), H = H.add(U)), babelHelpers.extends({}, e, {
                    byId: k(e.byId, q),
                    completePostShortcodes: H,
                    loadingShortcodes: V,
                    relatedProfilesById: e.relatedProfilesById.set(r("nullthrows")((O = t.postData) == null ? void 0 : O.id), (B || []).map(function(e) {
                        return r("nullthrows")(e.id)
                    }))
                })
            }
            case "POST_LOADED_V2": {
                var G = t.shortCode,
                    z = o("immutable-4.0.0-rc.9").Set(e.loadingShortcodes),
                    j = o("immutable-4.0.0-rc.9").Set(e.completePostShortcodes);
                return G != null && (z = z.remove(G), j = j.add(G)), babelHelpers.extends({}, e, {
                    byId: E(e.byId, t.posts, !0),
                    completePostShortcodes: j,
                    loadingShortcodes: z
                })
            }
            case "DISCOVER_CHAINING_POSTS_LOADED":
                return r("vulture")("QipG5FlSPIrkjmFd7FYpl6AjlfE="), babelHelpers.extends({}, e, {
                    byId: k(e.byId, t.posts)
                });
            case "PROFILE_PAGE_LOADED":
                return !t.user || o("PolarisProfileRelayExp").isProfileRelayAvailable() ? e : [t.user.edge_owner_to_timeline_media].filter(Boolean).reduce(function(e, t) {
                    return babelHelpers.extends({}, e, {
                        byId: k(e.byId, r("nullthrows")(t == null ? void 0 : t.edges).map(function(e) {
                            return e.node
                        }))
                    })
                }, N(e, t));
            case "DYNAMIC_EXPLORE_GRID_LOADED":
            case "DYNAMIC_EXPLORE_GRID_RELAY_SYNC":
            case "KEYWORD_EXPLORE_GRID_LOADED":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        t.media.forEach(function(t) {
                            var n = r("PolarisPostModel").fromNativeResponseRaw(r("polarisGetMediaDictFromDynamicExploreGridItem")(t)).toReduxStore();
                            L(e, n)
                        })
                    })
                });
            case "SAVED_POSTS_UPDATED":
                return babelHelpers.extends({}, e, {
                    byId: k(e.byId, t.posts)
                });
            case "SAVED_COLLECTION_MEDIA_UPDATED":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        t.posts.forEach(function(t) {
                            L(e, t)
                        })
                    })
                });
            case "STORY_VIEWERS_LOADED_V2":
                return babelHelpers.extends({}, e, {
                    byId: D(e.byId, t.itemId, t.viewers)
                });
            case "STORY_SLIDER_VOTERS_LOADED":
                return babelHelpers.extends({}, e, {
                    byId: x(e.byId, t.itemId, t.voter_info)
                });
            case "STORY_HIGHLIGHT_EDITED": {
                var K = t.highlightReels,
                    Q = Object.keys(K)[0];
                return babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        Object.keys(t.posts).forEach(function(n) {
                            L(e, t.posts[n])
                        }), t.removedPostsFromReel.forEach(function(t) {
                            y(e, Q, t)
                        })
                    })
                })
            }
            case "STORY_NEW_HIGHLIGHT_ADDED":
            case "STORY_PAGE_REEL_LOADED_V2":
            case "STORY_REELS_MEDIA_LOADED_V2":
            case "STORY_AD_ACTIVITY_LOADED":
            case "STORY_TRAY_LOADED":
            case "STORY_TRAY_RELAY_SYNC":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        Object.keys(t.posts).forEach(function(n) {
                            L(e, t.posts[n])
                        })
                    })
                });
            case "PROFILE_POSTS_UPDATED":
            case "PROFILE_POSTS_UPDATED_V2":
            case "LOCATION_POSTS_RELAY_SYNC":
            case "TAGGED_POSTS_UPDATED":
                return babelHelpers.extends({}, e, {
                    byId: E(e.byId, t.posts)
                });
            case "SUL_LOADED_V2": {
                var X, Y = Object.values((X = t.suggestedUsersPosts) != null ? X : {});
                return babelHelpers.extends({}, e, {
                    byId: E(e.byId, Y)
                })
            }
            case "LOCATION_PAGE_LOADED_V2":
                return babelHelpers.extends({}, e, {
                    byId: I(e.byId, t.media)
                });
            case "EDIT_POST_REQUESTED":
                return babelHelpers.extends({}, e, {
                    byId: h(e.byId, t.postId, t.editedObj, !0)
                });
            case "EDIT_POST_FAILED":
                return babelHelpers.extends({}, e, {
                    byId: h(e.byId, t.postId, t.editedObj, !1)
                });
            case "HIDE_POST_LIKE_COUNT":
                return babelHelpers.extends({}, e, {
                    byId: _(e.byId, t.postId, !0)
                });
            case "UNHIDE_POST_LIKE_COUNT":
                return babelHelpers.extends({}, e, {
                    byId: _(e.byId, t.postId, !1)
                });
            case "DISABLE_POST_COMMENTS":
                return babelHelpers.extends({}, e, {
                    byId: f(e.byId, t.postId, !0)
                });
            case "ENABLE_POST_COMMENTS":
                return babelHelpers.extends({}, e, {
                    byId: f(e.byId, t.postId, !1)
                });
            case "DELETE_FROM_CAROUSEL_POST":
                return babelHelpers.extends({}, e, {
                    byId: g(e.byId, t.carouselChildrenToDelete, t.postId)
                });
            case "LIKE_POST_REQUESTED":
                return babelHelpers.extends({}, e, {
                    byId: u(e.byId, t.postId, !0)
                });
            case "LIKE_POST_FAILED":
                return babelHelpers.extends({}, e, {
                    byId: u(e.byId, t.postId, !1)
                });
            case "UNLIKE_POST_REQUESTED":
                return babelHelpers.extends({}, e, {
                    byId: u(e.byId, t.postId, !1)
                });
            case "UNLIKE_POST_FAILED":
                return babelHelpers.extends({}, e, {
                    byId: u(e.byId, t.postId, !0)
                });
            case "STORY_LIKE_ATTEMPTED":
                return babelHelpers.extends({}, e, {
                    byId: u(e.byId, t.postId, !0)
                });
            case "STORY_LIKE_FAILED":
                return babelHelpers.extends({}, e, {
                    byId: u(e.byId, t.postId, !1)
                });
            case "STORY_UNLIKE_ATTEMPTED":
                return babelHelpers.extends({}, e, {
                    byId: u(e.byId, t.postId, !1)
                });
            case "STORY_UNLIKE_FAILED":
                return babelHelpers.extends({}, e, {
                    byId: u(e.byId, t.postId, !0)
                });
            case "SAVE_POST_SUCCEEDED":
            case "SAVE_POST_REQUESTED":
                return babelHelpers.extends({}, e, {
                    byId: C(e.byId, t.postId, !0)
                });
            case "UNSAVE_POST_SUCCEEDED":
            case "UNSAVE_POST_REQUESTED":
                return babelHelpers.extends({}, e, {
                    byId: C(e.byId, t.postId, !1)
                });
            case "ADD_POST_TO_COLLECTION_REQUESTED":
            case "ADD_POST_TO_COLLECTION_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    byId: b(e.byId, t.collectionId, t.postIds)
                });
            case "REMOVE_POST_FROM_COLLECTION_REQUESTED":
            case "REMOVE_POST_FROM_COLLECTION_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    byId: v(e.byId, t.collectionId, t.postId)
                });
            case "COLLECTION_IDS_FOR_POST_SUCCEEDED":
                return r("vulture")("bhoZs9oi2_JjtM3Tjp4Ew417clQ="), babelHelpers.extends({}, e, {
                    byId: S(e.byId, t.postId, t.collectionIds)
                });
            case "POST_SHARE_URL_LOADED": {
                var J, Z = e.byId.get(t.postId);
                if (!Z) return e;
                var ee = (J = Z == null ? void 0 : Z.shareUrls) != null ? J : {};
                return ee[t.sharePlatform] = t.shareUrl, babelHelpers.extends({}, e, {
                    byId: e.byId.set(t.postId, babelHelpers.extends({}, Z, {
                        shareUrls: ee
                    }))
                })
            }
            case "COMMIT_PENDING_COMMENT_SUCCEEDED": {
                var te = e.byId.get(t.postId);
                return te ? babelHelpers.extends({}, e, {
                    byId: e.byId.set(t.postId, babelHelpers.extends({}, te, {
                        numComments: (te.numComments || 0) + 1,
                        previewCommentIds: [].concat((te == null ? void 0 : te.previewCommentIds) || [], [t.commentId])
                    }))
                }) : e
            }
            case "UPCOMING_EVENT_REMINDER_SET":
            case "UPCOMING_EVENT_REMINDER_UNSET": {
                r("vulture")("HwDxbBspgDgfpSh5s9kAIdoV5KM=");
                var ne = t.eventId,
                    re = t.reminderEnabled;
                return babelHelpers.extends({}, e, {
                    byId: R(e.byId, ne, re)
                })
            }
            case "BOOST_SUBMISSION_SUCCEEDED": {
                r("vulture")("l3TBqepM-TT99lWFHxxA3KmtQNw=");
                var oe = e.byId.get(t.postId);
                return oe ? babelHelpers.extends({}, e, {
                    byId: e.byId.set(t.postId, babelHelpers.extends({}, oe, {
                        boostedStatus: r("PolarisBoostedStatusEnum").PENDING
                    }))
                }) : e
            }
            case "DISABLE_OPEN_CAROUSEL":
                return r("vulture")("G0D_MzmE0pND6gzUP36D0AwYOjw="), babelHelpers.extends({}, e, {
                    byId: $(e.byId, t.postId, !0)
                });
            case "ENABLE_OPEN_CAROUSEL":
                return r("vulture")("LjReFhPoE_vu4whAlqQVublyR9Q="), babelHelpers.extends({}, e, {
                    byId: $(e.byId, t.postId, !1)
                });
            case "CREATE_MEDIA_REPOST_REQUESTED":
            case "CREATE_MEDIA_REPOST_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    byId: d(e.byId, t.mediaId, (n = t.noteId) != null ? n : "", t.noteData)
                });
            case "CREATE_MEDIA_REPOST_FAILED":
                return e;
            case "DELETE_MEDIA_REPOST_REQUESTED":
            case "DELETE_MEDIA_REPOST_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    byId: m(e.byId, t.mediaId, t.noteId)
                });
            case "DELETE_MEDIA_REPOST_FAILED":
                return e;
            case "UPDATE_MEDIA_REPOST_REQUESTED":
            case "UPDATE_MEDIA_REPOST_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    byId: p(e.byId, t.mediaId, t.noteId, t.text, t.noteData)
                });
            case "UPDATE_MEDIA_REPOST_FAILED":
                return e;
            default:
                return e
        }
    }
    l.INITIAL_STATE = P, l.postReducer = w
}), 98)