__d("react-relay/relay-hooks/useMemoOperationDescriptor", ["react", "react-relay/relay-hooks/useMemoVariables", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = e || (e = n("react")),
        s = n("relay-runtime").createOperationDescriptor,
        u = n("relay-runtime").getRequest,
        c = l.useMemo;

    function d(e, t, r) {
        var o = n("react-relay/relay-hooks/useMemoVariables")(t),
            a = n("react-relay/relay-hooks/useMemoVariables")(r || {});
        return c(function() {
            return s(u(e), o, a)
        }, [e, o, a])
    }
    a.exports = d
}), null)