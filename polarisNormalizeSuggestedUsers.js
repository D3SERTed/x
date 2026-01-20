__d("polarisNormalizeSuggestedUsers", ["normalizr", "polarisFilterUnsupportedNativeFeedItems", "polarisNormalizeUserDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n;
        return babelHelpers.extends({}, e, {
            friendship_status: babelHelpers.extends({}, e.friendship_status || {}, {
                following: !1
            }),
            social_context: (n = e.social_context) != null ? n : t
        })
    }
    var s = new(o("normalizr")).schema.Entity("suggestedUsers", {
        suggestions: [{
            user: o("polarisNormalizeUserDicts").userDictSchema
        }]
    }, {
        processStrategy: function(n) {
            var t = [];
            n[o("polarisFilterUnsupportedNativeFeedItems").SupportedSuggestedUserTypes.SUGGESTIONS] && (t = n[o("polarisFilterUnsupportedNativeFeedItems").SupportedSuggestedUserTypes.SUGGESTIONS].filter(function(e) {
                return e.user != null
            }).map(function(t) {
                return babelHelpers.extends({}, t, {
                    user: e(t.user, t.social_context)
                })
            })), n[o("polarisFilterUnsupportedNativeFeedItems").SupportedSuggestedUserTypes.SUGGESTION_CARDS] && (t = n[o("polarisFilterUnsupportedNativeFeedItems").SupportedSuggestedUserTypes.SUGGESTION_CARDS].filter(function(e) {
                var t;
                return ((t = e.user_card) == null ? void 0 : t.user) != null
            }).map(function(t) {
                return babelHelpers.extends({}, t.user_card, {
                    user: e(t.user_card.user, t.social_context)
                })
            }));
            var r = t.map(function(e) {
                return e.user.pk
            });
            return babelHelpers.extends({}, n, {
                suggestions: t,
                userIds: r
            })
        }
    });
    l.suggestedUsersSchema = s
}), 98)