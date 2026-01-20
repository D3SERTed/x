__d("polarisSavedPostsReducer", ["FBLogger", "PolarisPaginationUtils", "PolarisSavedPostsTypes", "distinctArray", "filterNulls", "getErrorSafe", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;

    function c(e, t) {
        return !t || t.length === 0 ? e : (u || (u = r("distinctArray")))([].concat(e, r("filterNulls")(t.map(function(e) {
            return e.id
        }))))
    }

    function d(e, t) {
        return babelHelpers.extends({}, e, {
            pagination: babelHelpers.extends({}, e.pagination, t)
        })
    }

    function m(e, t, n) {
        return t != null ? e.length === 0 ? t : Array.from(new Set([].concat(t, e))) : n != null ? e.filter(function(e) {
            return !n.includes(e)
        }) : e
    }

    function p(e, t, n, o) {
        var a, i, l, s = r("nullthrows")(e.byCollectionId[t.id]);
        return babelHelpers.extends({}, e, {
            byCollectionId: babelHelpers.extends({}, e.byCollectionId, (l = {}, l[t.id] = {
                cover_audio_list: (a = t.cover_audio_list) != null ? a : s.cover_audio_list,
                cover_media: t.cover_media,
                cover_media_list: (i = t.cover_media_list) != null ? i : s.cover_media_list,
                id: t.id,
                isEditPending: !1,
                media_count: t.media_count,
                name: t.name,
                pagination: s.pagination,
                postIds: m(s.postIds, n, o),
                type: t.type,
                visibility: t.visibility
            }, l))
        })
    }

    function _(e, t, n, o) {
        var a, i = r("nullthrows")(e.byCollectionId[t]);
        return babelHelpers.extends({}, e, {
            byCollectionId: babelHelpers.extends({}, e.byCollectionId, (a = {}, a[t] = babelHelpers.extends({}, i, {
                postIds: m(i.postIds, n, o)
            }), a))
        })
    }

    function f(e, t, n) {
        var o, a = r("nullthrows")(e.byCollectionId[t]);
        return babelHelpers.extends({}, e, {
            byCollectionId: babelHelpers.extends({}, e.byCollectionId, (o = {}, o[t] = babelHelpers.extends({}, a, {
                isEditPending: n
            }), o))
        })
    }

    function g(e, t) {
        var n, r = (n = {}, n[o("PolarisSavedPostsTypes").SAVED_COLLECTION_TYPE.ALL_MEDIA_AUTO_COLLECTION] = e.byCollectionId[o("PolarisSavedPostsTypes").SAVED_COLLECTION_TYPE.ALL_MEDIA_AUTO_COLLECTION], n[t.id] = t, n);
        return babelHelpers.extends({}, e, {
            byCollectionId: babelHelpers.extends({}, r, e.byCollectionId)
        })
    }

    function h(e, t, n) {
        var r, o = e.byCollectionId[t];
        if (o != null) {
            var a;
            return babelHelpers.extends({}, e, {
                byCollectionId: babelHelpers.extends({}, e.byCollectionId, (a = {}, a[t] = babelHelpers.extends({}, o, {
                    pagination: babelHelpers.extends({}, o.pagination, n)
                }), a))
            })
        }
        return babelHelpers.extends({}, e, {
            byCollectionId: babelHelpers.extends({}, e.byCollectionId, (r = {}, r[t] = babelHelpers.extends({}, E, {
                id: t,
                pagination: babelHelpers.extends({}, E.pagination, n)
            }), r))
        })
    }

    function y(e, t, n, o) {
        var a, i = r("nullthrows")(e.byCollectionId[t]);
        return babelHelpers.extends({}, e, {
            byCollectionId: babelHelpers.extends({}, e.byCollectionId, (a = {}, a[t] = babelHelpers.extends({}, i, {
                pagination: babelHelpers.extends({}, i.pagination, o),
                postIds: (u || (u = r("distinctArray")))([].concat(i.postIds, n.map(function(e) {
                    return e.id
                })))
            }), a))
        })
    }

    function C(e, t, n, o) {
        try {
            var a, i, l = e.byCollectionId[t],
                s = (a = l == null ? void 0 : l.audioItems) != null ? a : [],
                c = (u || (u = r("distinctArray")))([].concat(s, n)),
                d = c.filter(function(e, t, n) {
                    return t === n.findIndex(function(t) {
                        var n, r, o, a, i, l;
                        return ((n = (r = t.track) == null ? void 0 : r.id) != null ? n : (o = t.original_sound) == null ? void 0 : o.audio_asset_id) === ((a = (i = e.track) == null ? void 0 : i.id) != null ? a : (l = e.original_sound) == null ? void 0 : l.audio_asset_id)
                    })
                });
            return babelHelpers.extends({}, e, {
                byCollectionId: babelHelpers.extends({}, e.byCollectionId, (i = {}, i[t] = babelHelpers.extends({}, l, {
                    audioItems: d,
                    id: t,
                    pagination: babelHelpers.extends({}, l == null ? void 0 : l.pagination, o, {
                        isFetching: !1
                    })
                }), i))
            })
        } catch (t) {
            return r("FBLogger")("instagram_web").catching(r("getErrorSafe")(t)), e
        }
    }

    function b(e, t) {
        return t ? babelHelpers.extends({}, t, {
            cover_audio_list: e.cover_audio_list,
            cover_media: e.cover_media,
            cover_media_list: e.cover_media_list,
            media_count: e.media_count,
            name: e.name
        }) : e
    }

    function v(e, t, n) {
        var r, o = {},
            a = ((r = e.byUserId[t]) != null ? r : k).collections.byCollectionId;
        return Object.keys(n).forEach(function(e) {
            o[e] = b(n[e], a[e])
        }), babelHelpers.extends({}, a, o)
    }

    function S(e, t, n) {
        var o, a = r("nullthrows")(e.byCollectionId[t.id]);
        return babelHelpers.extends({}, e, {
            byCollectionId: babelHelpers.extends({}, e.byCollectionId, (o = {}, o[t.id] = babelHelpers.extends({}, a, t, {
                pagination: babelHelpers.extends({}, t.pagination, n)
            }), o))
        })
    }
    var R = {
            byUserId: {}
        },
        L = {
            byCollectionId: (e = {}, e[(s = o("PolarisSavedPostsTypes")).SAVED_COLLECTION_TYPE.ALL_MEDIA_AUTO_COLLECTION] = {
                cover_audio_list: [],
                cover_media_list: [],
                id: s.SAVED_COLLECTION_TYPE.ALL_MEDIA_AUTO_COLLECTION,
                media_count: 0,
                name: s.ALL_POSTS_SAVED_COLLECTION_NAME,
                pagination: {
                    cursor: null,
                    isFetching: !1,
                    moreAvailable: !0
                },
                postIds: [],
                type: s.SAVED_COLLECTION_TYPE.ALL_MEDIA_AUTO_COLLECTION,
                visibility: 0
            }, e),
            pagination: {
                cursor: null,
                isFetching: !1,
                moreAvailable: !0
            }
        },
        E = {
            audioItems: [],
            id: "",
            isEditPending: !1,
            media_count: 0,
            name: "",
            pagination: {
                cursor: null,
                isFetching: !1,
                moreAvailable: !0
            },
            postIds: [],
            type: "",
            visibility: 0
        },
        k = {
            collections: L,
            count: void 0,
            pagination: void 0,
            postIds: []
        },
        I = {
            cursor: null,
            isFetching: !1,
            moreAvailable: !0
        };

    function T(e, t) {
        e === void 0 && (e = R);
        var n = t;
        switch (n.type) {
            case "SAVED_POSTS_UPDATED": {
                var r, a, i = (r = e.byUserId[n.userId]) != null ? r : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (a = {}, a[n.userId] = babelHelpers.extends({}, i, {
                        pagination: o("PolarisPaginationUtils").reduceFetchResult(i.pagination, n.fetch, n.posts, n.pageInfo),
                        postIds: c(i.postIds, n.posts)
                    }), a))
                })
            }
            case "SAVED_POSTS_ERRORED": {
                var l, s, u = (l = e.byUserId[n.userId]) != null ? l : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (s = {}, s[n.userId] = babelHelpers.extends({}, u, {
                        pagination: o("PolarisPaginationUtils").reduceFetchResult(u.pagination, n.fetch)
                    }), s))
                })
            }
            case "SAVED_LIST_COLLECTIONS_LOADING": {
                var m, b, L = (m = e.byUserId[n.userId]) != null ? m : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (b = {}, b[n.userId] = babelHelpers.extends({}, L, {
                        collections: d(L.collections, {
                            isFetching: !0
                        })
                    }), b))
                })
            }
            case "SAVED_LIST_COLLECTIONS_ERRORED": {
                var E, I, T = (E = e.byUserId[n.userId]) != null ? E : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (I = {}, I[n.userId] = babelHelpers.extends({}, T, {
                        collections: d(T.collections, {
                            isFetching: !1
                        })
                    }), I))
                })
            }
            case "SAVED_LIST_COLLECTIONS_UPDATED": {
                var D, x, $ = (D = e.byUserId[n.userId]) != null ? D : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (x = {}, x[n.userId] = babelHelpers.extends({}, $, {
                        collections: {
                            byCollectionId: v(e, n.userId, n.byCollectionId),
                            pagination: n.pagination
                        }
                    }), x))
                })
            }
            case "SAVED_COLLECTION_MEDIA_LOADING": {
                var P, N, M = (P = e.byUserId[n.userId]) != null ? P : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (N = {}, N[n.userId] = babelHelpers.extends({}, M, {
                        collections: h(M.collections, n.collectionId, {
                            isFetching: !0
                        })
                    }), N))
                })
            }
            case "SAVED_COLLECTION_MEDIA_ERRORED": {
                var w, A, F = (w = e.byUserId[n.userId]) != null ? w : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (A = {}, A[n.userId] = babelHelpers.extends({}, F, {
                        collections: h(F.collections, n.collectionId, {
                            isFetching: !1,
                            moreAvailable: !1
                        })
                    }), A))
                })
            }
            case "SAVED_COLLECTION_MEDIA_UPDATED": {
                var O, B, W = (O = e.byUserId[n.userId]) != null ? O : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (B = {}, B[n.userId] = babelHelpers.extends({}, W, {
                        collections: y(W.collections, n.collectionId, n.posts, n.pagination)
                    }), B))
                })
            }
            case "AUDIO_COLLECTION_DATA_UPDATED": {
                var q, U, V = (q = e.byUserId[n.userId]) != null ? q : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (U = {}, U[n.userId] = babelHelpers.extends({}, V, {
                        collections: C(V.collections, n.collectionId, n.audio, n.pagination)
                    }), U))
                })
            }
            case "SAVED_TABBED_COLLECTION_LOADING": {
                var H, G, z = (H = e.byUserId[n.userId]) != null ? H : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (G = {}, G[n.userId] = babelHelpers.extends({}, z, {
                        collections: h(z.collections, n.collectionId, {
                            isFetching: !0
                        })
                    }), G))
                })
            }
            case "SAVED_TABBED_COLLECTION_ERRORED": {
                var j, K, Q = (j = e.byUserId[n.userId]) != null ? j : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (K = {}, K[n.userId] = babelHelpers.extends({}, Q, {
                        collections: h(Q.collections, n.collectionId, {
                            isFetching: !1
                        })
                    }), K))
                })
            }
            case "SAVED_TABBED_COLLECTION_UPDATED": {
                var X, Y, J = (X = e.byUserId[n.userId]) != null ? X : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (Y = {}, Y[n.userId] = babelHelpers.extends({}, J, {
                        collections: S(J.collections, n.collection, {
                            isFetching: !1
                        })
                    }), Y))
                })
            }
            case "SAVED_COLLECTION_EDIT_PENDING": {
                var Z, ee, te = (Z = e.byUserId[n.userId]) != null ? Z : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (ee = {}, ee[n.userId] = babelHelpers.extends({}, te, {
                        collections: f(te.collections, n.collectionId, !0)
                    }), ee))
                })
            }
            case "SAVED_COLLECTION_EDIT_SUCCESS": {
                var ne, re, oe = (ne = e.byUserId[n.userId]) != null ? ne : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (re = {}, re[n.userId] = babelHelpers.extends({}, oe, {
                        collections: p(oe.collections, n.collection, n.postIdsToAdd, n.postIdsToRemove)
                    }), re))
                })
            }
            case "ADD_POST_TO_COLLECTION_SUCCEEDED": {
                var ae, ie, le = (ae = e.byUserId[n.userId]) != null ? ae : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (ie = {}, ie[n.userId] = babelHelpers.extends({}, le, {
                        collections: _(le.collections, n.collectionId, Array.from(n.postIds), [])
                    }), ie))
                })
            }
            case "SAVED_COLLECTION_EDIT_ERRORED": {
                var se, ue, ce = (se = e.byUserId[n.userId]) != null ? se : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (ue = {}, ue[n.userId] = babelHelpers.extends({}, ce, {
                        collections: f(ce.collections, n.collectionId, !1)
                    }), ue))
                })
            }
            case "CREATE_SAVED_COLLECTION_SUCCESS": {
                var de, me, pe = (de = e.byUserId[n.userId]) != null ? de : k;
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (me = {}, me[n.userId] = babelHelpers.extends({}, pe, {
                        collections: g(pe.collections, n.collection)
                    }), me))
                })
            }
            default:
                return e
        }
    }
    l.INITIAL_STATE = R, l.INITIAL_USER_POSTS_STATE = k, l.INITIAL_SAVED_COLLECTION_PAGINTATION_STATE = I, l.savedPostsReducer = T
}), 98)