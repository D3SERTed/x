__d("polarisNormalizeBloksNetego", ["normalizr"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("bloksNetego", {}, {
        processStrategy: function(t) {
            try {
                var e;
                return babelHelpers.extends({}, t, {
                    payload: ((e = t.layout) == null ? void 0 : e.bloks_payload) != null ? JSON.stringify(t.layout.bloks_payload) : null
                })
            } catch (e) {
                return t
            }
        }
    });
    l.bloksNetegoSchema = e
}), 98)