__d("PolarisOpenAppWithHrefFlags", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.useContext,
        m = u.useMemo,
        p = c({
            preferAndroidForSSRHref: !1
        });

    function _(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.children,
            r = e.flags,
            a;
        t[0] !== r.preferAndroidForSSRHref ? (a = {
            preferAndroidForSSRHref: r.preferAndroidForSSRHref
        }, t[0] = r.preferAndroidForSSRHref, t[1] = a) : a = t[1];
        var i = a,
            l;
        return t[2] !== n || t[3] !== i ? (l = s.jsx(p.Provider, {
            value: i,
            children: n
        }), t[2] = n, t[3] = i, t[4] = l) : l = t[4], l
    }

    function f() {
        return d(p)
    }
    l.PolarisOpenAppHrefFlagsContextProvider = _, l.usePolarisOpenAppHrefFlagsContext = f
}), 98)