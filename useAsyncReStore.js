__d("useAsyncReStore", ["LSDatabaseSingleton", "Promise", "ReStoreProvider.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = s || (s = o("react")),
        m = d.useContext,
        p = d.useMemo;

    function _() {
        var t = m((c || (c = o("ReStoreProvider.react"))).context);
        return p(function() {
            return t != null ? (e || (e = n("Promise"))).resolve(t) : (u || (u = o("LSDatabaseSingleton"))).LSDatabaseSingleton
        }, [t])
    }
    l.default = _
}), 98)