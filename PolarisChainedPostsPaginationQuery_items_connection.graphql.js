__d("PolarisChainedPostsPaginationQuery_items_connection.graphql", ["PolarisChainedPostsPaginationQuery_subscribe.graphql"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = ["xdt_api__v1__discover__chaining_experience_feed_connection"],
            t = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            },
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "pk",
                storageKey: null
            },
            o = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "width",
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null
            },
            i = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                concreteType: "XDTVideoVersion",
                kind: "LinkedField",
                name: "video_versions",
                plural: !0,
                selections: [o, a, i, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "type",
                    storageKey: null
                }],
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_dash_eligible",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_dash_manifest",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                concreteType: "XDTImageVersion2",
                kind: "LinkedField",
                name: "image_versions2",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTImageCandidate",
                    kind: "LinkedField",
                    name: "candidates",
                    plural: !0,
                    selections: [i, a, o],
                    storageKey: null
                }],
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_height",
                storageKey: null
            },
            m = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_width",
                storageKey: null
            },
            p = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "organic_tracking_token",
                storageKey: null
            },
            _ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "full_name",
                storageKey: null
            },
            f = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            h = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_verified",
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            },
            C = {
                alias: null,
                args: null,
                concreteType: "XDTMediaOverlayPayloadSchema",
                kind: "LinkedField",
                name: "media_overlay_info",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTButtonSpec",
                    kind: "LinkedField",
                    name: "banner",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "action",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "action_url",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "button_type",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "has_chevron",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTIconSpec",
                        kind: "LinkedField",
                        name: "icon",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "icon_glyph",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "icon_type",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "name",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "src",
                            storageKey: null
                        }],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "is_text_centered",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "secondary_text",
                        storageKey: null
                    }, y, {
                        alias: null,
                        args: null,
                        concreteType: "XDTTextColorSpec",
                        kind: "LinkedField",
                        name: "text_color",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "dark",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "light",
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            },
            b = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_body",
                storageKey: null
            },
            v = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_icon",
                storageKey: null
            },
            S = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_style",
                storageKey: null
            },
            R = [b, v, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_title",
                storageKey: null
            }, S, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_title_style",
                storageKey: null
            }, {
                alias: null,
                args: null,
                concreteType: "XDTFollowUpOption",
                kind: "LinkedField",
                name: "followup_options",
                plural: !0,
                selections: [t, y, {
                    alias: null,
                    args: null,
                    concreteType: "XDTFeedDemotionControlDict",
                    kind: "LinkedField",
                    name: "demotion_control",
                    plural: !1,
                    selections: [b, v, S],
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            argumentDefinitions: [{
                kind: "RootArgument",
                name: "after"
            }, {
                kind: "RootArgument",
                name: "before"
            }, {
                kind: "RootArgument",
                name: "data"
            }, {
                kind: "RootArgument",
                name: "first"
            }, {
                kind: "RootArgument",
                name: "last"
            }],
            kind: "Fragment",
            metadata: {
                connection: [{
                    count: null,
                    cursor: null,
                    direction: "bidirectional",
                    path: e
                }],
                refetch: {
                    connection: {
                        forward: {
                            count: "first",
                            cursor: "after"
                        },
                        backward: {
                            count: "last",
                            cursor: "before"
                        },
                        path: e
                    },
                    fragmentPathInResult: [],
                    operation: n("PolarisChainedPostsPaginationQuery_subscribe.graphql")
                }
            },
            name: "PolarisChainedPostsPaginationQuery_items_connection",
            selections: [{
                alias: "xdt_api__v1__discover__chaining_experience_feed_connection",
                args: null,
                concreteType: "XDTChainingExperienceFeedConnectionResponse",
                kind: "LinkedField",
                name: "__PolarisChainedPostsPaginationQuery_xdt_api__v1__discover__chaining_experience_feed_connection_connection",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTChainingExperienceFeedResponseEdge",
                    kind: "LinkedField",
                    name: "edges",
                    plural: !0,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTChainingFeedItem",
                        kind: "LinkedField",
                        name: "node",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaDict",
                            kind: "LinkedField",
                            name: "media_or_ad",
                            plural: !1,
                            selections: [t, r, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "code",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "taken_at",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "inventory_source",
                                storageKey: null
                            }, l, s, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "number_of_qualities",
                                storageKey: null
                            }, u, c, d, m, p, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "user",
                                plural: !1,
                                selections: [r, _, f, g, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_private",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_embeds_disabled",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_unpublished",
                                    storageKey: null
                                }, h],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "comments_disabled",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "like_and_view_counts_disabled",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "can_viewer_reshare",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "product_type",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "media_type",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "has_audio",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserTagInfosDict",
                                kind: "LinkedField",
                                name: "usertags",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserTagInfoDict",
                                    kind: "LinkedField",
                                    name: "in",
                                    plural: !0,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTUserDict",
                                        kind: "LinkedField",
                                        name: "user",
                                        plural: !1,
                                        selections: [r, _, f, g, h],
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }],
                                storageKey: null
                            }, C, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaDict",
                                kind: "LinkedField",
                                name: "carousel_media",
                                plural: !0,
                                selections: [t, r, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "accessibility_caption",
                                    storageKey: null
                                }, s, u, d, m, c, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "carousel_parent_id",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTSharingFrictionInfo",
                                    kind: "LinkedField",
                                    name: "sharing_friction_info",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "bloks_app_url",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "should_have_sharing_friction",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "preview",
                                    storageKey: null
                                }, p, l, C],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTFeedDemotionControlDict",
                                kind: "LinkedField",
                                name: "feed_recs_demotion_control",
                                plural: !1,
                                selections: R,
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTFeedDemotionControlDict",
                                kind: "LinkedField",
                                name: "feed_demotion_control",
                                plural: !1,
                                selections: R,
                                storageKey: null
                            }, {
                                args: null,
                                kind: "FragmentSpread",
                                name: "PolarisMobilePostFragment"
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "__typename",
                            storageKey: null
                        }],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "cursor",
                        storageKey: null
                    }],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: "XDTPageInfo",
                    kind: "LinkedField",
                    name: "page_info",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "end_cursor",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "has_next_page",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "has_previous_page",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "start_cursor",
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            }],
            type: "Query",
            abstractKey: null
        }
    })();
    a.exports = e
}), null)