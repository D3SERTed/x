__d("PolarisProfilePostsTabContentFragment.graphql", ["PolarisProfilePostsTabContentQuery_connection.graphql"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = ["xdt_api__v1__feed__user_timeline_graphql_connection"],
            t = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "pk",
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
                name: "text",
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "title",
                storageKey: null
            },
            i = [a],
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
                name: "width",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                concreteType: "XDTVideoVersion",
                kind: "LinkedField",
                name: "video_versions",
                plural: !0,
                selections: [s, u, c, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "type",
                    storageKey: null
                }],
                storageKey: null
            },
            m = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_dash_eligible",
                storageKey: null
            },
            p = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_dash_manifest",
                storageKey: null
            },
            _ = {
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
                    selections: [c, u, s],
                    storageKey: null
                }],
                storageKey: null
            },
            f = {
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
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            h = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "__typename",
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_height",
                storageKey: null
            },
            C = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_width",
                storageKey: null
            },
            b = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "organic_tracking_token",
                storageKey: null
            },
            v = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            S = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_private",
                storageKey: null
            },
            R = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_embeds_disabled",
                storageKey: null
            },
            L = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_unpublished",
                storageKey: null
            },
            E = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_verified",
                storageKey: null
            },
            k = [t, v, L, g],
            I = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "name",
                storageKey: null
            },
            T = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "preview",
                storageKey: null
            },
            D = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_type",
                storageKey: null
            },
            x = {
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
                        selections: [t, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "full_name",
                            storageKey: null
                        }, g, v, E],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "position",
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            },
            $ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action",
                storageKey: null
            },
            P = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action_url",
                storageKey: null
            },
            N = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "button_type",
                storageKey: null
            },
            M = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_chevron",
                storageKey: null
            },
            w = {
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
                }, I, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "src",
                    storageKey: null
                }],
                storageKey: null
            },
            A = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_text_centered",
                storageKey: null
            },
            F = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "secondary_text",
                storageKey: null
            },
            O = [{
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
            B = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "text_color",
                plural: !1,
                selections: O,
                storageKey: null
            },
            W = {
                alias: null,
                args: null,
                concreteType: "XDTBloksRenderResponse",
                kind: "LinkedField",
                name: "bloks_data",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "layout",
                    storageKey: null
                }],
                storageKey: null
            },
            q = [$, P, N, M, w, A, F, {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "secondary_text_color",
                plural: !1,
                selections: O,
                storageKey: null
            }, o, B],
            U = {
                alias: null,
                args: null,
                concreteType: "XDTButtonSpec",
                kind: "LinkedField",
                name: "buttons",
                plural: !0,
                selections: q,
                storageKey: null
            },
            V = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "description",
                storageKey: null
            },
            H = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "misinformation_type",
                storageKey: null
            },
            G = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_applied_timestamp",
                storageKey: null
            },
            z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_layout",
                storageKey: null
            },
            j = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_type",
                storageKey: null
            },
            K = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "session_id",
                storageKey: null
            },
            Q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "sub_category",
                storageKey: null
            },
            X = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "carousel_parent_id",
                storageKey: null
            },
            Y = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: [r],
                storageKey: null
            },
            J = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_mute_audio",
                storageKey: null
            },
            Z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_mute_audio_reason",
                storageKey: null
            },
            ee = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_trending_in_clips",
                storageKey: null
            },
            te = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_explicit",
                storageKey: null
            },
            ne = [g],
            re = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "attribution_type",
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
                name: "username"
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
                    operation: n("PolarisProfilePostsTabContentQuery_connection.graphql")
                }
            },
            name: "PolarisProfilePostsTabContentFragment",
            selections: [{
                alias: "xdt_api__v1__feed__user_timeline_graphql_connection",
                args: [{
                    kind: "Variable",
                    name: "username",
                    variableName: "username"
                }],
                concreteType: "XDTProfileFeedConnection",
                kind: "LinkedField",
                name: "__PolarisProfilePostsTabContentQuery_connection_xdt_api__v1__feed__user_timeline_graphql_connection_connection",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTProfileFeedEdge",
                    kind: "LinkedField",
                    name: "edges",
                    plural: !0,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTMediaDict",
                        kind: "LinkedField",
                        name: "node",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "code",
                            storageKey: null
                        }, t, r, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "ad_id",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "boosted_status",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "boost_unavailable_identifier",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "boost_unavailable_reason",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTCommentDict",
                            kind: "LinkedField",
                            name: "caption",
                            plural: !1,
                            selections: [{
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "has_translation",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "created_at",
                                storageKey: null
                            }, t, o],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "caption_is_edited",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTFeedDemotionControlDict",
                            kind: "LinkedField",
                            name: "feed_demotion_control",
                            plural: !1,
                            selections: i,
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTFeedDemotionControlDict",
                            kind: "LinkedField",
                            name: "feed_recs_demotion_control",
                            plural: !1,
                            selections: i,
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "taken_at",
                            storageKey: null
                        }, l, d, m, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "number_of_qualities",
                            storageKey: null
                        }, p, _, f, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "is_paid_partnership",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTSponsorTag",
                            kind: "LinkedField",
                            name: "sponsor_tags",
                            plural: !0,
                            selections: [{
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "is_pending",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "sponsor",
                                plural: !1,
                                selections: [t, g],
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTAffiliateInfo",
                            kind: "LinkedField",
                            name: "affiliate_info",
                            plural: !1,
                            selections: [h],
                            storageKey: null
                        }, y, C, b, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "link",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTStoryCTADict",
                            kind: "LinkedField",
                            name: "story_cta",
                            plural: !0,
                            selections: [{
                                alias: null,
                                args: null,
                                concreteType: "XDTAdLink",
                                kind: "LinkedField",
                                name: "links",
                                plural: !0,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "webUri",
                                    storageKey: null
                                }],
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "user",
                            plural: !1,
                            selections: [t, v, g, S, R, L, E, {
                                alias: null,
                                args: null,
                                concreteType: "XDTRelationshipInfoDict",
                                kind: "LinkedField",
                                name: "friendship_status",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "following",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_bestie",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_feed_favorite",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_restricted",
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "latest_besties_reel_media",
                                storageKey: null
                            }, {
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
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "live_broadcast_visibility",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "live_broadcast_id",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "seen",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "show_account_transparency_details",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "transparency_product",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "transparency_product_enabled",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "transparency_label",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "ai_agent_owner_username",
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "group",
                            plural: !1,
                            selections: [t, g, v, S, R, L],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "coauthor_producers",
                            plural: !0,
                            selections: k,
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "invited_coauthor_producers",
                            plural: !0,
                            selections: k,
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaFollowHashtagInfo",
                            kind: "LinkedField",
                            name: "follow_hashtag_info",
                            plural: !1,
                            selections: [I, v],
                            storageKey: null
                        }, a, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "comment_count",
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
                            name: "commenting_disabled_for_viewer",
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
                            name: "has_liked",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "top_likers",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "facepile_top_likers",
                            plural: !0,
                            selections: [v, t, g],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "like_count",
                            storageKey: null
                        }, T, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "can_see_insights_as_brand",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTSocialContextInfo",
                            kind: "LinkedField",
                            name: "social_context",
                            plural: !0,
                            selections: [{
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "social_context_type",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "social_context_users_count",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "social_context_facepile_users",
                                plural: !0,
                                selections: [v, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "pk_id",
                                    storageKey: null
                                }, g],
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "view_count",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "can_reshare",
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
                            name: "ig_media_sharing_disabled",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "photo_of_you",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "product_type",
                            storageKey: null
                        }, D, x, {
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaOverlayPayloadSchema",
                            kind: "LinkedField",
                            name: "media_overlay_info",
                            plural: !1,
                            selections: [a, {
                                alias: null,
                                args: null,
                                concreteType: "XDTButtonSpec",
                                kind: "LinkedField",
                                name: "banner",
                                plural: !1,
                                selections: [$, P, N, M, w, A, F, o, B],
                                storageKey: null
                            }, W, U, V, w, H, G, z, j, K, Q],
                            storageKey: null
                        }, X, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "carousel_media_count",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaDict",
                            kind: "LinkedField",
                            name: "carousel_media",
                            plural: !0,
                            selections: [r, t, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "accessibility_caption",
                                storageKey: null
                            }, m, p, D, y, C, l, Y, x, _, X, f, T, b, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "saved_collection_ids",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "has_viewer_saved",
                                storageKey: null
                            }, d, {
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
                                    selections: q,
                                    storageKey: null
                                }, W, U, V, w, H, G, z, j, K, Q, a],
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTLocationDict",
                            kind: "LinkedField",
                            name: "location",
                            plural: !1,
                            selections: [t, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "lat",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "lng",
                                storageKey: null
                            }, I, v],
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
                            kind: "ScalarField",
                            name: "is_shared_from_basel",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTClipsMetadataDict",
                            kind: "LinkedField",
                            name: "clips_metadata",
                            plural: !1,
                            selections: [{
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "audio_type",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTClipsAchievementsInfo",
                                kind: "LinkedField",
                                name: "achievements_info",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "show_achievements",
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMusicInfo",
                                kind: "LinkedField",
                                name: "music_info",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMusicConsumptionInfoDict",
                                    kind: "LinkedField",
                                    name: "music_consumption_info",
                                    plural: !1,
                                    selections: [J, Z, ee],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTTrackData",
                                    kind: "LinkedField",
                                    name: "music_asset_info",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "audio_cluster_id",
                                        storageKey: null
                                    }, a, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "display_artist",
                                        storageKey: null
                                    }, te],
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTOriginalSoundData",
                                kind: "LinkedField",
                                name: "original_sound_info",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "original_audio_title",
                                    storageKey: null
                                }, J, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "audio_asset_id",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTOriginalSoundConsumptionInfo",
                                    kind: "LinkedField",
                                    name: "consumption_info",
                                    plural: !1,
                                    selections: [ee, Z, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "should_mute_audio_reason_type",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "ig_artist",
                                    plural: !1,
                                    selections: ne,
                                    storageKey: null
                                }, te],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTOriginalityInfo",
                                kind: "LinkedField",
                                name: "originality_info",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTROriginalitySourceMediaInfo",
                                    kind: "LinkedField",
                                    name: "original_media",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "shortcode",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTUserDict",
                                        kind: "LinkedField",
                                        name: "user",
                                        plural: !1,
                                        selections: ne,
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }],
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTClipsAppAttribution",
                            kind: "LinkedField",
                            name: "clips_attribution_info",
                            plural: !1,
                            selections: [{
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "attribution_app_id",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "attribution_app_name",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTClipsPivotPageHeader",
                                kind: "LinkedField",
                                name: "pivot_page_header",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "developer_app_logo_url",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "media_count",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "content_url",
                                    storageKey: null
                                }],
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaAttributionData",
                            kind: "LinkedField",
                            name: "media_attributions_data",
                            plural: !0,
                            selections: [{
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "display_text",
                                storageKey: null
                            }, re],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTWearablesAppAttribution",
                            kind: "LinkedField",
                            name: "wearable_attribution_info",
                            plural: !1,
                            selections: [{
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "attribution_title",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "attribution_cta_action_url",
                                storageKey: null
                            }, re],
                            storageKey: null
                        }, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisProfilePostsGrid_media"
                        }, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisProfileTabVirtualFeed_items"
                        }, h],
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
                }, {
                    kind: "ClientExtension",
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "__id",
                        storageKey: null
                    }]
                }],
                storageKey: null
            }, {
                alias: null,
                args: null,
                concreteType: "XDTViewer",
                kind: "LinkedField",
                name: "xdt_viewer",
                plural: !1,
                selections: [Y],
                storageKey: null
            }],
            type: "Query",
            abstractKey: null
        }
    })();
    a.exports = e
}), null)