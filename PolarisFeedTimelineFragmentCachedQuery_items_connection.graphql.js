__d("PolarisFeedTimelineFragmentCachedQuery_items_connection.graphql", ["PolarisFeedRootPaginationCachedQuery_subscribe.graphql", "polarisFeedDedupeIdsResolver"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = ["xdt_api__v1__feed__timeline__connection"],
            t = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "pagination_source",
                storageKey: null
            },
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            },
            o = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "pk",
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "code",
                storageKey: null
            },
            i = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "taken_at",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "inventory_source",
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_audio",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            m = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "full_name",
                storageKey: null
            },
            p = {
                alias: null,
                args: null,
                concreteType: "XDTMediaNotesResponse",
                kind: "LinkedField",
                name: "media_notes",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTMediaNoteResponse",
                    kind: "LinkedField",
                    name: "items",
                    plural: !0,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "user_id",
                        storageKey: null
                    }, r, u, {
                        alias: null,
                        args: null,
                        concreteType: "XDTUserDict",
                        kind: "LinkedField",
                        name: "user",
                        plural: !1,
                        selections: [c, d, m],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "viewer_has_liked",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTNoteEmojiReactionInfo",
                        kind: "LinkedField",
                        name: "reactions",
                        plural: !0,
                        selections: [{
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "user",
                            plural: !1,
                            selections: [r, d, m, c],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "emoji",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "reaction_type",
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            },
            _ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "width",
                storageKey: null
            },
            f = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null
            },
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            h = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "type",
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                concreteType: "XDTVideoVersion",
                kind: "LinkedField",
                name: "video_versions",
                plural: !0,
                selections: [_, f, g, h],
                storageKey: null
            },
            C = {
                args: null,
                kind: "FragmentSpread",
                name: "PolarisFeedCardDetailsSection_media"
            },
            b = {
                args: null,
                kind: "FragmentSpread",
                name: "PolarisPostCaptionFragment_media"
            },
            v = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_dash_eligible",
                storageKey: null
            },
            S = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "number_of_qualities",
                storageKey: null
            },
            R = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_dash_manifest",
                storageKey: null
            },
            L = {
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
                    selections: [g, f, _],
                    storageKey: null
                }],
                storageKey: null
            },
            E = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_height",
                storageKey: null
            },
            k = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_width",
                storageKey: null
            },
            I = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "organic_tracking_token",
                storageKey: null
            },
            T = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_verified",
                storageKey: null
            },
            D = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: [o, m, c, d, {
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
                }, T, {
                    alias: null,
                    args: [{
                        kind: "Literal",
                        name: "fetch_latest_reel_media",
                        value: !0
                    }, {
                        kind: "Literal",
                        name: "include_logged_out_users",
                        value: !0
                    }],
                    kind: "ScalarField",
                    name: "latest_reel_media",
                    storageKey: "latest_reel_media(fetch_latest_reel_media:true,include_logged_out_users:true)"
                }],
                storageKey: null
            },
            x = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "comments_disabled",
                storageKey: null
            },
            $ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "like_and_view_counts_disabled",
                storageKey: null
            },
            P = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "can_viewer_reshare",
                storageKey: null
            },
            N = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "product_type",
                storageKey: null
            },
            M = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_type",
                storageKey: null
            },
            w = {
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
                        selections: [o, m, c, d, T],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            },
            A = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "title",
                storageKey: null
            },
            F = {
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
            },
            O = {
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
                }, F, {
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
                }, u, {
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
            },
            B = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "accessibility_caption",
                storageKey: null
            },
            W = {
                alias: null,
                args: null,
                concreteType: "XDTCommentDict",
                kind: "LinkedField",
                name: "headline",
                plural: !1,
                selections: [o, u],
                storageKey: null
            },
            q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "carousel_parent_id",
                storageKey: null
            },
            U = {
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
            },
            V = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "preview",
                storageKey: null
            },
            H = {
                alias: null,
                args: null,
                concreteType: "XDTMediaOverlayPayloadSchema",
                kind: "LinkedField",
                name: "media_overlay_info",
                plural: !1,
                selections: [O],
                storageKey: null
            },
            G = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_body",
                storageKey: null
            },
            z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_icon",
                storageKey: null
            },
            j = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_style",
                storageKey: null
            },
            K = [G, z, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_title",
                storageKey: null
            }, j, {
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
                selections: [r, u, {
                    alias: null,
                    args: null,
                    concreteType: "XDTFeedDemotionControlDict",
                    kind: "LinkedField",
                    name: "demotion_control",
                    plural: !1,
                    selections: [G, z, j],
                    storageKey: null
                }],
                storageKey: null
            }, A],
            Q = {
                alias: null,
                args: null,
                concreteType: "XDTFeedDemotionControlDict",
                kind: "LinkedField",
                name: "feed_recs_demotion_control",
                plural: !1,
                selections: K,
                storageKey: null
            },
            X = {
                alias: null,
                args: null,
                concreteType: "XDTFeedDemotionControlDict",
                kind: "LinkedField",
                name: "feed_demotion_control",
                plural: !1,
                selections: K,
                storageKey: null
            },
            Y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "ad_id",
                storageKey: null
            },
            J = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_id",
                storageKey: null
            },
            Z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "tracking_token",
                storageKey: null
            },
            ee = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "label",
                storageKey: null
            },
            te = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "link_text",
                storageKey: null
            },
            ne = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "dominant_color",
                storageKey: null
            },
            re = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "link",
                storageKey: null
            },
            oe = {
                alias: null,
                args: null,
                concreteType: "XDTMediaDict",
                kind: "LinkedField",
                name: "carousel_media",
                plural: !0,
                selections: [o, r, B, v, R, E, k, L, q, U, V, I, s, y, H],
                storageKey: null
            },
            ae = {
                alias: null,
                args: null,
                concreteType: "XDTMediaDict",
                kind: "LinkedField",
                name: "carousel_media",
                plural: !0,
                selections: [r, B, v, R, E, k, L, q, U, V, I, s, y, H],
                storageKey: null
            },
            ie = {
                alias: null,
                args: null,
                concreteType: "XDTAdInsertionItemClientDict",
                kind: "LinkedField",
                name: "ad",
                plural: !1,
                selections: [Y, J, Z, ee, {
                    alias: null,
                    args: null,
                    concreteType: "XDTMediaDict",
                    kind: "LinkedField",
                    name: "items",
                    plural: !0,
                    selections: [o, l, r, a, i, te, ne, re, s, y, C, b, v, S, R, L, E, k, I, D, x, $, P, N, M, w, H, ae, Q, X],
                    storageKey: null
                }],
                storageKey: null
            },
            le = {
                alias: null,
                args: null,
                concreteType: "XDTStoriesInFeedItem",
                kind: "LinkedField",
                name: "stories_netego",
                plural: !1,
                selections: [r, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "hide_unit_if_seen",
                    storageKey: null
                }, Z],
                storageKey: null
            },
            se = {
                alias: null,
                args: null,
                concreteType: "XDTBloksNetegoFeedItem",
                kind: "LinkedField",
                name: "bloks_netego",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "payload",
                    storageKey: null
                }, r],
                storageKey: null
            },
            ue = {
                alias: null,
                args: null,
                concreteType: "XDTSuggestedUsers",
                kind: "LinkedField",
                name: "suggested_users",
                plural: !1,
                selections: [r, {
                    alias: null,
                    args: null,
                    concreteType: "XDTSuggestedUserTypedDict",
                    kind: "LinkedField",
                    name: "suggestions",
                    plural: !0,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTUserDict",
                        kind: "LinkedField",
                        name: "user",
                        plural: !1,
                        selections: [o],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "social_context",
                        storageKey: null
                    }],
                    storageKey: null
                }, Z, h],
                storageKey: null
            };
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
            }, {
                kind: "RootArgument",
                name: "variant"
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
                    operation: n("PolarisFeedRootPaginationCachedQuery_subscribe.graphql")
                }
            },
            name: "PolarisFeedTimelineFragmentCachedQuery_items_connection",
            selections: [{
                alias: "xdt_api__v1__feed__timeline__connection",
                args: [{
                    kind: "Variable",
                    name: "_variant",
                    variableName: "variant"
                }],
                concreteType: "XDTFeedTimelineResponseConnection",
                kind: "LinkedField",
                name: "__PolarisFeedPage__xdt_api__v1__feed__timeline__connection_connection",
                plural: !1,
                selections: [t, {
                    alias: null,
                    args: null,
                    fragment: {
                        args: null,
                        kind: "FragmentSpread",
                        name: "polarisFeedDedupeIdsResolver"
                    },
                    kind: "RelayResolver",
                    name: "client__feedDedupedIds",
                    resolverModule: n("polarisFeedDedupeIdsResolver").client__feedDedupedIds,
                    path: "xdt_api__v1__feed__timeline__connection.client__feedDedupedIds"
                }, {
                    alias: null,
                    args: null,
                    concreteType: "XDTFeedTimelineResponseEdge",
                    kind: "LinkedField",
                    name: "edges",
                    plural: !0,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTFeedItem",
                        kind: "LinkedField",
                        name: "node",
                        plural: !1,
                        selections: [{
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisVirtualFeed_fragment"
                        }, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisFeedPageAds_fragment"
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaDict",
                            kind: "LinkedField",
                            name: "media",
                            plural: !1,
                            selections: [r, o, a, i, l, s, p, y, C, b, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "is_shared_from_basel",
                                storageKey: null
                            }, v, S, R, L, E, k, I, D, x, $, P, N, M, w, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaOverlayPayloadSchema",
                                kind: "LinkedField",
                                name: "media_overlay_info",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "overlay_type",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "overlay_layout",
                                    storageKey: null
                                }, A, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "description",
                                    storageKey: null
                                }, F, O],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaDict",
                                kind: "LinkedField",
                                name: "carousel_media",
                                plural: !0,
                                selections: [r, o, M, B, v, R, E, k, L, W, q, U, V, I, s, y, H],
                                storageKey: null
                            }, Q, X],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTAdInsertionItemClientDict",
                            kind: "LinkedField",
                            name: "ad",
                            plural: !1,
                            selections: [Y, J, Z, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "primary_media_id",
                                storageKey: null
                            }, ee, {
                                alias: null,
                                args: null,
                                concreteType: "XDTIGTransparencyAndControlDisclaimerData",
                                kind: "LinkedField",
                                name: "ig_transparency_and_control_disclaimer_data",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTIGAdTransparencyDisclaimerInfoDict",
                                    kind: "LinkedField",
                                    name: "disclaimers",
                                    plural: !0,
                                    selections: [ee, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "label_id",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "placement",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaDict",
                                kind: "LinkedField",
                                name: "items",
                                plural: !0,
                                selections: [W, l, o, r, a, i, te, ne, re, s, p, y, C, b, v, S, R, L, E, k, I, D, x, $, P, N, M, w, H, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaDict",
                                    kind: "LinkedField",
                                    name: "carousel_media",
                                    plural: !0,
                                    selections: [o, r, B, v, R, E, k, L, q, W, U, V, I, s, y, H],
                                    storageKey: null
                                }, Q, X],
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTExploreStory",
                            kind: "LinkedField",
                            name: "explore_story",
                            plural: !1,
                            selections: [l, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaDict",
                                kind: "LinkedField",
                                name: "media",
                                plural: !1,
                                selections: [r, o, l, a, i, s, p, y, C, b, v, S, R, L, E, k, I, D, x, $, P, N, M, w, H, oe, Q, X],
                                storageKey: null
                            }, ie],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTEndOfFeedDemarcator",
                            kind: "LinkedField",
                            name: "end_of_feed_demarcator",
                            plural: !1,
                            selections: [r, {
                                alias: null,
                                args: null,
                                concreteType: "XDTGroupSet",
                                kind: "LinkedField",
                                name: "group_set",
                                plural: !1,
                                selections: [r, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "active_group_id",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "connected_group_id",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTGroupType",
                                    kind: "LinkedField",
                                    name: "groups",
                                    plural: !0,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "next_max_id",
                                        storageKey: null
                                    }, r, t, A, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTFeedItem",
                                        kind: "LinkedField",
                                        name: "feed_items",
                                        plural: !0,
                                        selections: [{
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTMediaDict",
                                            kind: "LinkedField",
                                            name: "media",
                                            plural: !1,
                                            selections: [o, r, l, a, i, s, p, y, C, b, v, S, R, L, E, k, I, D, x, $, P, N, M, w, H, oe, Q, X],
                                            storageKey: null
                                        }, ie, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTExploreStory",
                                            kind: "LinkedField",
                                            name: "explore_story",
                                            plural: !1,
                                            selections: [l, {
                                                alias: null,
                                                args: null,
                                                concreteType: "XDTMediaDict",
                                                kind: "LinkedField",
                                                name: "media",
                                                plural: !1,
                                                selections: [o, r, l, a, i, s, p, y, C, b, v, S, R, L, E, k, I, D, x, $, P, N, M, w, H, {
                                                    alias: null,
                                                    args: null,
                                                    concreteType: "XDTMediaDict",
                                                    kind: "LinkedField",
                                                    name: "carousel_media",
                                                    plural: !0,
                                                    selections: [r, o, B, v, R, E, k, L, q, U, V, I, s, y, H],
                                                    storageKey: null
                                                }, Q, X],
                                                storageKey: null
                                            }, {
                                                alias: null,
                                                args: null,
                                                concreteType: "XDTAdInsertionItemClientDict",
                                                kind: "LinkedField",
                                                name: "ad",
                                                plural: !1,
                                                selections: [Y, J, Z, ee, {
                                                    alias: null,
                                                    args: null,
                                                    concreteType: "XDTMediaDict",
                                                    kind: "LinkedField",
                                                    name: "items",
                                                    plural: !0,
                                                    selections: [l, o, r, a, i, te, ne, re, s, y, C, b, v, S, R, L, E, k, I, D, x, $, P, N, M, w, H, ae, Q, X],
                                                    storageKey: null
                                                }],
                                                storageKey: null
                                            }],
                                            storageKey: null
                                        }, le, se, ue],
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }],
                                storageKey: null
                            }],
                            storageKey: null
                        }, le, ue, se, {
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
                        name: "has_next_page",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "end_cursor",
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
                }, {
                    args: null,
                    kind: "FragmentSpread",
                    name: "PolarisMediaPrefetchContainer_fragment"
                }],
                storageKey: null
            }],
            type: "Query",
            abstractKey: null
        }
    })();
    a.exports = e
}), null)