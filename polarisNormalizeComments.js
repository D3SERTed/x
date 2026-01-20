__d("polarisNormalizeComments", ["normalizr", "polarisNormalizeMicroUserDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("commentDicts", {
        user: o("polarisNormalizeMicroUserDicts").microUserDictSchema
    }, {
        idAttribute: function(t) {
            return String(t.pk)
        }
    });
    e.define({
        preview_child_comments: [e]
    });

    function s(t) {
        var n = o("normalizr").normalize(t, [e]);
        return {
            entities: n.entities
        }
    }
    l.commentSchema = e, l.normalizeComments = s
}), 98)