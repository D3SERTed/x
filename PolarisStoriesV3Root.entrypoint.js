__d("PolarisStoriesV3Root.entrypoint", ["JSResourceForInteraction", "PolarisStoriesV3ReelPageGalleryQuery$Parameters", "PolarisStoriesV3ReelPageStandaloneQuery$Parameters"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            var e = t.passthroughProps,
                n = t.routeParams,
                o = t.routeProps,
                a = e == null ? void 0 : e.reelIds;
            if (a != null && a.length > 1) {
                var i, l = (i = e == null ? void 0 : e.initialReelId) != null ? i : o.user_id,
                    s = (e == null ? void 0 : e.isSmallScreen) === !0 ? {
                        first: 1
                    } : {
                        first: 3,
                        last: 2
                    };
                return {
                    queries: {
                        galleryQuery: {
                            parameters: r("PolarisStoriesV3ReelPageGalleryQuery$Parameters"),
                            variables: babelHelpers.extends({
                                initial_reel_id: l,
                                reel_ids: a
                            }, s)
                        }
                    }
                }
            }
            var u = e != null ? e.initialMediaId : n.initial_media_id;
            return {
                queries: {
                    standaloneQuery: {
                        parameters: r("PolarisStoriesV3ReelPageStandaloneQuery$Parameters"),
                        variables: {
                            media_id: u,
                            reel_ids_arr: [o.user_id]
                        }
                    }
                }
            }
        },
        root: r("JSResourceForInteraction")("PolarisStoriesV3Root.react").__setRef("PolarisStoriesV3Root.entrypoint")
    };
    l.default = e
}), 98)