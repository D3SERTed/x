__d("react-relay/relay-hooks/useFetchTrackingRef", ["react", "react-relay/relay-hooks/useUnsafeRef_DEPRECATED"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = e || (e = n("react")),
        s = l.useCallback,
        u = l.useEffect;

    function c() {
        var e = n("react-relay/relay-hooks/useUnsafeRef_DEPRECATED")(null),
            t = n("react-relay/relay-hooks/useUnsafeRef_DEPRECATED")(!1),
            r = s(function() {
                e.current != null && (e.current.unsubscribe(), e.current = null), t.current = !1
            }, []),
            o = s(function(n) {
                e.current = n, t.current = !0
            }, []),
            a = s(function() {
                e.current = null, t.current = !1
            }, []);
        return u(function() {
            return r
        }, [r]), {
            isFetchingRef: t,
            startFetch: o,
            disposeFetch: r,
            completeFetch: a
        }
    }
    a.exports = c
}), null)