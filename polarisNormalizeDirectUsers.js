__d("polarisNormalizeDirectUsers", ["normalizr"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("users", {}, {
        idAttribute: function(t) {
            return t.id || t.pk_id || String(t.pk)
        },
        processStrategy: function(t) {
            var e = babelHelpers.extends({}, t, {
                id: t.id || t.pk_id || String(t.pk)
            });
            return delete e.pk, e
        }
    });

    function s(t) {
        return o("normalizr").normalize(t, [e])
    }
    l.userSchema = e, l.normalizeDirectUsers = s
}), 98)