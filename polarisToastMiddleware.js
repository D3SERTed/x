__d("polarisToastMiddleware", ["PolarisEventLoop", "PolarisSnackbarConstants", "PolarisToastActions"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = null;

    function s(t) {
        return function(n) {
            return (function(a) {
                if (typeof a == "function" || !a.toast) return n(a);
                r("PolarisEventLoop").clearTimeout(e);
                var i = a.toast,
                    l = i,
                    s = l.actionHandler,
                    u = l.noExpire,
                    c = l.onSelfDismiss;
                return (u !== !0 || !s) && (e = r("PolarisEventLoop").setTimeout(function() {
                    t.dispatch(o("PolarisToastActions").dismissToast()), c == null || c()
                }, o("PolarisSnackbarConstants").SNACKBAR_EXPIRE_DELAY)), s && (i = babelHelpers.extends({}, i, {
                    actionHandler: function() {
                        t.dispatch(o("PolarisToastActions").dismissToast()), r("PolarisEventLoop").clearTimeout(e), s()
                    }
                })), n(babelHelpers.extends({}, a, {
                    toast: i
                }))
            })
        }
    }
    l.default = s
}), 98)