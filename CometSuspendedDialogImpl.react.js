__d("CometSuspendedDialogImpl.react", ["CometPlaceholder.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.unstable_ViewTransition;

    function c(e) {
        var t = e.animateReveal,
            n = t === void 0 ? !1 : t,
            o = e.dialog,
            a = e.dialogProps,
            l = e.fallback,
            c = e.onClose,
            d = e.onHide,
            m = s.jsx(r("CometPlaceholder.react"), {
                fallback: l(c),
                name: i.id,
                children: s.jsx(o, babelHelpers.extends({}, a, {
                    onClose: c,
                    onHide: d
                }))
            });
        return n ? s.jsx(u, {
            children: m
        }) : m
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)