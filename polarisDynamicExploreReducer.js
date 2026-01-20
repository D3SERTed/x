__d("polarisDynamicExploreReducer", ["PolarisDynamicExploreGridPositionUtils", "PolarisDynamicExploreMediaHelpers", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        cursor: "0",
        isLoading: !1,
        moreAvailable: !0
    };

    function s() {
        return {
            clusters: [],
            isNonPersonalizedExplore: !1,
            keywordExploreGrid: {},
            overlayInfo: null,
            pagination: {
                nonpersonalized: e,
                personalized: e
            },
            sectionalItems: {
                nonpersonalized: [],
                personalized: []
            },
            serp: {
                accounts: {},
                audio: {},
                places: {},
                tags: {},
                top: {}
            }
        }
    }

    function u(e) {
        var t = babelHelpers.extends({}, e),
            n = t.layout_content,
            r = n.fill_items,
            a = n.primary_item,
            i = o("PolarisDynamicExploreMediaHelpers").getGridItemPlacement(e.layout_type),
            l = i.position,
            s = i.size;
        if (a != null) {
            var u = o("PolarisDynamicExploreGridPositionUtils").getPrimaryItemPosition(l, s, e.row),
                c = u.column,
                d = u.row;
            t.layout_content.primary_item = babelHelpers.extends({}, a, {
                column: c,
                row: d
            })
        }
        return t.layout_content.fill_items = r.map(function(t, n) {
            var r = o("PolarisDynamicExploreGridPositionUtils").getFillItemPosition(n, l, s, e.row),
                a = r.column,
                i = r.row;
            return babelHelpers.extends({}, t, {
                column: a,
                row: i
            })
        }), t
    }

    function c(e, t) {
        return t.length === 0 ? e : t.reduce(function(e, t) {
            var n = 0;
            if (e.length !== 0) {
                var r = e[e.length - 1];
                n = r.row + o("PolarisDynamicExploreGridPositionUtils").getNumRowsInSection(r)
            }
            return [].concat(e, [u(babelHelpers.extends({}, t, {
                row: n
            }))])
        }, e)
    }

    function d(e, t) {
        return e.length === 0 ? t : e
    }

    function m(e, t, n, r, o, a, i) {
        var l, s, u = t[e],
            d = (l = u == null ? void 0 : u.sectionalItems) != null ? l : [],
            m = c(d, n);
        return babelHelpers.extends({}, t, (s = {}, s[e] = babelHelpers.extends({}, u, {
            informModule: o,
            name: i,
            pagination: a,
            refinements: r,
            sectionalItems: m
        }), s))
    }

    function p(e, t, n) {
        var r, o, a, i = t[e],
            l = i == null ? void 0 : i.pagination,
            s = {
                cursor: (r = l == null ? void 0 : l.cursor) != null ? r : "",
                isLoading: n,
                moreAvailable: (o = l == null ? void 0 : l.moreAvailable) != null ? o : !1,
                rankToken: l == null ? void 0 : l.rankToken
            };
        return babelHelpers.extends({}, t, (a = {}, a[e] = babelHelpers.extends({}, i, {
            pagination: s
        }), a))
    }

    function _(e, t) {
        switch (e === void 0 && (e = s()), t.type) {
            case "DYNAMIC_EXPLORE_GRID_LOADED":
                return t.isNonPersonalizedExplore ? babelHelpers.extends({}, e, {
                    overlayInfo: t.overlayInfo,
                    pagination: {
                        nonpersonalized: t.pagination,
                        personalized: e.pagination.personalized
                    },
                    sectionalItems: {
                        nonpersonalized: c(e.sectionalItems.nonpersonalized, t.sectionalItems),
                        personalized: e.sectionalItems.personalized
                    }
                }) : babelHelpers.extends({}, e, {
                    clusters: d(e.clusters, t.clusters),
                    overlayInfo: t.overlayInfo,
                    pagination: {
                        nonpersonalized: e.pagination.nonpersonalized,
                        personalized: t.pagination
                    },
                    sectionalItems: {
                        nonpersonalized: e.sectionalItems.nonpersonalized,
                        personalized: c(e.sectionalItems.personalized, t.sectionalItems)
                    }
                });
            case "DYNAMIC_EXPLORE_GRID_RELAY_SYNC":
                return r("vulture")("2s3p9dJuveiRKdk8Er9twhzcXek="), t.isNonPersonalizedExplore ? babelHelpers.extends({}, e, {
                    pagination: {
                        nonpersonalized: t.pagination,
                        personalized: e.pagination.personalized
                    },
                    sectionalItems: {
                        nonpersonalized: c([], t.sectionalItems),
                        personalized: e.sectionalItems.personalized
                    }
                }) : babelHelpers.extends({}, e, {
                    pagination: {
                        nonpersonalized: e.pagination.nonpersonalized,
                        personalized: t.pagination
                    },
                    sectionalItems: {
                        nonpersonalized: e.sectionalItems.nonpersonalized,
                        personalized: c([], t.sectionalItems)
                    }
                });
            case "KEYWORD_EXPLORE_GRID_LOADING":
                return babelHelpers.extends({}, e, {
                    keywordExploreGrid: p(t.keywordQuery, e.keywordExploreGrid, !0)
                });
            case "DYNAMIC_EXPLORE_GRID_LOADING":
                return babelHelpers.extends({}, e, {
                    isNonPersonalizedExplore: t.isNonPersonalizedExplore,
                    pagination: {
                        nonpersonalized: t.isNonPersonalizedExplore ? babelHelpers.extends({}, e.pagination.nonpersonalized, {
                            isLoading: !0
                        }) : e.pagination.nonpersonalized,
                        personalized: t.isNonPersonalizedExplore ? e.pagination.personalized : babelHelpers.extends({}, e.pagination.personalized, {
                            isLoading: !0
                        })
                    }
                });
            case "KEYWORD_EXPLORE_GRID_LOAD_FAILED":
                return babelHelpers.extends({}, e, {
                    keywordExploreGrid: p(t.keywordQuery, e.keywordExploreGrid, !1)
                });
            case "DYNAMIC_EXPLORE_GRID_LOAD_FAILED":
                return babelHelpers.extends({}, e, {
                    pagination: {
                        nonpersonalized: e.isNonPersonalizedExplore ? babelHelpers.extends({}, e.pagination.nonpersonalized, {
                            isLoading: !1
                        }) : e.pagination.nonpersonalized,
                        personalized: e.isNonPersonalizedExplore ? babelHelpers.extends({}, e.pagination.personalized, {
                            isLoading: !1
                        }) : e.pagination.personalized
                    }
                });
            case "KEYWORD_EXPLORE_GRID_LOADED":
                return babelHelpers.extends({}, e, {
                    keywordExploreGrid: m(t.keywordQuery, e.keywordExploreGrid, t.keywordSectionalItems, t.keywordRefinements, t.informModule, t.pagination, t.name)
                });
            case "KEYWORD_ID_UPDATED": {
                var n, o = e.keywordExploreGrid[t.keywordQuery];
                return babelHelpers.extends({}, e, {
                    keywordExploreGrid: babelHelpers.extends({}, e.keywordExploreGrid, (n = {}, n[t.keywordQuery] = babelHelpers.extends({}, o, {
                        id: t.keywordId
                    }), n))
                })
            }
            case "NON_PERSONALIZED_EXPLORE":
                return babelHelpers.extends({}, e, {
                    isNonPersonalizedExplore: t.isNonPersonalizedExplore
                });
            default:
                return e
        }
    }
    l.getInitialState = s, l.dynamicExploreReducer = _
}), 98)