__d("react-relay/relay-hooks/useIsOperationNodeActive", ["invariant", "react", "react-relay/relay-hooks/useRelayEnvironment", "relay-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = n("react")),
        u = n("relay-runtime").__internal.getObservableForActiveRequest,
        c = n("relay-runtime").getSelector,
        d = s.useEffect,
        m = s.useState,
        p = s.useMemo;

    function _(e, t) {
        var r = n("react-relay/relay-hooks/useRelayEnvironment")(),
            o = p(function() {
                var n = c(e, t);
                return n == null ? null : (n.kind === "SingularReaderSelector" || l(0, 21191), u(r, n.owner))
            }, [r, e, t]),
            a = m(o != null),
            i = a[0],
            s = a[1];
        return d(function() {
            var e;
            if (s(o != null), o != null) {
                var t = function() {
                    s(!1)
                };
                e = o.subscribe({
                    complete: t,
                    error: t
                })
            }
            return function() {
                e && e.unsubscribe()
            }
        }, [o]), i
    }
    a.exports = _
}), null)