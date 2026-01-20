__d("react-relay/relay-hooks/RelayEnvironmentProvider", ["react", "react-relay/ReactRelayContext"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = e || (e = n("react")),
        s = l.useMemo;

    function u(e) {
        var t = e.children,
            r = e.environment,
            o = e.getEnvironmentForActor,
            a = s(function() {
                return {
                    environment: r,
                    getEnvironmentForActor: o
                }
            }, [r, o]);
        return l.jsx(n("react-relay/ReactRelayContext").Provider, {
            value: a,
            children: t
        })
    }
    u.displayName = u.name + " [from " + a.id + "]", a.exports = u
}), null)