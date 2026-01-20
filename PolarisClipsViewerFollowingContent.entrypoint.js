__d("PolarisClipsViewerFollowingContent.entrypoint", ["JSResourceForInteraction", "PolarisClipsHomeNonProfiledQuery$Parameters", "getPolarisClipsInitialPageSize.entrypointutils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            getPreloadProps: function(t) {
                var e = {
                    container_module: "clips_viewer_following_tab"
                };
                return t.routeProps.media_id != null && (e = babelHelpers.extends({}, e, {
                    chaining_media_id: t.routeProps.media_id,
                    should_refetch_chaining_media: !0
                })), {
                    queries: {
                        polarisClipsHomeNonProfiledQuery: {
                            options: {},
                            parameters: r("PolarisClipsHomeNonProfiledQuery$Parameters"),
                            variables: {
                                data: e,
                                first: o("getPolarisClipsInitialPageSize.entrypointutils").getPolarisClipsInitialPageSize()
                            }
                        }
                    }
                }
            },
            root: r("JSResourceForInteraction")("PolarisClipsViewerFollowingContainer.react").__setRef("PolarisClipsViewerFollowingContent.entrypoint")
        },
        s = e;
    l.default = s
}), 98)