__d("polarisSuggestedUserReducer", ["distinctArray", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e, t, n) {
        var r = t.reduce(function(e, t) {
            return e.includes(t) || e.push(t), e
        }, [].concat(e.ids));
        return {
            ids: r,
            viewerHasSuggestedUsersInFeed: n && n.fromFeed ? t.length > 0 : e.viewerHasSuggestedUsersInFeed
        }
    }
    var u = {
        dismissedAysfIds: [],
        followImpressionIds: [],
        hasMoreSuggestions: !1,
        ids: [],
        isLoadingSuggestions: !1,
        profileChainingFailures: {},
        profileChainingSuggestions: {},
        viewerHasFBConnect: !1,
        viewerHasSuggestedUsersInFeed: !1
    };

    function c(t, n) {
        var o, a, i;
        switch (t === void 0 && (t = u), n.type) {
            case "FEED_PAGE_LOADED_V2": {
                if (n.suggestedUserData == null) return babelHelpers.extends({}, t, {
                    viewerHasSuggestedUsersInFeed: !1
                });
                var l = n.suggestedUserData,
                    c = l.hasMoreSuggestions,
                    d = l.suggestedUsersList,
                    m = (d || []).map(function(e) {
                        return r("nullthrows")(e.user.id)
                    });
                return babelHelpers.extends({}, t, s(t, m, {
                    fromFeed: !0
                }), {
                    hasMoreSuggestions: c,
                    isLoadingSuggestions: !1
                })
            }
            case "SUL_LOADED_V2": {
                var p, _ = (n.suggestedUsersList || []).map(function(e) {
                    return r("nullthrows")(e.id)
                });
                return babelHelpers.extends({}, t, s(t, _, {
                    fromFeed: n.type === !1
                }), {
                    followImpressionIds: (p = n.followImpressionIds) != null ? p : [],
                    hasMoreSuggestions: n.hasMoreSuggestions,
                    isLoadingSuggestions: !1,
                    viewerHasFBConnect: !0
                })
            }
            case "SUL_FAILED":
                return babelHelpers.extends({}, t, {
                    isLoadingSuggestions: !1
                });
            case "SUL_REQUESTED":
                return babelHelpers.extends({}, t, {
                    isLoadingSuggestions: !0
                });
            case "PROFILE_PAGE_EXTRAS_REQUESTED":
                return n.configuration.chaining ? babelHelpers.extends({}, t, {
                    profileChainingFailures: babelHelpers.extends({}, t.profileChainingFailures, (o = {}, o[n.userId] = !1, o)),
                    profileChainingSuggestions: babelHelpers.extends({}, t.profileChainingSuggestions, (a = {}, a[n.userId] = null, a))
                }) : t;
            case "PROFILE_PAGE_EXTRAS_FAILED":
                return n.configuration.chaining ? babelHelpers.extends({}, t, {
                    profileChainingFailures: babelHelpers.extends({}, t.profileChainingFailures, (i = {}, i[n.userId] = !0, i))
                }) : t;
            case "PROFILE_PAGE_EXTRAS_LOADED": {
                var f;
                return babelHelpers.extends({}, t, {
                    profileChainingSuggestions: n.configuration.chaining ? babelHelpers.extends({}, t.profileChainingSuggestions, (f = {}, f[n.userId] = (n.chainingUsers || []).map(function(e) {
                        return r("nullthrows")(e.id)
                    }), f)) : t.profileChainingSuggestions
                })
            }
            case "FEED_AYSF_DISMISSED_SUGGESTION": {
                var g = n.dismissedId;
                return babelHelpers.extends({}, t, {
                    dismissedAysfIds: (e || (e = r("distinctArray")))([].concat(t.dismissedAysfIds, [g]))
                })
            }
            default:
                return t
        }
    }
    l.INITIAL_STATE = u, l.suggestedUserReducer = c
}), 98)