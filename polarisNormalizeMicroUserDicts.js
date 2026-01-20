__d("polarisNormalizeMicroUserDicts", ["normalizr", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("userDicts", {}, {
        idAttribute: function(t) {
            return String(t.pk)
        },
        processStrategy: function(t) {
            return babelHelpers.extends({}, t, {
                id: String(r("nullthrows")(t.pk))
            })
        }
    });

    function s(t) {
        return o("normalizr").normalize(t, [e])
    }
    l.microUserDictSchema = e, l.normalizeMicroUserDicts = s
}), 98)