__d("polarisPostSelectors", ["PolarisInteractionsLogger", "PolarisPerformanceLogger", "gkx", "nullthrows", "polarisCreateSelectorWithArg", "polarisResourceTimings", "polarisUserSelectors"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e) {
        return e.posts.deletedIds
    }

    function u(e, t) {
        var n = e.posts.byId.get(t);
        return r("nullthrows")(n)
    }

    function c(e, t) {
        var n = e.posts.deletedIds.includes(t);
        return n ? null : e.posts.byId.get(t)
    }
    var d = (e = r("polarisCreateSelectorWithArg"))(function(e) {
            return e.posts.byId
        }, function(e) {
            return function(t) {
                var n = r("nullthrows")(e.get(t));
                return o("PolarisInteractionsLogger").getMediaTypeFromPost(n)
            }
        }),
        m = e(function(e) {
            return e.posts.byId
        }, function(e) {
            return function(t) {
                var n = e.get(t);
                return !!n && !!n.likedByViewer
            }
        }),
        p = e(function(e) {
            return e.posts.byId
        }, function(e) {
            return function(t) {
                var n = e.get(t);
                return !!n && !!n.savedByViewer
            }
        }),
        _ = e(function(e) {
            return e.posts.byId
        }, function(e) {
            return function(t) {
                var n = e.get(t);
                return !!n && !!n.viewerInPhotoOfYou
            }
        }),
        f = e(function(e) {
            return e.posts.byId
        }, function(e) {
            return function(t) {
                var n = e.get(t);
                return (n == null ? void 0 : n.numComments) || 0
            }
        }),
        g = e(function(e) {
            return e.posts.byId
        }, function(e) {
            return function(t) {
                var n = e.get(t);
                return n == null ? void 0 : n.savedCollectionIds
            }
        }),
        h = e(function(e) {
            return e.posts.loadingShortcodes
        }, function(e) {
            return function(t) {
                return e.includes(t)
            }
        }),
        y = e(function(e) {
            return e.threadedComments.parentByPostId
        }, function(e) {
            return function(t) {
                var n = e[t];
                return !!n
            }
        }),
        C = e(function(e) {
            return e.posts.completePostShortcodes
        }, function(e) {
            return function(t) {
                return e.has(t)
            }
        });

    function b(e, t) {
        return e.posts.relatedProfilesById.get(t)
    }

    function v(e, t) {
        var n, r, a;
        return ((n = t.group) == null ? void 0 : n.id) == null || ((r = t.group) == null ? void 0 : r.id) === "undefined" ? null : o("polarisUserSelectors").getUserByIdOrThrows(e, (a = t.group) == null ? void 0 : a.id)
    }

    function S(e, t) {
        var n, r;
        return v(e, t) || o("polarisUserSelectors").maybeGetUserById(e, (n = (r = t.owner) == null ? void 0 : r.id) != null ? n : "")
    }
    var R = e(function(e) {
        return e.navigation.pageIdentifier
    }, function(e) {
        return e.navigation.route
    }, function(e, t) {
        return (function(n) {
            var a = r("gkx")("33001") ? !0 : void 0;

            function i(r) {
                var i = r.resourceName,
                    l = r.timeTaken;
                if (a) {
                    o("PolarisPerformanceLogger").logComponentPerformanceTiming({
                        component: "Media",
                        eventType: "loadPhoto",
                        pageId: e,
                        route: t,
                        timeTaken: l
                    });
                    var s = babelHelpers.extends({
                            includeBuffered: !0
                        }, e ? {
                            pageId: e
                        } : {}),
                        u = o("polarisResourceTimings").getResourceTimingByName(i, s);
                    u && u.transfer_size > 0 && o("PolarisPerformanceLogger").logResourceTiming({
                        eventType: "downloadPost",
                        fromFullPageLoad: !1,
                        timings: u
                    })
                }
                n(l)
            }
            return i
        })
    });
    l.getDeletedIds = s, l.getPostById = u, l.getPostOrNullById = c, l.getMediaTypeById = d, l.doesViewerLikePost = m, l.hasViewerSavedPost = p, l.isPostInViewerPOY = _, l.getNumCommentsForPostId = f, l.getSavedCollectionsForPost = g, l.getIsPostFetching = h, l.getAreCommentsFetched = y, l.getIsPostDataFetched = C, l.getRelatedProfiles = b, l.maybeGetPostGroupByPost = v, l.maybeGetOwnerByPost = S, l.getOnMediaRendered = R
}), 98)