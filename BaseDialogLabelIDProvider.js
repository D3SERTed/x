__d("BaseDialogLabelIDProvider", ["HiddenSubtreeContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useId,
        m = s.createContext(void 0);

    function p(e) {
        var t = e.children,
            n = e.disable,
            r = n === void 0 ? !1 : n,
            o = d();
        return s.jsx(m.Provider, {
            value: r ? void 0 : o,
            children: t
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";

    function _() {
        var e = c(m),
            t = c(r("HiddenSubtreeContext")),
            n = t.hidden;
        return n ? void 0 : e
    }

    function f() {
        return c(m)
    }
    l.BaseDialogLabelIDContext = m, l.BaseDialogLabelIDProvider = p, l.useDialogHeaderID = _, l.useDialogLabelID = f
}), 98)