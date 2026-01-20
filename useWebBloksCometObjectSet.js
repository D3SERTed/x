__d("useWebBloksCometObjectSet", ["WebBloksApp", "WebBloksObjectSet", "react", "useCometRouteSyncedState"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d(e, t, n) {
        var a = t != null ? t : {},
            i = a.appId,
            l = a.params,
            s = r("useCometRouteSyncedState")(function() {
                return new(r("WebBloksObjectSet"))(e)
            }, window.history.state),
            d = s[0],
            m = c(!0);
        return u(function() {
            m.current && (o("WebBloksApp").createInitialScreenForObjectSet(d, i, n, l != null ? l : {}), m.current = !1)
        }, [i, d, l, n]), d
    }
    l.default = d
}), 98)