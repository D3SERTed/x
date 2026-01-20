__d("react-relay/relay-hooks/LazyLoadEntryPointContainer_DEPRECATED.react", ["react", "react-relay/relay-hooks/ProfilerContext", "react-relay/relay-hooks/preloadQuery_DEPRECATED", "react-relay/relay-hooks/useRelayEnvironment", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = e || (e = n("react")),
        s = e,
        u = s.useContext,
        c = s.useEffect,
        d = s.useMemo,
        m = n("relay-runtime").stableCopy;

    function p(e) {
        var t;
        return (t = JSON.stringify(m(e))) != null ? t : "null"
    }

    function _(e, t, r) {
        var o = null;
        t.root.getModuleIfRequired() == null && (o = t.root.load());
        var a = t.getPreloadProps(r),
            i = a.queries,
            l = a.entryPoints,
            s = a.extraProps,
            u = {},
            c = {};
        if (i != null) {
            var d = Object.keys(i);
            d.forEach(function(t) {
                var r = i[t],
                    o = r.environmentProviderOptions,
                    a = r.options,
                    l = r.parameters,
                    s = r.variables,
                    c = e.getEnvironment(o);
                u[t] = n("react-relay/relay-hooks/preloadQuery_DEPRECATED")(c, l, s, a, o)
            })
        }
        if (l != null) {
            var m = Object.keys(l);
            m.forEach(function(t) {
                var n = l[t];
                if (n != null) {
                    var r = n.entryPoint,
                        o = n.entryPointParams;
                    c[t] = _(e, r, o)
                }
            })
        }
        return {
            entryPoints: c,
            extraProps: s != null ? s : null,
            getComponent: function() {
                var e = t.root.getModuleIfRequired();
                if (e == null) throw o = o != null ? o : t.root.load(), o;
                return e
            },
            queries: u,
            rootModuleID: t.root.getModuleId()
        }
    }

    function f(e) {
        var t = e.entryPoint,
            r = e.entryPointParams,
            o = e.props,
            a = e.environmentProvider,
            i = n("react-relay/relay-hooks/useRelayEnvironment")(),
            s = t.getPreloadProps,
            m = p(r),
            f = d(function() {
                return _(a != null ? a : {
                    getEnvironment: function() {
                        return i
                    }
                }, t, r)
            }, [i, a, s, m]),
            g = f.getComponent,
            h = f.queries,
            y = f.entryPoints,
            C = f.extraProps,
            b = f.rootModuleID,
            v = d(function() {
                return g()
            }, [g]),
            S = u(n("react-relay/relay-hooks/ProfilerContext"));
        return c(function() {
            i.__log({
                name: "entrypoint.root.consume",
                profilerContext: S,
                rootModuleID: b
            })
        }, [i, S, b]), l.jsx(v, {
            entryPoints: y,
            extraProps: C,
            props: o,
            queries: h
        })
    }
    f.displayName = f.name + " [from " + a.id + "]", a.exports = f
}), null)