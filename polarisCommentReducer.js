__d("polarisCommentReducer", ["PolarisCommentActionConstants", "PolarisCommentModel", "PolarisPaginationUtils", "PolarisReportConstants", "PolarisSortCommentsUtil", "immutable-4.0.0-rc.9", "nullthrows", "polarisGetCommentFromCommentDict"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
            byId: (e = o("immutable-4.0.0-rc.9")).Map(),
            byPostId: e.Map(),
            translationById: e.Map()
        },
        u = {
            commentIds: e.List(),
            count: void 0,
            pagination: void 0,
            sortOrder: o("PolarisSortCommentsUtil").CommentsOptionValues.TOP
        };

    function c(e) {
        var t = [];
        return e.edge_threaded_comments && e.edge_threaded_comments.edges && t.push.apply(t, e.edge_threaded_comments.edges), t
    }

    function d(e) {
        var t = [];
        if (e.edge_media_to_hoisted_comment && e.edge_media_to_hoisted_comment.edges)
            for (var n of r("nullthrows")(e.edge_media_to_hoisted_comment).edges) {
                t.push(n);
                var o = n.node;
                t.push.apply(t, c(o)), o.edge_comment_to_hoisted_reply && o.edge_comment_to_hoisted_reply.edges && t.push.apply(t, o.edge_comment_to_hoisted_reply.edges)
            }
        return t
    }

    function m(e, t) {
        var n = [];
        if (e.edge_media_to_comment && e.edge_media_to_comment.edges && n.push.apply(n, e.edge_media_to_comment.edges), e.edge_media_to_parent_comment && e.edge_media_to_parent_comment.edges)
            for (var r of e.edge_media_to_parent_comment.edges) n.push(r), n.push.apply(n, c(r.node));
        return e.edge_media_preview_comment && e.edge_media_preview_comment.edges && n.push.apply(n, e.edge_media_preview_comment.edges), t && n.push.apply(n, d(e)), n
    }

    function p(e, t) {
        return e.byId.withMutations(function(e) {
            for (var n of t) {
                var o = m(n, !0);
                if (o.length > 0)
                    for (var a of o) {
                        var i = a.node;
                        e.set(i.id, r("PolarisCommentModel").fromGraphResponse(i).toReduxStore())
                    }
            }
        })
    }

    function _(e, t) {
        return babelHelpers.extends({}, e, {
            byId: p(e, t),
            byPostId: e.byPostId.withMutations(function(e) {
                var n = function(n) {
                    var t = m(n, !1),
                        a = t && t.map(function(e) {
                            return e.node.id
                        });
                    a != null && e.update(r("nullthrows")(n.id), u, function(e) {
                        var t, i, l, s, u, c;
                        return babelHelpers.extends({}, e, {
                            commentIds: o("immutable-4.0.0-rc.9").List(a),
                            count: ((t = n.edge_media_to_comment) == null ? void 0 : t.count) || ((i = n.edge_media_to_parent_comment) == null ? void 0 : i.count) || ((l = n.edge_media_preview_comment) == null ? void 0 : l.count),
                            pagination: o("PolarisPaginationUtils").reducePrefetchedResult(o("PolarisCommentActionConstants").PAGE_SIZE, a, r("nullthrows")(((s = n.edge_media_to_comment) == null ? void 0 : s.page_info) || ((u = n.edge_media_to_parent_comment) == null ? void 0 : u.page_info) || ((c = n.edge_media_preview_comment) == null ? void 0 : c.page_info)))
                        })
                    })
                };
                for (var a of t) n(a)
            })
        })
    }

    function f(e, t) {
        return babelHelpers.extends({}, e, {
            byId: e.byId.update(t, function(e) {
                return babelHelpers.extends({}, e, {
                    didReportAsSpam: !0
                })
            })
        })
    }

    function g(e, t) {
        var n, a;
        e === void 0 && (e = s);
        var i = t;
        switch (i.type) {
            case "COMMIT_PENDING_COMMENT_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.set(i.commentId, {
                        deleted: !1,
                        didReportAsSpam: !1,
                        id: i.commentId,
                        isAuthorVerified: (n = i.commentAuthorIsVerified) != null ? n : !1,
                        isRestrictedPending: !1,
                        likeCount: 0,
                        likedByViewer: !1,
                        postedAt: (a = i.postedAt) != null ? a : Date.now(),
                        text: i.commentText,
                        userId: i.commentAuthorId
                    }),
                    byPostId: i.repliedToCommentId != null && i.repliedToCommentId !== "" || !e.byPostId ? e.byPostId : e.byPostId.update(i.postId, u, function(e) {
                        return babelHelpers.extends({}, e, {
                            commentIds: e.commentIds.push(i.commentId),
                            count: (e == null ? void 0 : e.count) != null ? e.count + 1 : 1,
                            pagination: o("PolarisPaginationUtils").updatePaginationCounts(e.pagination, function(e) {
                                var t = e.loadedCount,
                                    n = e.visibleCount;
                                return {
                                    loadedCount: t + 1,
                                    visibleCount: n + 1
                                }
                            })
                        })
                    })
                });
            case "DELETE_COMMENT_REQUESTED":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.update(i.commentId, function(e) {
                        return babelHelpers.extends({}, e, {
                            deleted: !0
                        })
                    }),
                    byPostId: e.byPostId.update(i.postId, function(e) {
                        var t = e.count;
                        return babelHelpers.extends({}, e, {
                            count: t != null && !isNaN(t) ? t - 1 : 0
                        })
                    })
                });
            case "DELETE_COMMENT_FAILED":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.update(i.commentId, function(e) {
                        return babelHelpers.extends({}, e, {
                            deleted: !1
                        })
                    }),
                    byPostId: e.byPostId.update(i.postId, function(e) {
                        return babelHelpers.extends({}, e, {
                            count: (e == null ? void 0 : e.count) != null && !isNaN(e.count) ? e.count + 1 : 0
                        })
                    })
                });
            case "CHILD_COMMENT_REQUEST_UPDATED":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        for (var t of i.comments) e.set(t.id, r("PolarisCommentModel").fromGraphResponse(t).toReduxStore())
                    })
                });
            case "CHILD_COMMENT_REQUEST_UPDATED_V2":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        for (var t of Object.keys(i.comments)) {
                            var n, r = i.comments[t];
                            r.isAuthorVerified = (n = i.users[r.userId].isVerified) != null ? n : !1, e.set(r.id, r)
                        }
                    }),
                    byPostId: e.byPostId.update(i.postId, u, function(e) {
                        return babelHelpers.extends({}, e, {
                            commentIds: e.commentIds.concat(o("immutable-4.0.0-rc.9").List(Object.keys(i.comments)))
                        })
                    })
                });
            case "PARENT_COMMENT_REQUEST_UPDATED_V2":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        for (var t of Object.keys(i.comments)) {
                            var n, r = i.comments[t];
                            r.isAuthorVerified = (n = i.users[r.userId].isVerified) != null ? n : !1, e.set(r.id, r)
                        }
                    }),
                    byPostId: e.byPostId.update(i.postId, u, function(e) {
                        var t;
                        return babelHelpers.extends({}, e, {
                            commentIds: e.commentIds.concat(o("immutable-4.0.0-rc.9").List(Object.keys(i.comments))),
                            count: i.count,
                            pagination: o("PolarisPaginationUtils").createPaginationState({
                                endCursor: (t = i.pagination.end_cursor) != null ? t : "",
                                hasNextPage: i.pagination.has_next_page,
                                isFetching: !1,
                                loadedCount: e.pagination != null ? o("PolarisPaginationUtils").getLoadedCount(e.pagination) + Object.keys(i.comments).length : Object.keys(i.comments).length,
                                visibleCount: e.pagination != null ? o("PolarisPaginationUtils").getVisibleCount(e.pagination) + Object.keys(i.comments).length : Object.keys(i.comments).length
                            })
                        })
                    })
                });
            case "INITIAL_PARENT_COMMENT_REQUEST_LOADED":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        for (var t of Object.keys(i.comments)) {
                            var n, r, o = i.comments[t],
                                a = o.userId;
                            o.isAuthorVerified = (n = (r = i.users[a]) == null ? void 0 : r.isVerified) != null ? n : !1, e.set(o.id, o)
                        }
                    }),
                    byPostId: e.byPostId.update(i.postId, u, function(e) {
                        var t;
                        return babelHelpers.extends({}, e, {
                            commentIds: o("immutable-4.0.0-rc.9").List(Object.keys(i.comments)),
                            count: i.count,
                            pagination: o("PolarisPaginationUtils").createPaginationState({
                                endCursor: (t = i.pagination.end_cursor) != null ? t : "",
                                hasNextPage: i.pagination.has_next_page,
                                isFetching: !1,
                                loadedCount: Object.keys(i.comments).length,
                                visibleCount: Object.keys(i.comments).length
                            })
                        })
                    })
                });
            case "ADS_FEED_HISTORY_LOADED":
            case "FEED_NEXT_PAGE_LOADED_V2":
            case "FEED_PAGE_LOADED_V2":
                return i.comments == null ? e : babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        var t = r("nullthrows")(i.comments),
                            n = Object.keys(t).map(function(e) {
                                return t[e]
                            });
                        for (var o of n) e.set(o.id, o)
                    })
                });
            case "PROFILE_POSTS_UPDATED_V2":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        for (var t of i.comments) e.set(t.id, t)
                    })
                });
            case "KEYWORD_EXPLORE_GRID_LOADED": {
                var l = [];
                return i.media.forEach(function(e) {
                    e.preview_comments && e.preview_comments.forEach(function(e) {
                        return l.push(o("polarisGetCommentFromCommentDict").getCommentFromCommentDict(e))
                    })
                }), babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        for (var t of l) e.set(t.id, t)
                    })
                })
            }
            case "POST_PAGE_LOADED":
                return _(e, [i.postData]);
            case "POST_LOADED_V2":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.withMutations(function(e) {
                        for (var t of i.comments) e.set(t.id, t)
                    })
                });
            case "LIKE_COMMENT_REQUESTED":
            case "UNLIKE_COMMENT_FAILED":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.update(i.commentId, function(e) {
                        return babelHelpers.extends({}, e, {
                            likeCount: e != null ? e.likeCount + 1 : 1,
                            likedByViewer: !0
                        })
                    })
                });
            case "UNLIKE_COMMENT_REQUESTED":
            case "LIKE_COMMENT_FAILED":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.update(i.commentId, function(e) {
                        return babelHelpers.extends({}, e, {
                            likeCount: e != null ? e.likeCount - 1 : 0,
                            likedByViewer: !1
                        })
                    })
                });
            case "APPROVE_RESTRICTED_COMMENT_REQUESTED":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.update(i.commentId, function(e) {
                        return babelHelpers.extends({}, e, {
                            isRestrictedPending: !1
                        })
                    })
                });
            case "APPROVE_RESTRICTED_COMMENT_FAILED":
                return babelHelpers.extends({}, e, {
                    byId: e.byId.update(i.commentId, function(e) {
                        return babelHelpers.extends({}, e, {
                            isRestrictedPending: !0
                        })
                    })
                });
            case "FRX_WEB_REPORT_REPORTING_MODAL_CLOSED": {
                var c = i.isAfterConfirmationScreen,
                    d = i.reportedObjectID,
                    m = i.reportedObjectType;
                return m === o("PolarisReportConstants").FRXObjectType.COMMENT && c ? f(e, d) : e
            }
            case "TRANSLATE_COMMENT_REQUESTED":
                return babelHelpers.extends({}, e, {
                    translationById: e.translationById.withMutations(function(e) {
                        return e.set(i.commentId, {
                            loading: !0,
                            translatedText: null
                        })
                    })
                });
            case "TRANSLATE_COMMENT_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    translationById: e.translationById.withMutations(function(e) {
                        return e.set(i.commentId, {
                            loading: !1,
                            showTranslatedText: !0,
                            translatedText: i.translation
                        })
                    })
                });
            case "TRANSLATE_COMMENT_FAILED":
                return babelHelpers.extends({}, e, {
                    translationById: e.translationById.withMutations(function(e) {
                        return e.set(i.commentId, {
                            loading: !1,
                            showTranslatedText: !1,
                            translatedText: null
                        })
                    })
                });
            case "SHOW_COMMENT_TRANSLATED_TEXT":
                return babelHelpers.extends({}, e, {
                    translationById: e.translationById.update(i.commentId, function(e) {
                        return babelHelpers.extends({}, e, {
                            showTranslatedText: !0
                        })
                    })
                });
            case "SHOW_COMMENT_ORIGINAL_TEXT":
                return babelHelpers.extends({}, e, {
                    translationById: e.translationById.update(i.commentId, function(e) {
                        return babelHelpers.extends({}, e, {
                            showTranslatedText: !1
                        })
                    })
                });
            case "APPROVE_RESTRICTED_COMMENT_SUCCEEDED":
            case "UNLIKE_COMMENT_SUCCEEDED":
            case "LIKE_COMMENT_SUCCEEDED":
            case "DELETE_COMMENT_SUCCEEDED":
            case "CHILD_COMMENT_REQUEST_FAILED":
            case "CHILD_COMMENT_REQUEST_FAILED_V2":
            case "PARENT_COMMENT_REQUEST_FAILED_V2":
            default:
                return e
        }
    }
    l.INITIAL_STATE = s, l.EMPTY_POST_COMMENTS_STATE = u, l.commentReducer = g
}), 98)