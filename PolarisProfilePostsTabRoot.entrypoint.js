__d("PolarisProfilePostsTabRoot.entrypoint", ["JSResourceForInteraction", "PolarisAYMLFollowChainingListLoggedOutQuery$Parameters", "PolarisProfilePostsQuery$Parameters", "PolarisSharerInfoQuery$Parameters", "buildPolarisProfileRoute.entrypoint"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("buildPolarisProfileRoute.entrypoint")(r("JSResourceForInteraction")("PolarisProfilePostsTabRoot.react").__setRef("PolarisProfilePostsTabRoot.entrypoint"), function(e) {
        var t = e.routeParams,
            n = t.cursor,
            o = t.igsh,
            a = t.igshid,
            i = t.username,
            l = e.routeProps,
            s = l.allow_cursor_indexing,
            u = l.enable_sharer_sender_query,
            c = l.id,
            d = l.is_crawler_relay,
            m = l.is_lox_relay,
            p = l.number_of_preloaded_posts,
            _ = l.should_preload_lox_ayml_query,
            f = {
                contentQuery: {
                    environmentProviderOptions: {
                        preloaderGroup: "ig_web_profile_feed"
                    },
                    options: {},
                    parameters: r("PolarisProfilePostsQuery$Parameters"),
                    variables: {
                        after: s === !0 ? n : void 0,
                        data: {
                            count: p != null ? p : 12,
                            include_reel_media_seen_timestamp: !0,
                            include_relationship_info: !0,
                            latest_besties_reel_media: !0,
                            latest_reel_media: !0
                        },
                        username: i
                    }
                }
            };
        return (o != null || a != null) && m === !0 && u && (f = babelHelpers.extends({}, f, {
            polarisSharerInfoQuery: {
                options: {},
                parameters: r("PolarisSharerInfoQuery$Parameters"),
                variables: {
                    mediaId: c,
                    shid: o != null ? o : a
                }
            }
        })), (d === !0 || m === !0 && _) && (f = babelHelpers.extends({}, f, {
            polarisAYMLFollowChainingListLoggedOutQuery: {
                options: {},
                parameters: r("PolarisAYMLFollowChainingListLoggedOutQuery$Parameters"),
                variables: {
                    owner_id: parseInt(c, 10)
                }
            }
        })), {
            extraProps: {
                allow_cursor_indexing: s === !0
            },
            queries: f
        }
    });
    l.default = e
}), 98)