__d("IGDPageSetup.react", ["CometErrorBoundary.react", "CometPlaceholder.react", "CurrentUser", "I64", "IGDRouteProvider.react", "LSPlatformClientProviderWithDeferredLoadingStrategy.react", "LSPlatformClientProviderWithImmediateLoadingStrategy.react", "LSPlatformInstagramConfig", "MWLSThreadDisplayContext", "MWPActor.react", "cr:497", "cr:7347", "deferredLoadComponent", "react", "react-compiler-runtime", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = s || (s = o("react")),
        d = s.Fragment,
        m = (e = n("cr:497")) != null ? e : n("cr:7347"),
        p = r("deferredLoadComponent")(r("requireDeferred")("IGDInboxErrorState.react").__setRef("IGDPageSetup.react")),
        _ = function(t) {
            if (!t) return function(e) {
                return c.jsx(p, {
                    error: e
                })
            }
        },
        f = (u || (u = o("I64"))).of_string(r("CurrentUser").getEIMU());

    function g(e) {
        var t = o("react-compiler-runtime").c(15),
            n = e.children,
            a = e.disableRouteProvider,
            l = e.placeholder,
            s = e.shouldUseDeferredLoadingStrategy,
            u = e.threadDisplayType,
            p = a === void 0 ? !1 : a,
            g = l === void 0 ? null : l,
            h = s === void 0 ? !1 : s,
            y = r(h ? "LSPlatformClientProviderWithDeferredLoadingStrategy.react" : "LSPlatformClientProviderWithImmediateLoadingStrategy.react"),
            C = p ? d : o("IGDRouteProvider.react").IGDRouteContextProvider,
            b;
        t[0] !== h ? (b = _(h), t[0] = h, t[1] = b) : b = t[1];
        var v;
        t[2] !== n ? (v = m == null ? n : c.jsx(m, {
            children: n
        }), t[2] = n, t[3] = v) : v = t[3];
        var S;
        t[4] !== v || t[5] !== u ? (S = c.jsx(o("MWLSThreadDisplayContext").MWLSThreadDisplayContextProvider, {
            value: u,
            children: v
        }), t[4] = v, t[5] = u, t[6] = S) : S = t[6];
        var R;
        t[7] !== C || t[8] !== S ? (R = c.jsx(o("MWPActor.react").MWPActorProvider, {
            actorId: f,
            children: c.jsx(C, {
                children: S
            })
        }), t[7] = C, t[8] = S, t[9] = R) : R = t[9];
        var L;
        return t[10] !== y || t[11] !== g || t[12] !== b || t[13] !== R ? (L = c.jsx(r("CometErrorBoundary.react"), {
            fallback: void 0,
            children: c.jsx(r("CometPlaceholder.react"), {
                fallback: null,
                name: i.id,
                children: c.jsx(y, {
                    config: o("LSPlatformInstagramConfig").configEagerlyLoaded,
                    errorFallback: b,
                    placeholder: g,
                    children: R
                })
            })
        }), t[10] = y, t[11] = g, t[12] = b, t[13] = R, t[14] = L) : L = t[14], L
    }
    l.default = g
}), 98)