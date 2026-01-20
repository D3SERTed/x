__d("polarisClipsReducer", ["PolarisClipsState"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        switch (e === void 0 && (e = o("PolarisClipsState").INITIAL_STATE), t.type) {
            case "CLIPS_LOADED": {
                var n, r = t.clips,
                    a = t.pagingInfo,
                    i = t.userId,
                    l = e.byUserId[i];
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (n = {}, n[i] = babelHelpers.extends({}, l, {
                        clips: l != null && l.clips ? l.clips.concat(r) : Array.from(r),
                        pagingInfo: babelHelpers.extends({}, l == null ? void 0 : l.pagingInfo, {
                            cursor: a.max_id,
                            isFetching: !1,
                            moreAvailable: a.more_available
                        })
                    }), n))
                })
            }
            case "CLIPS_LOADING": {
                var s, u = t.userId,
                    c = e.byUserId[u];
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (s = {}, s[u] = babelHelpers.extends({}, c, {
                        pagingInfo: babelHelpers.extends({}, c == null ? void 0 : c.pagingInfo, {
                            isFetching: !0
                        })
                    }), s))
                })
            }
            case "CLIPS_LOADING_ERROR": {
                var d, m = t.userId,
                    p = e.byUserId[m];
                return babelHelpers.extends({}, e, {
                    byUserId: babelHelpers.extends({}, e.byUserId, (d = {}, d[m] = babelHelpers.extends({}, p, {
                        pagingInfo: babelHelpers.extends({}, p == null ? void 0 : p.pagingInfo, {
                            isFetching: !1
                        })
                    }), d))
                })
            }
            case "CLIPS_AUDIO_PAGE_LOADED": {
                var _, f = t.audioId,
                    g = t.clips,
                    h = t.formattedMediaCount,
                    y = t.isBookmarked,
                    C = t.isInitialLoad,
                    b = t.isMusicPageRestricted,
                    v = t.metadata,
                    S = t.musicPageRestrictedContext,
                    R = t.pagingInfo;
                if (C) {
                    var L, E = e.byAudioId[f];
                    return babelHelpers.extends({}, e, {
                        byAudioId: babelHelpers.extends({}, e.byAudioId, (L = {}, L[f] = babelHelpers.extends({}, E, {
                            bookmarkInfo: babelHelpers.extends({}, E == null ? void 0 : E.bookmarkInfo, {
                                isBookmarked: y
                            }),
                            clips: Array.from(g),
                            formattedMediaCount: h,
                            isMusicPageRestricted: b,
                            metadata: v,
                            musicPageRestrictedContext: S,
                            pagingInfo: babelHelpers.extends({}, E == null ? void 0 : E.pagingInfo, {
                                cursor: R.max_id,
                                isFetching: !1,
                                moreAvailable: R.more_available
                            })
                        }), L))
                    })
                }
                var k = g && g.length === 0,
                    I = e.byAudioId[f];
                return babelHelpers.extends({}, e, {
                    byAudioId: babelHelpers.extends({}, e.byAudioId, (_ = {}, _[f] = babelHelpers.extends({}, I, {
                        clips: I != null && I.clips ? I.clips.concat(g) : Array.from(g),
                        isLastFetchedClipsEmpty: k,
                        pagingInfo: babelHelpers.extends({}, I == null ? void 0 : I.pagingInfo, {
                            cursor: R.max_id,
                            isFetching: !1,
                            moreAvailable: R.more_available
                        }),
                        shouldDisableFetching: (I == null ? void 0 : I.isLastFetchedClipsEmpty) === !0 && k
                    }), _))
                })
            }
            case "CLIPS_AUDIO_PAGE_LOADING": {
                var T, D = t.audioId,
                    x = e.byAudioId[D];
                return babelHelpers.extends({}, e, {
                    byAudioId: babelHelpers.extends({}, e.byAudioId, (T = {}, T[D] = babelHelpers.extends({}, x, {
                        pagingInfo: babelHelpers.extends({}, x == null ? void 0 : x.pagingInfo, {
                            isFetching: !0
                        })
                    }), T))
                })
            }
            case "CLIPS_AUDIO_PAGE_LOADING_ERROR": {
                var $, P = t.audioId,
                    N = e.byAudioId[P];
                return babelHelpers.extends({}, e, {
                    byAudioId: babelHelpers.extends({}, e.byAudioId, ($ = {}, $[P] = babelHelpers.extends({}, N, {
                        pagingInfo: babelHelpers.extends({}, N == null ? void 0 : N.pagingInfo, {
                            isFetching: !1
                        })
                    }), $))
                })
            }
            case "CLIPS_AUDIO_PAGE_AUDIO_PLAYER_IS_PLAYING": {
                var M = t.isPlaying;
                return babelHelpers.extends({}, e, {
                    isAudioPlayerPlaying: M
                })
            }
            case "CLIPS_AUDIO_PAGE_BOOKMARK_LOADING": {
                var w, A = t.audioId,
                    F = e.byAudioId[A];
                return babelHelpers.extends({}, e, {
                    byAudioId: babelHelpers.extends({}, e.byAudioId, (w = {}, w[A] = babelHelpers.extends({}, F, {
                        bookmarkInfo: babelHelpers.extends({}, F == null ? void 0 : F.bookmarkInfo, {
                            bookmarkError: !1,
                            isUpdatingBookmark: !0
                        })
                    }), w))
                })
            }
            case "CLIPS_AUDIO_PAGE_BOOKMARK_SUCCESS": {
                var O, B = t.audioId,
                    W = t.isBookmarked,
                    q = e.byAudioId[B];
                return babelHelpers.extends({}, e, {
                    byAudioId: babelHelpers.extends({}, e.byAudioId, (O = {}, O[B] = babelHelpers.extends({}, q, {
                        bookmarkInfo: babelHelpers.extends({}, q == null ? void 0 : q.bookmarkInfo, {
                            bookmarkError: !1,
                            isBookmarked: W,
                            isUpdatingBookmark: !1
                        })
                    }), O))
                })
            }
            case "CLIPS_AUDIO_PAGE_BOOKMARK_ERROR": {
                var U, V = t.audioId,
                    H = t.isBookmarked,
                    G = e.byAudioId[V];
                return babelHelpers.extends({}, e, {
                    byAudioId: babelHelpers.extends({}, e.byAudioId, (U = {}, U[V] = babelHelpers.extends({}, G, {
                        bookmarkInfo: babelHelpers.extends({}, G == null ? void 0 : G.bookmarkInfo, {
                            bookmarkError: !0,
                            isBookmarked: H,
                            isUpdatingBookmark: !1
                        })
                    }), U))
                })
            }
            case "CLIPS_EFFECT_PAGE_LOADED": {
                var z, j, K, Q, X, Y = t.clips,
                    J = t.effectId,
                    Z = t.effectPageRestrictedContext,
                    ee = t.formattedMediaCount,
                    te = t.isEffectPageRestricted,
                    ne = t.metadata,
                    re = t.pagingInfo,
                    oe = Y && Y.length === 0,
                    ae = e.byEffectId[J];
                return babelHelpers.extends({}, e, {
                    byEffectId: babelHelpers.extends({}, e.byEffectId, (X = {}, X[J] = babelHelpers.extends({}, ae, {
                        clips: ae != null && ae.clips ? ae.clips.concat(Y) : Array.from(Y),
                        effectPageRestrictedContext: (z = ae == null ? void 0 : ae.effectPageRestrictedContext) != null ? z : Z,
                        formattedMediaCount: (j = ae == null ? void 0 : ae.formattedMediaCount) != null ? j : ee,
                        isEffectPageRestricted: (K = ae == null ? void 0 : ae.isEffectPageRestricted) != null ? K : te,
                        isLastFetchedClipsEmpty: oe,
                        metadata: (Q = ae == null ? void 0 : ae.metadata) != null ? Q : ne,
                        pagingInfo: babelHelpers.extends({}, ae == null ? void 0 : ae.pagingInfo, {
                            cursor: re.max_id,
                            isFetching: !1,
                            moreAvailable: re.more_available
                        }),
                        shouldDisableFetching: (ae == null ? void 0 : ae.isLastFetchedClipsEmpty) === !0 && oe
                    }), X))
                })
            }
            case "CLIPS_EFFECT_PAGE_LOADING": {
                var ie, le = t.effectId,
                    se = e.byEffectId[le];
                return babelHelpers.extends({}, e, {
                    byEffectId: babelHelpers.extends({}, e.byEffectId, (ie = {}, ie[le] = babelHelpers.extends({}, se, {
                        pagingInfo: babelHelpers.extends({}, se == null ? void 0 : se.pagingInfo, {
                            isFetching: !0
                        })
                    }), ie))
                })
            }
            case "CLIPS_EFFECT_PAGE_LOADING_ERROR": {
                var ue, ce = t.effectId,
                    de = e.byEffectId[ce];
                return babelHelpers.extends({}, e, {
                    byEffectId: babelHelpers.extends({}, e.byEffectId, (ue = {}, ue[ce] = babelHelpers.extends({}, de, {
                        pagingInfo: babelHelpers.extends({}, de == null ? void 0 : de.pagingInfo, {
                            isFetching: !1
                        })
                    }), ue))
                })
            }
            default:
                return e
        }
    }
    l.default = e
}), 98)