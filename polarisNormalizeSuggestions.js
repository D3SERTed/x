__d("polarisNormalizeSuggestions", ["normalizr", "polarisNormalizeMediaDicts", "polarisNormalizeUserDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("suggestions", {
        media_infos: [o("polarisNormalizeMediaDicts").mediaDictSchema],
        user: o("polarisNormalizeUserDicts").userDictSchema
    }, {
        idAttribute: function(t) {
            return String(t.user.pk)
        },
        processStrategy: function(t) {
            var e, n, r = ((e = t.media_infos) != null ? e : []).map(function(e) {
                    return babelHelpers.extends({}, e, {
                        user: t.user
                    })
                }),
                o = babelHelpers.extends({}, t.user, {
                    social_context: (n = t.user.social_context) != null ? n : t.social_context
                });
            return babelHelpers.extends({}, t, {
                media_infos: r,
                user: o
            })
        }
    });

    function s(t) {
        return o("normalizr").normalize(t, [e])
    }
    l.normalizeSuggestions = s
}), 98)