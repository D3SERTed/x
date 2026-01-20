__d("IGDRouteProvider.react", ["react", "react-compiler-runtime", "useCurrentRoute"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.useContext;

    function m(e) {
        var t, n = e == null || (t = e.params) == null ? void 0 : t.thread_key;
        return n != null && typeof n == "string" ? n : null
    }
    var p = c();

    function _(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.children,
            a = r("useCurrentRoute")(),
            i;
        t[0] !== a ? (i = m(a), t[0] = a, t[1] = i) : i = t[1];
        var l = i,
            u;
        return t[2] !== n || t[3] !== l ? (u = s.jsx(p.Provider, {
            value: l,
            children: n
        }), t[2] = n, t[3] = l, t[4] = u) : u = t[4], u
    }

    function f() {
        return d(p)
    }
    l.IGDRouteContextProvider = _, l.useThreadKeyFromCurrentRoute = f
}), 98)