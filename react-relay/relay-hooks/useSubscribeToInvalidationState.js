__d("react-relay/relay-hooks/useSubscribeToInvalidationState", ["react", "react-relay/relay-hooks/useRelayEnvironment"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = e || (e = n("react")),
        s = l.useEffect,
        u = l.useRef;

    function c(e, t) {
        var r = n("react-relay/relay-hooks/useRelayEnvironment")(),
            o = u(null),
            a = Array.from(e).sort().join("");
        return s(function() {
            var n = r.getStore(),
                a = n.lookupInvalidationState(e),
                i = n.subscribeToInvalidationState(a, t);
            return o.current = i,
                function() {
                    return i.dispose()
                }
        }, [a, t, r]), {
            dispose: function() {
                o.current != null && o.current.dispose()
            }
        }
    }
    a.exports = c
}), null)