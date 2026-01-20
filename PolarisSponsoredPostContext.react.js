__d("PolarisSponsoredPostContext.react", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useMemo,
        m = u.useState,
        p = {
            canUserSeePersistentCta: !1,
            onProfileClick: function() {},
            onSecondaryProfileClick: function() {},
            singleImageAdAsCta: !1,
            socialContextType: null,
            updateSponsoredPostContext: function() {}
        },
        _ = s.createContext(p);

    function f(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.children,
            r = m(p),
            a = r[0],
            i = r[1],
            l;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = function(t) {
            return i(function(e) {
                return babelHelpers.extends({}, e, t)
            })
        }, t[0] = l) : l = t[0];
        var u = l,
            c;
        t[1] !== a ? (c = babelHelpers.extends({}, a, {
            updateSponsoredPostContext: u
        }), t[1] = a, t[2] = c) : c = t[2];
        var d = c,
            f;
        return t[3] !== n || t[4] !== d ? (f = s.jsx(_.Provider, {
            value: d,
            children: n
        }), t[3] = n, t[4] = d, t[5] = f) : f = t[5], f
    }
    var g = s.memo(f);
    l.PolarisSponsoredPostContext = _, l.PolarisSponsoredPostContextProvider = g
}), 98)