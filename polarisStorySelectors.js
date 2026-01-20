__d("polarisStorySelectors", ["FBLogger", "PolarisReelTypes", "PolarisStoryFullscreenManager", "PolarisStoryState", "XPolarisStoriesArchiveControllerRouteBuilder", "immutable-4.0.0-rc.9", "nullthrows", "polarisCreateSelectorWithArg", "polarisLiveSelectors", "polarisRelationshipSelectors.react", "reselect", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 2,
        u = 1,
        c = (e = o("reselect")).createSelector(function(e) {
            var t;
            return (t = e.navigation.entrypoint[0]) != null ? t : e.navigation.displayedRoute
        }, function(e) {
            return {
                containerModule: ne(e) || "unknown"
            }
        }),
        d = e.createSelector(function(e) {
            return e.stories.currentReelItemIndex
        }, function(e) {
            return e.stories.currentTrayOrder
        }, function(e) {
            return e.navigation.entrypoint[0]
        }, function(e) {
            return g(e, r("nullthrows")(e.stories.currentReelId))
        }, function(e) {
            return e.stories.currentReelId
        }, function(e) {
            return de(e).traySession
        }, function(e) {
            return e.stories.viewerSession
        }, function(e) {
            return e.relationships
        }, function(e, t, n, r, a, i, l, s) {
            var u, c = r == null ? void 0 : r.userId;
            return {
                containerModule: ne(n) || "unknown",
                followStatus: c != null ? o("polarisRelationshipSelectors.react").getRelationship(s, c) : null,
                reelId: a,
                reelPosition: e,
                reelSize: r == null || (u = r.itemIds) == null ? void 0 : u.length,
                reelType: r == null ? void 0 : r.type,
                trayPosition: a != null ? t.findIndex(function(e) {
                    return e === a
                }) : null,
                traySessionId: i,
                viewerSessionId: l
            }
        });

    function m(e, t) {
        var n = e.stories,
            r = n.currentReelId,
            o = n.reels;
        if (o && r != null) {
            var a = g(e, r);
            if (a) {
                var i = a.itemIds;
                if (i) return i.indexOf(t)
            }
        }
        return -1
    }

    function p(e, t) {
        var n = g(e, t);
        return e.stories.reels && !!n && !Z(n.expiringAt)
    }

    function _(e) {
        return e.stories.currentFeed === o("PolarisStoryState").PolarisStoryTrayVariants.HOME
    }

    function f(e, t) {
        return e.stories.viewersPageInfo.get(t) ? r("nullthrows")(e.stories.viewersPageInfo.get(t)) : {
            has_next_page: !0
        }
    }

    function g(e, t) {
        return e.stories.reels && e.stories.reels.get(t)
    }

    function h(e, t) {
        var n = r("nullthrows")(g(e, t));
        return (n.itemIds == null || n.didInvalidate) && !n.isLoading
    }

    function y(e, t) {
        return t.seen != null && t.seen >= r("nullthrows")(e.postedAt)
    }

    function C(e) {
        return e.muted === !0 || e.seen != null && e.latestReelMedia != null && e.seen >= e.latestReelMedia
    }
    var b = e.createSelector(function(e) {
        return e.stories.currentReelId
    }, function(e) {
        return e.stories.reels
    }, function(e, t) {
        return e != null && t != null ? t.get(e) : null
    });

    function v(e, t) {
        var n = r("nullthrows")(g(e, t)),
            o = e.posts.byId;
        return L(n, o)
    }

    function S(e) {
        var t, n;
        return (t = (n = e.stories.storyPickerLoadedReels) == null ? void 0 : n.toArray()) != null ? t : []
    }

    function R(e, t) {
        return Array.from(e.posts.byId.filter(function(e) {
            return e.productType === "story" && t.id === e.ownerId
        }).values())
    }

    function L(e, t) {
        return e.itemIds == null ? null : e.seen == null ? e.itemIds.length > 0 ? 0 : -1 : r("nullthrows")(e.itemIds).findIndex(function(n) {
            var o = r("nullthrows")(t.get(n));
            return o.postedAt != null && e.seen != null && o.postedAt > e.seen
        })
    }
    var E = e.createSelector(function(e) {
        return e.stories.reels
    }, function(e) {
        return e.posts.byId
    }, function(e, t) {
        return function(n) {
            if (n != null) {
                var o = r("nullthrows")(e.get(n)),
                    a = L(o, t);
                return a != null && a < 0
            }
            return !1
        }
    });

    function k(e, t, n) {
        n === void 0 && (n = !0);
        var r = e.posts.byId,
            o = e.stories;
        return I(r, o, t, n)
    }

    function I(e, t, n, o) {
        var a;
        o === void 0 && (o = !0);
        var i = r("nullthrows")(t.reels.get(n)),
            l = t.localLastIndexByReel.get(n);
        return l != null ? l : i.seen == null ? 0 : C(i) ? o ? 0 : r("nullthrows")(i.itemIds).length - 1 : (a = L(i, e)) != null ? a : 0
    }

    function T(e, t, n) {
        var r, o = e.stories.reels.get(t);
        return o == null || (r = o.itemIds) == null ? void 0 : r.indexOf(n)
    }

    function D(e) {
        var t = de(e),
            n = t.feedTray;
        return n ? n && n.reduce(function(t, n) {
            var r = g(e, n);
            return r != null && C(r) ? t + 1 : t
        }, 0) : -1
    }

    function x(e, t) {
        return e == null ? t != null ? 1 : -1 : t == null ? -1 : e - t
    }

    function $(e, t, n, r) {
        return function(o, a) {
            var i = C(o),
                l = C(a),
                s = o.muted === !0,
                u = a.muted === !0,
                c = x(n(o), n(a)),
                d = x(r(o), r(a));
            if (o.userId === t) return -1;
            if (a.userId === t) return 1;
            if (o.expiringAt != null && a.expiringAt != null) {
                if (o.expiringAt < e && a.expiringAt >= e) return 1;
                if (a.expiringAt < e && o.expiringAt >= e) return -1
            }
            return s || u ? s && u ? c : u ? -1 : 1 : i && l ? c : !i && !l ? d : l ? -1 : 1
        }
    }
    var P = e.createSelector(function(e) {
            return e.users.viewerId
        }, function(e) {
            return de(e)
        }, function(e) {
            return e.stories.reels
        }, function(e, t, n) {
            var a = t.feedTray,
                i = t.ranking,
                l = Date.now() / 1e3;
            return a && i && o("immutable-4.0.0-rc.9").Seq.Indexed(a).map(function(e) {
                return r("nullthrows")(n.get(e))
            }).sort($(l, e, function(e) {
                var t;
                return (t = i.get(e.id)) == null ? void 0 : t.seenRankedPosition
            }, function(e) {
                var t;
                return (t = i.get(e.id)) == null ? void 0 : t.rankedPosition
            }))
        }),
        N = e.createSelector(function(e) {
            return e.users.viewerId
        }, P, function(e, t) {
            return t && t.filter(function(t) {
                return t.id !== e
            })
        }),
        M = e.createSelector(N, function(e) {
            return de(e).ranking
        }, function(e, t) {
            var n, r;
            return (n = e == null || (r = e.toArray()) == null ? void 0 : r.sort(function(e, n) {
                var r, o;
                return x((r = t.get(e.id)) == null ? void 0 : r.rankedPosition, (o = t.get(n.id)) == null ? void 0 : o.rankedPosition)
            })) != null ? n : []
        }),
        w = e.createSelector(o("polarisLiveSelectors").getBroadcastStoryTrayItems, N, function(e) {
            return de(e).ranking
        }, function(e, t, n) {
            return F(n, t, e)
        }),
        A = e.createSelector(N, function(e) {
            return de(e).ranking
        }, function(e, t) {
            return F(t, e)
        });

    function F(e, t, n) {
        var r, o = (r = t == null ? void 0 : t.toArray().map(function(e) {
                return {
                    reel: e,
                    type: "reel"
                }
            })) != null ? r : [],
            a = n ? n.map(function(e) {
                return {
                    live: e,
                    type: "live"
                }
            }) : [];
        return a.concat(o).sort(function(t, n) {
            return O(t, e) - O(n, e)
        })
    }

    function O(e, t) {
        if (e.type === "live") {
            var n;
            return (n = e.live.ranked_position) != null ? n : 0
        } else if (e.type === "reel") {
            var r, o;
            return (r = (o = t.get(e.reel.id)) == null ? void 0 : o.rankedPosition) != null ? r : 0
        }
        return 0
    }

    function B(e) {
        var t = e.itemIds && e.itemIds.length > 0;
        return !!t
    }

    function W(e, t) {
        var n;
        return e.includes("_") ? n = e.split("_")[0] : n = e, t.includes(n)
    }

    function q(e, t) {
        for (var n = e.stories.currentTrayOrder, r = n.indexOf(t), o = e.stories.reels, a = null, i = 0; i < r; i++) {
            var l = o.get(n[i]);
            (l == null ? void 0 : l.isSponsored) === !0 && (a = i)
        }
        return a == null ? -1 : r - a - 1
    }
    var U = e.createSelector(function(e) {
        return e.stories.currentReelId
    }, function(e) {
        return e.stories.currentReelItemIndex
    }, function(e, t) {
        return e == null ? null : {
            itemIndex: t,
            reelId: e
        }
    });

    function V(e, t, n) {
        var r = e.posts.byId,
            o = e.stories,
            a = e.ads.hiddenAdIds;
        return H(r, o, a, t, n)
    }

    function H(e, t, n, r, o) {
        if (r == null) return null;
        var a = t.currentTrayOrder,
            i = t.reels,
            l = o ? 1 : -1,
            s = a.indexOf(r.reelId),
            u, c;
        do s += l, u = a[s], c = i.get(u); while (c != null && (!B(c) || W(c.id, n)));
        return c == null ? null : {
            itemIndex: I(e, t, u, o),
            reelId: u
        }
    }

    function G(e, t, n) {
        var r = e.posts.byId,
            o = e.stories,
            a = e.ads.hiddenAdIds;
        return z(r, o, a, t, n)
    }

    function z(e, t, n, o, a) {
        if (o == null) return null;
        var i = r("nullthrows")(t.reels.get(o.reelId)),
            l = a ? 1 : -1,
            s = a ? o.itemIndex < r("nullthrows")(i.itemIds).length - 1 : o.itemIndex > 0;
        return s ? {
            itemIndex: o.itemIndex + l,
            reelId: o.reelId
        } : H(e, t, n, o, a)
    }
    var j = r("polarisCreateSelectorWithArg")(function(e) {
            return e.posts.byId
        }, function(e) {
            return e.stories
        }, function(e) {
            return e.ads.hiddenAdIds
        }, N, U, function(e, t, n, a, i) {
            return function() {
                for (var a = [], l = t.reels, c = i, d = 0; d < s && (c = z(e, t, n, c, !0), c != null); ++d) {
                    var m = r("nullthrows")(l.get(c.reelId));
                    a.push(r("nullthrows")(m.itemIds)[c.itemIndex])
                }
                for (var p = i, _ = 0; _ < u && (p = z(e, t, n, p, !1), p != null); ++_) {
                    var f = r("nullthrows")(l.get(p.reelId));
                    a.push(r("nullthrows")(f.itemIds)[p.itemIndex])
                }
                return o("immutable-4.0.0-rc.9").List(a.filter(function(t) {
                    return e.has(t)
                }))
            }
        }),
        K = e.createSelector(U, function(e) {
            return e.stories.reels
        }, function(e, t) {
            if (e == null) return null;
            var n = e.itemIndex,
                r = e.reelId,
                o = t.get(r);
            return (o == null ? void 0 : o.itemIds) == null ? null : o.itemIds[n]
        }),
        Q = e.createSelector(K, function(e) {
            return e.posts.byId
        }, function(e, t) {
            return e == null ? null : t.get(e)
        }),
        X = e.createSelector(function(e) {
            return e.stories.currentReelId
        }, function(e) {
            return e.stories.reels
        }, function(e) {
            return e.users
        }, function(e) {
            return e.tags
        }, function(e) {
            return e.locations
        }, function(e, t, n, o, a) {
            var i = t.get(e != null ? e : "");
            if (i == null) return null;
            switch (r("nullthrows")(i.ownerType)) {
                case "GraphUser":
                    return n.users.get(r("nullthrows")(i.userId));
                case "GraphHashTag":
                    return r("vulture")("UA5UFRBRYOiZM4r8uv3QfHNSLJ4="), o[r("nullthrows")(i.tagName)];
                case "GraphLocation":
                    return r("vulture")("lWXGZpfNwF6WvruXwROxcDKig5Q="), a.get[r("nullthrows")(i.locationId)];
                default:
                    return r("vulture")("BX2rLh43vq3Ijt2Hz8Mkqi3wd6Y="), r("FBLogger")("ig_web").mustfix("Owner type must be User or Hashtag or Location"), null
            }
        }),
        Y = e.createSelector(function(e) {
            return e.stories.didRequestFullscreenBeforeLastSessionEnded
        }, function(e) {
            return o("PolarisStoryFullscreenManager").fullscreenAvailable() && !e
        }),
        J = r("polarisCreateSelectorWithArg")(function(e) {
            return e.stories.reels
        }, function(e) {
            return e.stories.highlightReelsByUserId
        }, function(e, t) {
            return function(n) {
                var r = t.get(n);
                return r == null ? null : r.map(function(t) {
                    return e.get(t)
                }).filter(function(e) {
                    return e != null
                })
            }
        });

    function Z(e, t) {
        return t === void 0 && (t = Date.now()), e != null && t >= e * 1e3
    }

    function ee(e, t, n) {
        return n === void 0 && (n = Date.now()), t && t.type === "GraphHighlightReel" ? !1 : Z(e, n)
    }

    function te(e, t, n) {
        return n === void 0 && (n = Date.now()), t === "highlight_reel" ? !1 : Z(e, n)
    }

    function ne(e) {
        return e ? e === "/" ? "reel_feed_timeline" : e.startsWith("/explore/tags") ? "reel_hashtag" : e.startsWith("/explore/location") ? "reel_location" : e.startsWith("/stories/highlights") ? "highlights_permalink" : e.startsWith("/stories") ? "user_reel_permalink" : "reel_profile" : null
    }
    var re = e.createSelector(Q, function(e) {
        return e.users.users
    }, function(e, t) {
        return e == null || e.owner == null ? null : t.get(e.owner.id)
    });

    function oe(e, t, n) {
        n === void 0 && (n = null);
        var a = e.stories.reels.get(t);
        if (a == null) return r("FBLogger")("ig_web").mustfix("Cannot find url of a null reel"), null;
        if (r("nullthrows")(a.ownerType) === "GraphUser") {
            if (a.type === o("PolarisReelTypes").ARCHIVE_REEL_TYPE) {
                var i = a.id.split(":")[1];
                return r("XPolarisStoriesArchiveControllerRouteBuilder").buildURL({
                    archive_reel_id: i
                })
            }
            if (a.type === "GraphHighlightReel") return "/stories/highlights/" + r("nullthrows")(a.highlightReelId) + "/";
            var l = e.users.users.get(r("nullthrows")(a.userId)),
                s = "/stories/" + r("nullthrows")(l == null ? void 0 : l.username) + "/";
            return n == null ? null : s + (n + "/")
        }
        return r("FBLogger")("ig_web").mustfix("Owner type must be User"), null
    }
    var ae = e.createSelector(b, function(e) {
            return e.users.viewerId
        }, function(e, t) {
            return r("nullthrows")(e).userId === t ? "2" : "1"
        }),
        ie = 3,
        le = e.createSelector(function(e) {
            return e.stories.currentReelId
        }, function(e) {
            return e.stories.currentTrayOrder
        }, function(e) {
            return e.ads.hiddenAdIds
        }, function(e, t, n) {
            var r = t.filter(function(e) {
                    return !W(e, n)
                }),
                o = r.indexOf(e),
                a = Math.max(0, o - ie),
                i = Math.min(r.length, o + ie + 1);
            return r.slice(a, i)
        });

    function se(e) {
        return e.stories.trayEntrypoint
    }
    var ue = e.createSelector(b, X, function(e, t) {
        return ce(e, t)
    });

    function ce(e, t) {
        return (e == null ? void 0 : e.type) === "GraphHighlightReel" && (e == null ? void 0 : e.title) !== "" ? e.title : t == null ? void 0 : t.username
    }

    function de(e) {
        var t;
        return (t = e.stories.content[e.stories.currentFeed]) != null ? t : {}
    }
    l.getContainerModule = c, l.getStoryLoggingPackage = d, l.getReelIndexByMediaId = m, l.userHasReel = p, l.currentFeedIsHome = _, l.getStoryViewersPageInfoById = f, l.getReel = g, l.reelIdNeedsFetch = h, l.isStorySeen = y, l.isReelSeen = C, l.getCurrentReel = b, l.getFirstUnseenReelItemIndex = v, l.getUserArchivedStories = S, l.getStoriesbyUser = R, l.getIsFullySeen = E, l.getInitialReelIndex = k, l.getPostIndexInReel = T, l.getSeenCountInStoryTray = D, l.getFeedStoryTray = P, l.getFeedStoryTrayWithoutOwn = N, l.getFeedStoryTrayWithoutOwnV2 = M, l.getFeedStoryItemsWithoutOwn = w, l.getFeedStoryItemsWithoutOwnAndBroadcasts = A, l.validateStoryItems = B, l.getGapToPreviousAd = q, l.getCurrentStoryPosition = U, l.getAdjacentStoryReelPosition = V, l.getAdjacentStoryPosition = G, l.getPrefetchablePostIds = j, l.getCurrentPostId = K, l.getCurrentPost = Q, l.getCurrentReelOwner = X, l.isFromPreviousFullscreenSession = Y, l.getHighlightReelsByUserId = J, l.isExpired = Z, l.isReelItemExpired = ee, l.isDirectReelItemExpired = te, l.getContainerModuleFromEntrypoint = ne, l.getCurrentPostAuthor = re, l.getUrlForReelId = oe, l.getStoriesSource = ae, l.getReelGalleryReelIds = le, l.getTrayEntrypoint = se, l.getCurrentReelTitle = ue, l.getReelTitle = ce, l.getStoriesContent = de
}), 98)