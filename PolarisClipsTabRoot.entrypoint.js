__d("PolarisClipsTabRoot.entrypoint", ["JSResourceForInteraction", "NestedRelayEntryPointBuilderUtils", "PolarisClipsViewerDefaultContent.entrypoint", "PolarisClipsViewerFollowingContent.entrypoint", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            return {
                entryPoints: {
                    containerContent: s(t)
                },
                queries: {}
            }
        },
        root: r("JSResourceForInteraction")("PolarisClipsTabRoot.react").__setRef("PolarisClipsTabRoot.entrypoint")
    };

    function s(e) {
        return e.routeParams.tab === "following" && r("gkx")("1551") === !0 ? o("NestedRelayEntryPointBuilderUtils").NestedRelayEntryPoint({
            entryPoint: n("PolarisClipsViewerFollowingContent.entrypoint"),
            entryPointParams: e
        }) : o("NestedRelayEntryPointBuilderUtils").NestedRelayEntryPoint({
            entryPoint: n("PolarisClipsViewerDefaultContent.entrypoint"),
            entryPointParams: e
        })
    }
    l.default = e
}), 98)