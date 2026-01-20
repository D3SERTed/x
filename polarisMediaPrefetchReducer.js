__d("polarisMediaPrefetchReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        isEnabledForView: {}
    };

    function l(t, n) {
        var r;
        switch (t === void 0 && (t = e), n.type) {
            case "START_MEDIA_PREFETCH":
                return babelHelpers.extends({}, t, {
                    isEnabledForView: babelHelpers.extends({}, t.isEnabledForView, (r = {}, r[n.viewKey] = !0, r))
                });
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.mediaPrefetchReducer = l
}), 66)