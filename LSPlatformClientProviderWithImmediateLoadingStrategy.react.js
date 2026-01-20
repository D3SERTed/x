__d("LSPlatformClientProviderWithImmediateLoadingStrategy.react", ["LSPlatformClient", "LSPlatformClientProvider.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.config,
            a = e.errorFallback,
            i = e.placeholder;
        return s.jsx(r("LSPlatformClientProvider.react"), {
            config: n,
            errorFallback: a,
            loadLSPlatformClient: o("LSPlatformClient").make,
            placeholder: i,
            children: t
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)