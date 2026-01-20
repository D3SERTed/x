__d("polarisSearchSelectors", ["FBLogger", "PolarisSearchConstants", "polarisGetSubtitleFromUserData", "reselect"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e) {
        return e.search.content[e.search.currentSearchTab]
    }
    var u = (e = o("reselect")).createSelector(function(e) {
            return s(e).results
        }, function(e) {
            return e.map(function(e) {
                return e.type === o("PolarisSearchConstants").USER_RESULT ? babelHelpers.extends({}, e, {
                    subtitle: _(e)
                }) : e
            })
        }),
        c = e.createSelector(function(e) {
            return e.search.recent
        }, function(e) {
            return p(e, {
                user: function(t) {
                    return babelHelpers.extends({}, t, {
                        subtitle: _(t)
                    })
                }
            })
        }),
        d = e.createSelector(function(e) {
            return e.search.suggested
        }, function(e) {
            return p(e, {
                user: function(t) {
                    return babelHelpers.extends({}, t, {
                        subtitle: t.fullName
                    })
                }
            })
        }),
        m = e.createSelector(function(e) {
            return e.search.nullStateSections
        }, function(e) {
            return e.map(function(e) {
                return babelHelpers.extends({}, e, {
                    items: p(e.items, {
                        user: function(t) {
                            return babelHelpers.extends({}, t, {
                                subtitle: t.fullName
                            })
                        }
                    })
                })
            })
        });

    function p(e, t) {
        return e.map(function(e) {
            var n = t.hashtag,
                a = t.informModule,
                i = t.keyword,
                l = t.place,
                s = t.user;
            switch (e.type) {
                case o("PolarisSearchConstants").HASHTAG_RESULT:
                    return n ? n(e) : e;
                case o("PolarisSearchConstants").PLACE_RESULT:
                    return l ? l(e) : e;
                case o("PolarisSearchConstants").USER_RESULT:
                    return s ? s(e) : e;
                case o("PolarisSearchConstants").KEYWORD_RESULT:
                    return i ? i(e) : e;
                case o("PolarisSearchConstants").INFORM_MODULE_RESULT:
                    return a ? a(e) : e;
                default:
                    return r("FBLogger")("ig_web").mustfix("Invalid result type: %s", e.type), e
            }
        })
    }

    function _(e) {
        var t = e.fullName,
            n = e.searchSocialContext,
            o = e.unseenPostsCount,
            a = r("polarisGetSubtitleFromUserData")(n, o);
        return [t, a].filter(function(e) {
            return e != null && e.toString().length > 0
        }).join(" " + String.fromCodePoint(8226) + " ")
    }

    function f(e) {
        return e.search.pendingQuery
    }
    l.getCurrentSearchContent = s, l.getSearchResults = u, l.getRecentSearchResults = c, l.getSearchSuggestions = d, l.getNullStateSections = m, l.selectPendingQuery = f
}), 98)