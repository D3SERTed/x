__d("useGetStableCometRouterDispatcher", ["react", "react-compiler-runtime", "useCometRouterDispatcher"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.memo,
        m = u.useCallback,
        p = u.useContext,
        _ = u.useMemo,
        f = u.useRef,
        g = c({
            getCometRouterDispatcher: function() {}
        });

    function h(e) {
        var t = e.onDispatcherChanged,
            n = r("useCometRouterDispatcher")();
        return t(n), null
    }
    var y = d(h);

    function C(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.children,
            r = f(),
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = function() {
            return r.current
        }, t[0] = a) : a = t[0];
        var i = a,
            l;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (l = function(t) {
            r.current = t
        }, t[1] = l) : l = t[1];
        var u = l,
            c;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = {
            getCometRouterDispatcher: i
        }, t[2] = c) : c = t[2];
        var d = c,
            m;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (m = s.jsx(y, {
            onDispatcherChanged: u
        }), t[3] = m) : m = t[3];
        var p;
        return t[4] !== n ? (p = s.jsxs(s.Fragment, {
            children: [m, s.jsx(g.Provider, {
                value: d,
                children: n
            })]
        }), t[4] = n, t[5] = p) : p = t[5], p
    }

    function b() {
        var e = p(g),
            t = e.getCometRouterDispatcher;
        return t
    }
    l.CometRouterDispatcherGetterContextProvider = C, l.useGetStableCometRouterDispatcher = b
}), 98)