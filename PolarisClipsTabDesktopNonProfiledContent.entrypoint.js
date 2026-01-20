__d("PolarisClipsTabDesktopNonProfiledContent.entrypoint", ["JSResourceForInteraction", "PolarisClipsTabDesktopNonProfiledContainerQuery$Parameters", "getPolarisClipsInitialPageSize.entrypointutils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            getPreloadProps: function(t) {
                var e = {
                    container_module: "clips_tab_desktop_page_non_profiled"
                };
                return t.routeProps.media_id != null && (e = babelHelpers.extends({}, e, {
                    chaining_media_id: t.routeProps.media_id,
                    should_refetch_chaining_media: !0
                })), {
                    queries: {
                        polarisClipsTapDesktopPageQuery: {
                            options: {},
                            parameters: r("PolarisClipsTabDesktopNonProfiledContainerQuery$Parameters"),
                            variables: {
                                data: e,
                                first: o("getPolarisClipsInitialPageSize.entrypointutils").getPolarisClipsInitialPageSize()
                            }
                        }
                    }
                }
            },
            root: r("JSResourceForInteraction")("PolarisClipsTabDesktopNonProfiledContainer.react").__setRef("PolarisClipsTabDesktopNonProfiledContent.entrypoint")
        },
        s = e;
    l.default = s
}), 98)