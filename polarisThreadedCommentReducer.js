__d("polarisThreadedCommentReducer", ["PolarisCommentPermalinkUtils", "PolarisPaginationUtils", "PolarisSortCommentsUtil", "PolarisThreadedCommentActionConstants", "immutable-4.0.0-rc.9", "nullthrows", "polarisCommentReducer"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        childByParentId: {},
        initialCommentsLoading: {},
        parentByPostId: {}
    };

    function s(e, t) {
        var n = babelHelpers.extends({}, e.parentByPostId),
            a = babelHelpers.extends({}, e.childByParentId),
            i = babelHelpers.extends({}, e.initialCommentsLoading);
        for (var l of t) {
            var s, c = l == null || (s = l.edge_media_to_parent_comment) == null ? void 0 : s.edges;
            if (c != null) {
                var d, m = c.map(function(e) {
                        return e.node.id
                    }),
                    p = o("immutable-4.0.0-rc.9").Set(m),
                    _ = r("nullthrows")(l.id),
                    f = (d = n[_]) != null ? d : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE;
                n[_] = babelHelpers.extends({}, f, {
                    commentIds: o("immutable-4.0.0-rc.9").List(m),
                    count: r("nullthrows")(l.edge_media_to_parent_comment).count,
                    pagination: o("PolarisPaginationUtils").reducePrefetchedResult(o("PolarisThreadedCommentActionConstants").PARENT_PAGE_SIZE, m, r("nullthrows")(r("nullthrows")(l.edge_media_to_parent_comment).page_info))
                });
                for (var g of c) {
                    var h = r("nullthrows")(g.node);
                    u(a, h)
                }
                var y = o("PolarisCommentPermalinkUtils").getFirstHoistedCommentFromGraphMedia(l);
                if (y) {
                    var C = y.id;
                    p.has(C) || u(a, y)
                }
            }
        }
        return {
            childByParentId: a,
            initialCommentsLoading: i,
            parentByPostId: n
        }
    }

    function u(e, t) {
        var n, a = r("nullthrows")(r("nullthrows")(t.edge_threaded_comments).edges).map(function(e) {
            return e.node.id
        });
        e[t.id] = babelHelpers.extends({}, (n = e[t.id]) != null ? n : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE, {
            commentIds: o("immutable-4.0.0-rc.9").List(a),
            count: r("nullthrows")(t.edge_threaded_comments).count,
            pagination: o("PolarisPaginationUtils").reducePrefetchedResult(o("PolarisThreadedCommentActionConstants").CHILD_INITIAL_VISIBLE_COUNT, a, r("nullthrows")(r("nullthrows")(t.edge_threaded_comments).page_info), !0)
        })
    }

    function c(e, t) {
        var n, r, a, i, l = t.repliedToCommentId;
        if (l != null && l !== "") {
            var s, u, c = (s = e.childByParentId[l]) != null ? s : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE,
                d = babelHelpers.extends({}, c, {
                    commentIds: c.commentIds.push(t.commentId),
                    count: (c.count || 0) + 1,
                    pagination: o("PolarisPaginationUtils").updatePaginationCounts(c.pagination, function(e) {
                        var t = e.loadedCount,
                            n = e.visibleCount;
                        return {
                            loadedCount: t + 1,
                            visibleCount: n + 1
                        }
                    })
                });
            return babelHelpers.extends({}, e, {
                childByParentId: babelHelpers.extends({}, e.childByParentId, (u = {}, u[l] = d, u))
            })
        }
        var m = (n = e.parentByPostId[t.postId]) != null ? n : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE;
        return babelHelpers.extends({}, e, {
            childByParentId: babelHelpers.extends({}, e.childByParentId, (a = {}, a[t.commentId] = babelHelpers.extends({}, (r = e.childByParentId[t.commentId]) != null ? r : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE, {
                count: 0
            }), a)),
            parentByPostId: babelHelpers.extends({}, e.parentByPostId, (i = {}, i[t.postId] = babelHelpers.extends({}, m, {
                commentIds: t.hasRankedComments === !0 ? m.commentIds.unshift(t.commentId) : m.commentIds.push(t.commentId),
                count: (m.count || 0) + 1,
                pagination: o("PolarisPaginationUtils").updatePaginationCounts(m.pagination, function(e) {
                    var t = e.loadedCount,
                        n = e.visibleCount;
                    return {
                        loadedCount: t + 1,
                        visibleCount: n + 1
                    }
                })
            }), i))
        })
    }

    function d(e, t) {
        var n, r, a = (n = e.childByParentId[t.parentId]) != null ? n : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE;
        return babelHelpers.extends({}, e, {
            childByParentId: babelHelpers.extends({}, e.childByParentId, (r = {}, r[t.parentId] = babelHelpers.extends({}, a, {
                commentIds: o("immutable-4.0.0-rc.9").List(t.comments.map(function(e) {
                    return e.id
                })).concat(a.commentIds),
                count: t.count != null ? t.count : a.count,
                pagination: o("PolarisPaginationUtils").reduceFetchResult(a.pagination, t.fetch, t.comments, t.pageInfo)
            }), r))
        })
    }

    function m(t, n) {
        var r, a;
        t === void 0 && (t = e);
        var i = n;
        switch (i.type) {
            case "COMMIT_PENDING_COMMENT_SUCCEEDED":
                return c(t, i);
            case "CHILD_COMMENT_REQUEST_LOADING": {
                var l, u, m, p, _ = (l = t.childByParentId[i.parentId]) != null ? l : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE,
                    f = babelHelpers.extends({}, _, {
                        pagination: o("PolarisPaginationUtils").createPaginationState({
                            endCursor: (u = o("PolarisPaginationUtils").getEndCursor(_.pagination)) != null ? u : "",
                            hasNextPage: (m = o("PolarisPaginationUtils").hasNextPage(_.pagination)) != null ? m : !1,
                            isFetching: !0,
                            loadedCount: o("PolarisPaginationUtils").getLoadedCount(_.pagination),
                            visibleCount: o("PolarisPaginationUtils").getVisibleCount(_.pagination)
                        })
                    });
                return babelHelpers.extends({}, t, {
                    childByParentId: babelHelpers.extends({}, t.childByParentId, (p = {}, p[i.parentId] = f, p))
                })
            }
            case "CHILD_COMMENT_REQUEST_UPDATED":
                return d(t, i);
            case "CHILD_COMMENT_REQUEST_UPDATED_V2": {
                var g, h, y, C, b = (g = t.childByParentId[i.parentId]) != null ? g : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE,
                    v = babelHelpers.extends({}, b, {
                        commentIds: b.commentIds.concat(o("immutable-4.0.0-rc.9").List(Object.keys(i.comments))),
                        count: i.count != null ? i.count : b.count,
                        hasShownAllReplies: (h = b.hasShownAllReplies) != null ? h : !1,
                        pagination: o("PolarisPaginationUtils").createPaginationState({
                            endCursor: (y = i.pagination.end_cursor) != null ? y : "",
                            hasNextPage: i.pagination.has_next_page,
                            isFetching: !1,
                            loadedCount: b.pagination != null ? o("PolarisPaginationUtils").getLoadedCount(b.pagination) + Object.keys(i.comments).length : Object.keys(i.comments).length,
                            visibleCount: b.pagination != null ? Math.min(o("PolarisPaginationUtils").getVisibleCount(b.pagination) === 0 ? o("PolarisThreadedCommentActionConstants").CHILD_INITIAL_VISIBLE_COUNT : o("PolarisPaginationUtils").getLoadedCount(b.pagination) + Object.keys(i.comments).length, o("PolarisPaginationUtils").getLoadedCount(b.pagination) + Object.keys(i.comments).length) : Object.keys(i.comments).length
                        })
                    });
                return babelHelpers.extends({}, t, {
                    childByParentId: babelHelpers.extends({}, t.childByParentId, (C = {}, C[i.parentId] = v, C))
                })
            }
            case "PARENT_COMMENT_REQUEST_LOADING": {
                var S, R, L, E, k = (S = t.parentByPostId[i.postId]) != null ? S : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE;
                return babelHelpers.extends({}, t, {
                    parentByPostId: babelHelpers.extends({}, t.parentByPostId, (E = {}, E[i.postId] = babelHelpers.extends({}, k, {
                        pagination: o("PolarisPaginationUtils").createPaginationState({
                            endCursor: (R = o("PolarisPaginationUtils").getEndCursor(k.pagination)) != null ? R : "",
                            hasNextPage: (L = o("PolarisPaginationUtils").hasNextPage(k.pagination)) != null ? L : !1,
                            isFetching: !0,
                            loadedCount: o("PolarisPaginationUtils").getLoadedCount(k.pagination),
                            visibleCount: o("PolarisPaginationUtils").getVisibleCount(k.pagination)
                        })
                    }), E))
                })
            }
            case "PARENT_COMMENT_REQUEST_UPDATED_V2": {
                var I, T, D, x, $ = Object.keys(i.comments).reduce(function(e, n) {
                        var r, a, l = i.comments[n],
                            s = {
                                commentIds: o("immutable-4.0.0-rc.9").List(),
                                count: l.childCommentCount != null ? l.childCommentCount : 0,
                                pagination: o("PolarisPaginationUtils").createPaginationState({
                                    endCursor: "",
                                    hasNextPage: l.childCommentCount != null ? l.childCommentCount > 0 : !1,
                                    isFetching: !1,
                                    loadedCount: 0,
                                    visibleCount: 0
                                }),
                                sortOrder: (r = (a = t.parentByPostId[i.postId]) == null ? void 0 : a.sortOrder) != null ? r : o("PolarisSortCommentsUtil").CommentsOptionValues.TOP
                            };
                        return e[n] = s, e
                    }, babelHelpers.extends({}, t.childByParentId)),
                    P = (I = t.parentByPostId[i.postId]) != null ? I : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE;
                return babelHelpers.extends({}, t, {
                    childByParentId: $,
                    parentByPostId: babelHelpers.extends({}, t.parentByPostId, (x = {}, x[i.postId] = babelHelpers.extends({}, P, {
                        commentIds: i.hasRankedComments === !0 ? P.commentIds.concat(o("immutable-4.0.0-rc.9").List(Object.keys(i.comments))) : o("immutable-4.0.0-rc.9").List(Object.keys(i.comments)).concat(P.commentIds),
                        count: i.count != null ? i.count : P.count,
                        pagination: o("PolarisPaginationUtils").createPaginationState({
                            endCursor: (T = i.pagination.end_cursor) != null ? T : "",
                            hasNextPage: i.pagination.has_next_page,
                            hasPreviousPage: i.pagination.has_previous_page,
                            isFetching: !1,
                            loadedCount: P.pagination != null ? o("PolarisPaginationUtils").getLoadedCount(P.pagination) + Object.keys(i.comments).length : Object.keys(i.comments).length,
                            visibleCount: P.pagination != null ? o("PolarisPaginationUtils").getVisibleCount(P.pagination) + Object.keys(i.comments).length : Object.keys(i.comments).length
                        }),
                        sortOrder: (D = t.parentByPostId[i.postId].sortOrder) != null ? D : o("PolarisSortCommentsUtil").CommentsOptionValues.TOP
                    }), x))
                })
            }
            case "HIDE_CHILD_COMMENTS": {
                var N, M, w = (N = t.childByParentId[i.parentId]) != null ? N : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE;
                return babelHelpers.extends({}, t, {
                    childByParentId: babelHelpers.extends({}, t.childByParentId, (M = {}, M[i.parentId] = babelHelpers.extends({}, w, {
                        hasShownAllReplies: !0,
                        pagination: o("PolarisPaginationUtils").updatePaginationCounts(w.pagination, function(e) {
                            var t = e.loadedCount;
                            return {
                                loadedCount: t,
                                visibleCount: 0
                            }
                        })
                    }), M))
                })
            }
            case "SHOW_CHILD_COMMENTS": {
                var A, F, O = (A = t.childByParentId[i.parentId]) != null ? A : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE;
                return babelHelpers.extends({}, t, {
                    childByParentId: babelHelpers.extends({}, t.childByParentId, (F = {}, F[i.parentId] = babelHelpers.extends({}, O, {
                        pagination: o("PolarisPaginationUtils").updatePaginationCounts(O.pagination, function(e) {
                            var t = e.loadedCount;
                            return {
                                loadedCount: t,
                                visibleCount: t
                            }
                        })
                    }), F))
                })
            }
            case "POST_PAGE_LOADED":
                return s(t, [i.postData]);
            case "INITIAL_PARENT_COMMENT_REQUEST_LOADING":
                return babelHelpers.extends({}, t, {
                    initialCommentsLoading: babelHelpers.extends({}, t.initialCommentsLoading, (r = {}, r[i.postId] = !0, r))
                });
            case "INITIAL_PARENT_COMMENT_REQUEST_LOADED": {
                var B, W, q, U, V, H, G = Object.keys(i.comments).reduce(function(e, t) {
                        var n = i.comments[t];
                        return e[t] = {
                            commentIds: o("immutable-4.0.0-rc.9").List(),
                            count: n.childCommentCount != null ? n.childCommentCount : 0,
                            pagination: o("PolarisPaginationUtils").createPaginationState({
                                endCursor: "",
                                hasNextPage: n.childCommentCount != null ? n.childCommentCount > 0 : !1,
                                isFetching: !1,
                                loadedCount: 0,
                                visibleCount: 0
                            }),
                            sortOrder: o("PolarisSortCommentsUtil").CommentsOptionValues.TOP
                        }, e
                    }, babelHelpers.extends({}, t.childByParentId)),
                    z = (B = t.parentByPostId[i.postId]) != null ? B : o("polarisCommentReducer").EMPTY_POST_COMMENTS_STATE;
                return babelHelpers.extends({}, t, {
                    childByParentId: G,
                    initialCommentsLoading: babelHelpers.extends({}, t.initialCommentsLoading, (W = {}, W[i.postId] = !1, W)),
                    parentByPostId: babelHelpers.extends({}, t.parentByPostId, (H = {}, H[i.postId] = babelHelpers.extends({}, z, {
                        commentIds: o("immutable-4.0.0-rc.9").List(Object.keys(i.comments)),
                        count: i.count != null ? i.count : 0,
                        pagination: o("PolarisPaginationUtils").createPaginationState({
                            endCursor: (q = i.pagination.end_cursor) != null ? q : "",
                            hasNextPage: i.pagination.has_next_page,
                            hasPreviousPage: i.pagination.has_previous_page,
                            isFetching: !1,
                            loadedCount: Object.keys(i.comments).length,
                            visibleCount: Object.keys(i.comments).length
                        }),
                        sortOrder: i.sortOrder == null ? (U = (V = t.parentByPostId[i.postId]) == null ? void 0 : V.sortOrder) != null ? U : o("PolarisSortCommentsUtil").CommentsOptionValues.TOP : i.sortOrder
                    }), H))
                })
            }
            case "INITIAL_PARENT_COMMENT_REQUEST_FAILED":
                return babelHelpers.extends({}, t, {
                    initialCommentsLoading: babelHelpers.extends({}, t.initialCommentsLoading, (a = {}, a[i.postId] = !1, a))
                });
            case "CHILD_COMMENT_REQUEST_FAILED":
            case "CHILD_COMMENT_REQUEST_FAILED_V2":
            case "PARENT_COMMENT_REQUEST_FAILED_V2":
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.threadedCommentReducer = m
}), 98)