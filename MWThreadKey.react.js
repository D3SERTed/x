__d("MWThreadKey.react", ["FBLogger", "Int64Hooks", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.createContext,
        d = u.useContext,
        m = c(void 0);

    function p(e) {
        var t = e.children,
            n = e.id,
            a = e.isSubthread,
            i = a === void 0 ? !1 : a,
            l = d(m),
            u = o("Int64Hooks").useMemoInt64(function() {
                return n
            }, [n]);
        if (l != null && !i) throw r("FBLogger")("messenger_web").mustfixThrow("You can't nest MWThreadKey in another MWThreadKey. This will cause SEVs as things might think they're in the wrong thread");
        return s.jsx(m.Provider, {
            value: u,
            children: t
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";

    function _() {
        return d(m)
    }

    function f() {
        var e = d(m);
        if (e != null) return e;
        throw r("FBLogger")("messenger_web").mustfixThrow("Tried to get a thread key when there was none")
    }
    l.MWThreadKeyProvider = p, l.useMWThreadKeyMemoized = _, l.useMWThreadKeyMemoizedExn = f
}), 98)