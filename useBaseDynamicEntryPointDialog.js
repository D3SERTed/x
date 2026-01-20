__d("useBaseDynamicEntryPointDialog", ["CometDialogContext", "CometRelay", "CometSuspendedDialogImpl.react", "clearTimeout", "react", "setTimeout", "tracePolicyFromResource", "useCometRelayEntrypointContextualEnvironmentProvider"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = u.useEffect,
        p = u.useRef;

    function _(e) {
        var t = e.entryPoint,
            n = e.environmentProvider,
            a = e.onClose,
            i = e.otherProps,
            l = e.overrideRelayEnv,
            u = e.preloadedEntryPoint,
            c = e.preloadParams,
            d = o("CometRelay").useEntryPointLoader(n, t),
            _ = d[0],
            f = d[1],
            g = d[2],
            h = _ != null ? _ : u,
            y = p(null);
        m(function() {
            return y.current != null && (r("clearTimeout")(y.current), y.current = null), h.isDisposed && f(c),
                function() {
                    y.current = r("setTimeout")(function() {
                        _ ? g() : u.dispose(), y.current = null
                    }, 6e4)
                }
        }, [g, h.isDisposed, u, c, f, _]);
        var C = babelHelpers.extends({}, i, {
                onClose: a
            }),
            b = s.jsx(o("CometRelay").EntryPointContainer, {
                entryPointReference: u,
                props: C
            });
        return l != null ? s.jsx(o("CometRelay").RelayEnvironmentProvider, {
            environment: l,
            children: b
        }) : b
    }
    _.displayName = _.name + " [from " + i.id + "]";

    function f(e, t, n, a) {
        var i = r("useCometRelayEntrypointContextualEnvironmentProvider")(a),
            l = d(r("CometDialogContext"));
        return c(function(s, u, c, d, m) {
            var p = o("CometRelay").loadEntryPoint(i, e, s),
                f = _,
                g = function() {
                    c && c.apply(void 0, arguments), p.dispose()
                };
            l(r("CometSuspendedDialogImpl.react"), {
                dialog: f,
                dialogProps: {
                    entryPoint: e,
                    environmentProvider: i,
                    otherProps: u,
                    overrideRelayEnv: a,
                    preloadedEntryPoint: p,
                    preloadParams: s
                },
                fallback: n
            }, {
                loadType: "entrypoint",
                preloadTrigger: t,
                tracePolicy: d != null ? d : r("tracePolicyFromResource")("comet.dialog", e.root)
            }, g, {
                replaceCurrentDialog: m
            })
        }, [i, e, l, n, t, a])
    }
    l.default = f
}), 98)