__d("polarisToastReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        didPersistOnce: !1,
        toast: null
    };

    function l(t, n) {
        if (t === void 0 && (t = e), n.toast != null) {
            var r = n.toast;
            return babelHelpers.extends({}, t, {
                didPersistOnce: !1,
                toast: r
            })
        }
        var o = t.toast && t.toast.persistOnNavigate === !0 && !t.didPersistOnce;
        return n.type === "NAVIGATION_LOCATION_CHANGED" && o === !0 ? babelHelpers.extends({}, t, {
            didPersistOnce: !0
        }) : n.type === "DISMISS_TOAST" || n.type === "NAVIGATION_LOCATION_CHANGED" ? e : t
    }
    i.INITIAL_STATE = e, i.toastReducer = l
}), 66)