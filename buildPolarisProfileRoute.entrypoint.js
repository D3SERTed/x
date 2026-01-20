__d("buildPolarisProfileRoute.entrypoint", ["JSResourceForInteraction", "NestedRelayEntryPointBuilderUtils", "PolarisCreatorMarketplaceProfileBadgeQuery$Parameters", "PolarisProfileNoteBubbleQuery$Parameters", "PolarisProfilePageContentQuery$Parameters", "PolarisProfileStoryHighlightsTrayContentQuery$Parameters", "PolarisProfileSuggestedUsersWithPreloadableQuery$Parameters", "PolarisSchoolPartnerProfileBadgeQuery$Parameters", "PolarisSeoCrawlingPoolRootQuery$Parameters", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return {
            getPreloadProps: function(a) {
                var n = a.routeProps,
                    i = n.enable_highlights_query,
                    l = n.enable_seo_crawling_pool,
                    s = n.enable_suggested_users_query,
                    u = n.id,
                    c = {
                        userQuery: {
                            environmentProviderOptions: {
                                preloaderGroup: "ig_web_profile_header"
                            },
                            parameters: r("PolarisProfilePageContentQuery$Parameters"),
                            variables: {
                                enable_integrity_filters: !0,
                                id: u,
                                render_surface: "PROFILE"
                            }
                        }
                    };
                return r("gkx")("4150") && (c = babelHelpers.extends({}, c, {
                    profileNoteQuery: {
                        parameters: r("PolarisProfileNoteBubbleQuery$Parameters"),
                        variables: {
                            user_id: u
                        }
                    }
                })), i && (c = babelHelpers.extends({}, c, {
                    highlightsQuery: {
                        environmentProviderOptions: {
                            preloaderGroup: "ig_web_profile_highlights"
                        },
                        parameters: r("PolarisProfileStoryHighlightsTrayContentQuery$Parameters"),
                        variables: {
                            user_id: u
                        }
                    }
                })), l && (c = babelHelpers.extends({}, c, {
                    seoCrawlingPoolQuery: {
                        options: {},
                        parameters: r("PolarisSeoCrawlingPoolRootQuery$Parameters"),
                        variables: {
                            caller: "ig_profile"
                        }
                    }
                })), s && (c = babelHelpers.extends({}, c, {
                    suggestedUsersQuery: {
                        parameters: r("PolarisProfileSuggestedUsersWithPreloadableQuery$Parameters"),
                        variables: {
                            module: "profile",
                            target_id: u
                        }
                    }
                })), (r("gkx")("18833") || r("gkx")("18834")) && (c = babelHelpers.extends({}, c, {
                    creatorMarketplaceProfileBadgeQuery: {
                        parameters: r("PolarisCreatorMarketplaceProfileBadgeQuery$Parameters"),
                        variables: {
                            igid: u
                        }
                    }
                })), r("gkx")("18497") && (c = babelHelpers.extends({}, c, {
                    schoolPartnerProfileBadgeQuery: {
                        parameters: r("PolarisSchoolPartnerProfileBadgeQuery$Parameters"),
                        variables: {
                            igid: u
                        }
                    }
                })), {
                    entryPoints: {
                        contentEntryPoint: o("NestedRelayEntryPointBuilderUtils").NestedRelayEntryPoint({
                            entryPoint: {
                                getPreloadProps: t,
                                root: e
                            },
                            entryPointParams: a
                        })
                    },
                    queries: c
                }
            },
            root: r("JSResourceForInteraction")("PolarisProfileRoot.react").__setRef("buildPolarisProfileRoute.entrypoint")
        }
    }
    l.default = e
}), 98)