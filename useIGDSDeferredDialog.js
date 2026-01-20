__d("useIGDSDeferredDialog", ["CometDialogContext", "CometSuspendedDialogImpl.react", "IGDSDialogPlaceholder.react", "deferredLoadComponent", "react", "react-compiler-runtime", "tracePolicyFromResource"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = e || (e = r("react")),
        d = u.useCallback,
        m = u.useContext,
        p = function(t) {
            return c.jsx(r("IGDSDialogPlaceholder.react"), {
                fixedHeight: !0,
                fixedWidth: !0,
                onClose: t
            })
        };

    function _(e, t) {
        var n = o("react-compiler-runtime").c(4),
            a = m(r("CometDialogContext")),
            i;
        return n[0] !== a || n[1] !== e || n[2] !== t ? (i = function(o, i) {
            var n = r("deferredLoadComponent")(e);
            a(r("CometSuspendedDialogImpl.react"), {
                dialog: n,
                dialogProps: babelHelpers.extends({}, o, {
                    loadImmediately: !0
                }),
                fallback: t != null ? t : p
            }, {
                loadType: "deferred",
                tracePolicy: r("tracePolicyFromResource")("igds.modal", e)
            }, i)
        }, n[0] = a, n[1] = e, n[2] = t, n[3] = i) : i = n[3], i
    }
    l.default = _
}), 98)