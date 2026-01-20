__d("PolarisDesktopPostRoot.entrypoint", ["JSResourceForInteraction", "PolarisDesktopPostPageRelatedMediaGridQuery$Parameters", "PolarisGatingTransparencyPageIsCannesStatedQuery$Parameters", "PolarisPostCommentsContainerQuery$Parameters", "PolarisPostRootQuery$Parameters"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        getPreloadProps: function(t) {
            var e = t.routeParams.shortcode,
                o = t.routeProps,
                a = o.media_id,
                i = o.media_owner_id;
            return {
                queries: {
                    cannesStatedQuery: {
                        parameters: n("PolarisGatingTransparencyPageIsCannesStatedQuery$Parameters"),
                        variables: {}
                    },
                    polarisCommentsQuery: {
                        options: {},
                        parameters: r("PolarisPostCommentsContainerQuery$Parameters"),
                        variables: {
                            media_id: a
                        }
                    },
                    polarisPostRootQuery: {
                        options: {},
                        parameters: r("PolarisPostRootQuery$Parameters"),
                        variables: {
                            shortcode: e
                        }
                    },
                    polarisRelatedMediaQuery: {
                        options: {},
                        parameters: r("PolarisDesktopPostPageRelatedMediaGridQuery$Parameters"),
                        variables: {
                            count: 7,
                            media_owner_id: i
                        }
                    }
                }
            }
        },
        root: r("JSResourceForInteraction")("PolarisDesktopPostRoot.react").__setRef("PolarisDesktopPostRoot.entrypoint")
    };
    l.default = e
}), 98)