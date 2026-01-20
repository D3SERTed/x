__d("BaseDialogTitle.react", ["BaseDialogLabelIDProvider", "BasePlaceholderContext", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = e.asBox,
            n = t === void 0 ? !1 : t,
            a = e.children,
            i = o("BaseDialogLabelIDProvider").useDialogHeaderID(),
            l = u(r("BasePlaceholderContext")),
            c = l === !0 ? null : i;
        return n ? s.jsx(o("react-strict-dom").html.div, {
            id: c,
            children: a
        }) : s.jsx(o("react-strict-dom").html.span, {
            id: c,
            children: a
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)