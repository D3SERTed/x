__d("polarisNormalizeActivityFeedItem", ["justknobx", "normalizr"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("normalizr")).schema.Entity("items", {}, {
        idAttribute: function(t) {
            return t.pk
        },
        mergeStrategy: r("justknobx")._("3009") ? function(e, t) {
            if (e.pk === t.pk) return e.args.timestamp != null && t.args.timestamp != null ? e.args.timestamp > t.args.timestamp ? e : t : babelHelpers.extends({}, e, t)
        } : void 0
    });

    function s(t) {
        return o("normalizr").normalize(t, [e])
    }
    l.default = s
}), 98)