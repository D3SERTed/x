__d("polarisRelatedProfileReducer", ["nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        relatedProfileSuggestions: {}
    };

    function s(e, t, n) {
        var o;
        return t != null && n ? babelHelpers.extends({}, e.relatedProfileSuggestions, (o = {}, o[t] = n.map(function(e) {
            var t;
            return r("nullthrows")((t = e.id) != null ? t : e.pk)
        }), o)) : e.relatedProfileSuggestions
    }

    function u(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "POST_PAGE_LOADED": {
                var r, o;
                return babelHelpers.extends({}, t, {
                    relatedProfileSuggestions: s(t, (r = n.postData.owner) == null ? void 0 : r.id, (((o = n.postData) == null || (o = o.edge_related_profiles) == null ? void 0 : o.edges) || []).map(function(e) {
                        return e.node
                    }))
                })
            }
            case "PROFILE_PAGE_LOADED": {
                var a;
                return babelHelpers.extends({}, t, {
                    relatedProfileSuggestions: s(t, n.user.id, (((a = n.user.edge_related_profiles) == null ? void 0 : a.edges) || []).map(function(e) {
                        return e.node
                    }))
                })
            }
            case "AYML_FOLLOW_CHAINING_LIST_LOADED":
                return babelHelpers.extends({}, t, {
                    relatedProfileSuggestions: s(t, n.userID, n.users)
                });
            case "RELATED_PROFILES_UPDATED_GQL":
                return babelHelpers.extends({}, t, {
                    relatedProfileSuggestions: s(t, n.userID, (n.profiles || []).map(function(e) {
                        return e.node
                    }))
                });
            case "RELATED_PROFILE_DISMISSED_SUGGESTION": {
                var i, l = n.dismissedId,
                    u = n.targetId,
                    c = t.relatedProfileSuggestions[u];
                return babelHelpers.extends({}, t, {
                    relatedProfileSuggestions: babelHelpers.extends({}, t.relatedProfileSuggestions, (i = {}, i[u] = c == null ? void 0 : c.filter(function(e) {
                        return e !== l
                    }), i))
                })
            }
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.relatedProfileReducer = u
}), 98)