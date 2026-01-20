__d("polarisNormalizeLiveUsers", ["normalizr"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("users", {}, {
        idAttribute: function(t) {
            return t.id || String(t.pk)
        },
        processStrategy: function(t) {
            var e = babelHelpers.extends({}, t, {
                id: t.id || String(t.pk)
            });
            return delete e.pk, e
        }
    });
    l.userSchema = e
}), 98)