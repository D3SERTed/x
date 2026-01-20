__d("LSPlatformClientProvider.react", ["CometDOMOnlyBoundary.react", "CometPlaceholder.react", "LSPlatformClientInstances", "LSPlatformClientProviderAddons.react", "LSPlatformErrorsCatcher.react", "LSPlatformLsInitLog", "LSSuspense", "MAWCondWrapper.react", "ReStoreProvider.react", "react", "useCurrentRoute"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = u || (u = o("react")),
        d = u.useLayoutEffect;

    function m(t, n) {
        var o = (e || (e = r("LSSuspense"))).getOrSuspend(t);
        return r("LSPlatformClientInstances").getOrInit(o, n, {
            fromReact: !0
        })
    }

    function p(e) {
        var t = e.children,
            n = e.config,
            a = e.loadLSPlatformClient,
            i = r("useCurrentRoute")(),
            l = m(n, a);
        return d(function() {
            (i == null ? void 0 : i.routePath) != null && o("LSPlatformLsInitLog").addAnnotations({
                string: {
                    routePath: i.routePath
                }
            })
        }, [i]), l != null ? c.jsx((s || (s = o("ReStoreProvider.react"))).ReStoreProvider, {
            db: l,
            children: t
        }) : t
    }
    p.displayName = p.name + " [from " + i.id + "]";

    function _(e) {
        var t = e.children,
            n = e.config,
            o = e.errorFallback,
            a = e.loadLSPlatformClient,
            i = e.placeholder,
            l = c.jsx(r("LSPlatformErrorsCatcher.react"), {
                fallback: o,
                children: c.jsx(r("MAWCondWrapper.react"), {
                    children: c.jsx(r("CometPlaceholder.react"), {
                        fallback: i,
                        name: "LSPlatformClientProvider.ClientProvider",
                        children: c.jsxs(p, {
                            config: n,
                            loadLSPlatformClient: a,
                            children: [c.jsx(r("LSPlatformClientProviderAddons.react"), {}), c.jsx(r("CometPlaceholder.react"), {
                                fallback: i,
                                name: "LSPlatformClientProvider.UISuspense",
                                children: t
                            })]
                        })
                    })
                })
            });
        return c.jsx(r("CometDOMOnlyBoundary.react"), {
            children: l
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)