__d("polarisTransformSuggestionEntities", ["PolarisPostModel", "PolarisUserModel", "polarisTransformEntities"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return t.map(function(t) {
            return e[t]
        })
    }

    function s(e, t) {
        return t.map(function(t) {
            return e[t]
        })
    }

    function u(t) {
        var n, o, a, i = t.entities;
        return {
            followImpressionIds: s(r("polarisTransformEntities")((n = i.suggestions) != null ? n : {}, function(e) {
                return e.uuid
            }), t.result),
            posts: r("polarisTransformEntities")((o = i.mediaDicts) != null ? o : {}, function(e) {
                return r("PolarisPostModel").fromNativeResponse(e).toReduxStore()
            }),
            suggestions: e(r("polarisTransformEntities")((a = i.userDicts) != null ? a : {}, function(e) {
                return r("PolarisUserModel").fromNativeResponse(e).toReduxStore()
            }), t.result)
        }
    }
    l.default = u
}), 98)