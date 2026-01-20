__d("IGDThreadListNewMessageLoggingDataContext", ["react", "react-compiler-runtime", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.useContext,
        m = u.useMemo,
        p = c("");

    function _(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.children,
            a = d(p),
            i;
        e: {
            if (a) {
                i = a;
                break e
            }
            var l;t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = r("uuidv4")(), t[0] = l) : l = t[0],
            i = l
        }
        var u = i,
            c;
        return t[1] !== n || t[2] !== u ? (c = s.jsx(p.Provider, {
            value: u,
            children: n
        }), t[1] = n, t[2] = u, t[3] = c) : c = t[3], c
    }

    function f() {
        var e = o("react-compiler-runtime").c(1),
            t = d(p);
        if (t) return t;
        var n;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = r("uuidv4")(), e[0] = n) : n = e[0], n
    }
    l.IGDThreadListNewMessageLoggingContextProvider = _, l.useFlowInstanceIdContext = f
}), 98)