__d("IGDInboxClickedThreadContextProvider", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.useCallback,
        m = u.useContext,
        p = u.useMemo,
        _ = u.useRef,
        f = c({
            getProviderData: function() {
                return {}
            },
            setProviderData: function(t) {}
        });

    function g() {
        return m(f)
    }

    function h(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.children,
            r;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {}, t[0] = r) : r = t[0];
        var a = _(r),
            i;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (i = function(t) {
            a.current = t
        }, t[1] = i) : i = t[1];
        var l = i,
            u;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (u = function() {
            return a.current
        }, t[2] = u) : u = t[2];
        var c = u,
            d;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (d = {
            getProviderData: c,
            setProviderData: l
        }, t[3] = d) : d = t[3];
        var m = d,
            p;
        return t[4] !== n ? (p = s.jsx(f.Provider, {
            value: m,
            children: n
        }), t[4] = n, t[5] = p) : p = t[5], p
    }
    l.useIGDInboxClickedThreadContext = g, l.IGDInboxClickedThreadContextProvider = h
}), 98)