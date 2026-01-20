__d("react-relay/relay-hooks/useMutation", ["react", "react-relay/relay-hooks/useIsMountedRef", "react-relay/relay-hooks/useRelayEnvironment", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = e || (e = n("react")),
        s = n("relay-runtime").commitMutation,
        u = l.useState,
        c = l.useEffect,
        d = l.useRef,
        m = l.useCallback;

    function p(e, t) {
        t === void 0 && (t = s);
        var r = n("react-relay/relay-hooks/useRelayEnvironment")(),
            o = n("react-relay/relay-hooks/useIsMountedRef")(),
            a = d(r),
            i = d(e),
            l = d(new Set),
            p = u(!1),
            _ = p[0],
            f = p[1],
            g = m(function(t) {
                a.current === r && i.current === e && (l.current.delete(t), o.current && f(l.current.size > 0))
            }, [r, o, e]);
        c(function() {
            (a.current !== r || i.current !== e) && (l.current = new Set, o.current && f(!1), a.current = r, i.current = e)
        }, [r, o, e]);
        var h = m(function(n) {
            o.current && f(!0);
            var a = t(r, babelHelpers.extends({}, n, {
                mutation: e,
                onCompleted: function(t, r) {
                    g(a), n.onCompleted == null || n.onCompleted(t, r)
                },
                onError: function(t) {
                    g(a), n.onError == null || n.onError(t)
                },
                onUnsubscribe: function() {
                    g(a), n.onUnsubscribe == null || n.onUnsubscribe()
                },
                onNext: function() {
                    n.onNext == null || n.onNext()
                }
            }));
            return l.current.add(a), a
        }, [g, t, r, o, e]);
        return [h, _]
    }
    a.exports = p
}), null)