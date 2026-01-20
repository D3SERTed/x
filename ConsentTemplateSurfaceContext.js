__d("ConsentTemplateSurfaceContext", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo,
        m = s.createContext("unknown");

    function p(e) {
        var t = e.children,
            n = e.surface,
            r = d(function() {
                return n
            }, [n]);
        return s.jsx(m.Provider, {
            value: r,
            children: t
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";

    function _() {
        var e = c(m);
        return e
    }
    l.ConsentTemplateSurfaceContextProvider = p, l.useConsentTemplateSurface = _
}), 98)