__d("PolarisFeedLastHeadLoadContext.react", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useState,
        m = s.createContext({
            lastHeadLoadMs: null,
            setLastHeadLoadMs: function(t) {}
        });

    function p(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.children,
            r;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Date.now(), t[0] = r) : r = t[0];
        var a = d(r),
            i = a[0],
            l = a[1],
            u;
        t[1] !== i ? (u = {
            lastHeadLoadMs: i,
            setLastHeadLoadMs: l
        }, t[1] = i, t[2] = u) : u = t[2];
        var c;
        return t[3] !== n || t[4] !== u ? (c = s.jsx(m.Provider, {
            value: u,
            children: n
        }), t[3] = n, t[4] = u, t[5] = c) : c = t[5], c
    }

    function _() {
        return c(m).lastHeadLoadMs
    }

    function f() {
        return c(m).setLastHeadLoadMs
    }
    l.PolarisFeedLastHeadLoadContext = m, l.PolarisFeedLastHeadLoadContextProvider = p, l.useLastHeadLoadMs = _, l.useSetLastHeadLoadMs = f
}), 98)