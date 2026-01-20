__d("WebUXLoggingEntryPointContextProvider", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.createContext,
        c = u("unknown");

    function d(e) {
        var t = e.children,
            n = e.value;
        return s.jsx(c.Provider, {
            value: n,
            children: t
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.WebUXEntryPointLoggingContext = c, l.WebUXLoggingEntryPointContextProvider = d
}), 98)