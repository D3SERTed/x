__d("useBaseEntryPointDialog", ["CometDialogContext", "CometRelay", "CometSuspendedDialogImpl.react", "react", "tracePolicyFromResource", "useCometEntryPointPrerendererWithQueryTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext;

    function m(e) {
        var t = e.onClose,
            n = e.onHide,
            r = e.otherProps,
            a = e.preloadedEntryPoint,
            i = e.relayEnvironmentUsedForEntrypoint,
            l = babelHelpers.extends({}, r, {
                onClose: t,
                onHide: n
            }),
            u = s.jsx(o("CometRelay").EntryPointContainer, {
                entryPointReference: a,
                props: l
            });
        return i != null && (u = s.jsx(o("CometRelay").RelayEnvironmentProvider, {
            environment: i,
            children: u
        })), u
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e, t, n, a, i) {
        var l;
        n === void 0 && (n = "button");
        var s = d(r("CometDialogContext")),
            u = m,
            p = i == null ? void 0 : i.baseModalProps,
            _ = (l = i == null ? void 0 : i.carryOverRelayEnvironment_EXPERIMENTAL) != null ? l : !1,
            f = r("useCometEntryPointPrerendererWithQueryTimeout")(e, t, n, {
                overrideRelayEnv: i == null ? void 0 : i.overrideRelayEnv,
                queryIsCheap_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: i == null ? void 0 : i.queryIsCheap_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
            }),
            g = f[0],
            h = f[1],
            y = f[2],
            C = f[3],
            b = f[4],
            v = o("CometRelay").useRelayEnvironment(),
            S = (i == null ? void 0 : i.overrideRelayEnv) || v,
            R = (i == null ? void 0 : i.overrideRelayEnv) != null || _,
            L = c(function(t, o, l, c) {
                g(function(o, d) {
                    var m;
                    s(r("CometSuspendedDialogImpl.react"), {
                        dialog: u,
                        dialogProps: {
                            otherProps: t,
                            preloadedEntryPoint: o,
                            relayEnvironmentUsedForEntrypoint: R ? S : null
                        },
                        fallback: a
                    }, {
                        loadType: "entrypoint",
                        preloadTrigger: n,
                        traceAPIAddOn: i == null ? void 0 : i.traceAPIAddOn,
                        tracePolicy: l != null ? l : r("tracePolicyFromResource")((m = i == null ? void 0 : i.tracePolicyPrefix) != null ? m : "comet.dialog", e.root)
                    }, d, {
                        baseModalProps: p,
                        replaceCurrentDialog: c
                    })
                }, o)
            }, [s, p, u, e.root, a, i == null ? void 0 : i.traceAPIAddOn, i == null ? void 0 : i.tracePolicyPrefix, n, S, R, g]);
        return [L, h, y, C, b]
    }
    l.default = p
}), 98)