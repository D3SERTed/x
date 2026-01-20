__d("PolarisClipsTabDesktopProfiledContent.entrypoint", ["JSResourceForInteraction", "PolarisClipsTabDesktopContainerQuery$Parameters", "getPolarisClipsInitialPageSize.entrypointutils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            getPreloadProps: function(t) {
                var e = {
                    container_module: "clips_tab_desktop_page"
                };
                return t.routeProps.media_id != null && (e = babelHelpers.extends({}, e, {
                    chaining_media_id: t.routeProps.media_id,
                    should_refetch_chaining_media: !0
                })), {
                    queries: {
                        polarisClipsTapDesktopPageQuery: {
                            options: {},
                            parameters: r("PolarisClipsTabDesktopContainerQuery$Parameters"),
                            variables: {
                                data: e,
                                first: o("getPolarisClipsInitialPageSize.entrypointutils").getPolarisClipsInitialPageSize()
                            }
                        }
                    }
                }
            },
            root: r("JSResourceForInteraction")("PolarisClipsTabDesktopContainer.react").__setRef("PolarisClipsTabDesktopProfiledContent.entrypoint")
        },
        s = e;
    l.default = s
}), 98)