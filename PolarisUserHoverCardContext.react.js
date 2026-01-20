__d("PolarisUserHoverCardContext.react", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.useContext,
        m = u.useMemo,
        p = c(null);

    function _(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.children,
            r = e.shouldDisableHoverCardLinks,
            a = r === void 0 ? !1 : r,
            i;
        t[0] !== a ? (i = {
            shouldDisableHoverCardLinks: a
        }, t[0] = a, t[1] = i) : i = t[1];
        var l = i,
            u;
        return t[2] !== n || t[3] !== l ? (u = s.jsx(p.Provider, {
            value: l,
            children: n
        }), t[2] = n, t[3] = l, t[4] = u) : u = t[4], u
    }

    function f() {
        var e = o("react-compiler-runtime").c(2),
            t = d(p),
            n;
        return e[0] !== t ? (n = t != null ? t : {
            shouldDisableHoverCardLinks: !1
        }, e[0] = t, e[1] = n) : n = e[1], n
    }
    l.UserHoverCardContextProvider = _, l.useUserHoverCardContext = f
}), 98)