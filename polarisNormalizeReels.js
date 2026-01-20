__d("polarisNormalizeReels", ["normalizr", "polarisNormalizeMediaDicts", "polarisNormalizeUserDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("reelDicts", {
        items: [o("polarisNormalizeMediaDicts").mediaDictSchema],
        user: o("polarisNormalizeUserDicts").userDictSchema
    }, {
        idAttribute: function(t) {
            return String(t.id)
        },
        processStrategy: function(t) {
            return babelHelpers.extends({}, t, {
                id: String(t.id)
            })
        }
    });

    function s(t) {
        return o("normalizr").normalize(t, [e])
    }
    l.reelSchema = e, l.normalizeReels = s
}), 98)