__d("useBaseLazyDialog", ["CometDialogContext", "CometSuspendedDialogImpl.react", "lazyLoadComponent", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext;

    function d(e, t, n, o) {
        var a, i = c(r("CometDialogContext")),
            l = o == null ? void 0 : o.baseModalProps,
            s = u(function(a, s, u) {
                var c, d = r("lazyLoadComponent")(e);
                i(r("CometSuspendedDialogImpl.react"), {
                    animateReveal: (o == null || (c = o.baseModalProps) == null ? void 0 : c.unstable_animateEnter) === !0,
                    dialog: d,
                    dialogProps: a,
                    fallback: t
                }, {
                    loadType: "lazy",
                    traceAPIAddOn: o == null ? void 0 : o.traceAPIAddOn,
                    tracePolicy: n
                }, s, {
                    baseModalProps: l,
                    replaceCurrentDialog: u
                })
            }, [i, l, e, t, o == null || (a = o.baseModalProps) == null ? void 0 : a.unstable_animateEnter, o == null ? void 0 : o.traceAPIAddOn, n]),
            d = u(function() {
                e.preload()
            }, [e]);
        return [s, d]
    }
    l.default = d
}), 98)