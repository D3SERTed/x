__d("LSPlatformClientProviderWithDeferredLoadingStrategy.react", ["LSPlatformClientMaybeEagerly", "LSPlatformClientProvider.react", "LSPlatformLsInitLog", "asyncToGeneratorRuntime", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e, t) {
        return c.apply(this, arguments)
    }

    function c() {
        return c = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            o("LSPlatformLsInitLog").addPoint("load_ls_platform_client");
            var n = yield r("LSPlatformClientMaybeEagerly").load();
            return o("LSPlatformLsInitLog").addPoint("load_ls_platform_client_loaded"), n.make(e, t)
        }), c.apply(this, arguments)
    }

    function d(e) {
        var t = e.children,
            n = e.config,
            o = e.errorFallback,
            a = e.placeholder;
        return s.jsx(r("LSPlatformClientProvider.react"), {
            config: n,
            errorFallback: o,
            loadLSPlatformClient: u,
            placeholder: a,
            children: t
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)