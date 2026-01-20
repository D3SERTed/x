__d("IGDChatTabsQPLInstanceKeyContext.react", ["emptyFunction", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.useContext,
        m = u.useMemo,
        p = u.useState,
        _ = c({
            setThreadListKey: r("emptyFunction"),
            setThreadViewKey: r("emptyFunction"),
            threadListKey: 0,
            threadViewKeys: {}
        });

    function f(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e.children,
            r = p(0),
            a = r[0],
            i = r[1],
            l;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {}, t[0] = l) : l = t[0];
        var u = p(l),
            c = u[0],
            d = u[1],
            m;
        t[1] !== c ? (m = function(t, n) {
            var e;
            d(babelHelpers.extends({}, c, (e = {}, e[t] = n, e)))
        }, t[1] = c, t[2] = m) : m = t[2];
        var f;
        t[3] !== m || t[4] !== a || t[5] !== c ? (f = {
            setThreadListKey: i,
            setThreadViewKey: m,
            threadListKey: a,
            threadViewKeys: c
        }, t[3] = m, t[4] = a, t[5] = c, t[6] = f) : f = t[6];
        var g = f,
            h;
        return t[7] !== n || t[8] !== g ? (h = s.jsx(_.Provider, {
            value: g,
            children: n
        }), t[7] = n, t[8] = g, t[9] = h) : h = t[9], h
    }

    function g() {
        return d(_)
    }
    l.IGDChatTabsQPLInstanceKeyContextProvider = f, l.useIGDChatTabsQPLInstanceKeyContext = g
}), 98)