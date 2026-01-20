__d("react-relay/relay-hooks/useSubscription", ["react", "react-relay/relay-hooks/useRelayEnvironment", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = e || (e = n("react")),
        s = l.useEffect,
        u = n("relay-runtime").requestSubscription;

    function c(e, t) {
        var r = t != null ? t : u,
            o = n("react-relay/relay-hooks/useRelayEnvironment")();
        s(function() {
            var t = r(o, e),
                n = t.dispose;
            return n
        }, [o, e, r])
    }
    a.exports = c
}), null)