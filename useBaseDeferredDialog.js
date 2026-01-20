__d("useBaseDeferredDialog", ["CometDialogContext", "CometSuspendedDialogImpl.react", "deferredLoadComponent", "react", "tracePolicyFromResource"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext;

    function d(e, t, n) {
        var o = c(r("CometDialogContext")),
            a = n == null ? void 0 : n.baseModalProps;
        return u(function(n, i, l) {
            var s = r("deferredLoadComponent")(e);
            o(r("CometSuspendedDialogImpl.react"), {
                animateReveal: (a == null ? void 0 : a.unstable_animateEnter) === !0,
                dialog: s,
                dialogProps: babelHelpers.extends({}, n, {
                    loadImmediately: !0
                }),
                fallback: t
            }, {
                loadType: "deferred",
                tracePolicy: r("tracePolicyFromResource")("comet.dialog", e)
            }, i, {
                baseModalProps: a,
                replaceCurrentDialog: l
            })
        }, [o, a, e, t])
    }
    l.default = d
}), 98)