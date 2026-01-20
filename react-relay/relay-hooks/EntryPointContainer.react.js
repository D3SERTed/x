__d("react-relay/relay-hooks/EntryPointContainer.react", ["react", "react-relay/relay-hooks/ProfilerContext", "react-relay/relay-hooks/useRelayEnvironment", "warning"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = e || (e = n("react")),
        s = e,
        u = s.useContext,
        c = s.useEffect;

    function d(e) {
        var t = e.entryPointReference,
            r = e.props;
        n("warning")(t.isDisposed === !1, "<EntryPointContainer>: Expected entryPointReference to not be disposed yet. This is because disposing the entrypoint marks it for future garbage collection, and as such may no longer be present in the Relay store. In the future, this will become a hard error.");
        var o = t.getComponent,
            a = t.queries,
            i = t.entryPoints,
            s = t.extraProps,
            d = t.rootModuleID,
            m = o(),
            p = u(n("react-relay/relay-hooks/ProfilerContext")),
            _ = n("react-relay/relay-hooks/useRelayEnvironment")();
        return c(function() {
            _.__log({
                name: "entrypoint.root.consume",
                profilerContext: p,
                rootModuleID: d
            })
        }, [_, p, d]), l.jsx(m, {
            entryPoints: i,
            extraProps: s,
            props: r,
            queries: a
        })
    }
    d.displayName = d.name + " [from " + a.id + "]", a.exports = d
}), null)