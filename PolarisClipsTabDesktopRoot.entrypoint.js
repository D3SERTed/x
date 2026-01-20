__d("PolarisClipsTabDesktopRoot.entrypoint", ["JSResourceForInteraction", "NestedRelayEntryPointBuilderUtils", "PolarisClipsTabDesktopNonProfiledContent.entrypoint", "PolarisClipsTabDesktopProfiledContent.entrypoint", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            return {
                entryPoints: {
                    desktopContainerContent: s(t)
                },
                queries: {}
            }
        },
        root: r("JSResourceForInteraction")("PolarisClipsTabDesktopRoot.react").__setRef("PolarisClipsTabDesktopRoot.entrypoint")
    };

    function s(e) {
        return e.routeParams.tab !== "following" || r("gkx")("1551") !== !0 ? o("NestedRelayEntryPointBuilderUtils").NestedRelayEntryPoint({
            entryPoint: n("PolarisClipsTabDesktopProfiledContent.entrypoint"),
            entryPointParams: e
        }) : o("NestedRelayEntryPointBuilderUtils").NestedRelayEntryPoint({
            entryPoint: n("PolarisClipsTabDesktopNonProfiledContent.entrypoint"),
            entryPointParams: e
        })
    }
    l.default = e
}), 98)