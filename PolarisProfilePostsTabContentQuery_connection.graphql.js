__d("PolarisProfilePostsTabContentQuery_connection.graphql", ["PolarisProfilePostsTabContentQuery_connection_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "after"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "before"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "data"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "first"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "last"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "username"
            }],
            t = [{
                kind: "Variable",
                name: "after",
                variableName: "after"
            }, {
                kind: "Variable",
                name: "before",
                variableName: "before"
            }, {
                kind: "Variable",
                name: "data",
                variableName: "data"
            }, {
                kind: "Variable",
                name: "first",
                variableName: "first"
            }, {
                kind: "Variable",
                name: "last",
                variableName: "last"
            }, {
                kind: "Variable",
                name: "username",
                variableName: "username"
            }],
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "code",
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
                name: "id",
                storageKey: null
            },
            i = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "title",
                storageKey: null
            },
            s = [l],
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "taken_at",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "inventory_source",
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "width",
                storageKey: null
            },
            m = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null
            },
            p = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            _ = {
                alias: null,
                args: null,
                concreteType: "XDTVideoVersion",
                kind: "LinkedField",
                name: "video_versions",
                plural: !0,
                selections: [d, m, p, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "type",
                    storageKey: null
                }],
                storageKey: null
            },
            f = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_dash_eligible",
                storageKey: null
            },
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "number_of_qualities",
                storageKey: null
            },
            h = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_dash_manifest",
                storageKey: null
            },
            y = {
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
                    selections: [p, m, d],
                    storageKey: null
                }],
                storageKey: null
            },
            C = {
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
            b = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            v = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "full_name",
                storageKey: null
            },
            S = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            R = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_unpublished",
                storageKey: null
            },
            L = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "__typename",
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
                name: "link",
                storageKey: null
            },
            D = {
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
            },
            x = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_private",
                storageKey: null
            },
            $ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_embeds_disabled",
                storageKey: null
            },
            P = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_verified",
                storageKey: null
            },
            N = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "following",
                storageKey: null
            },
            M = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_bestie",
                storageKey: null
            },
            w = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_feed_favorite",
                storageKey: null
            },
            A = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_restricted",
                storageKey: null
            },
            F = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "show_account_transparency_details",
                storageKey: null
            },
            O = {
                alias: null,
                args: null,
                concreteType: "XDTRelationshipInfoDict",
                kind: "LinkedField",
                name: "friendship_status",
                plural: !1,
                selections: [N, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "blocking",
                    storageKey: null
                }, w, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "outgoing_request",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "followed_by",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "incoming_request",
                    storageKey: null
                }, A, M],
                storageKey: null
            },
            B = {
                alias: null,
                args: null,
                concreteType: "XDTSupervisionInfo",
                kind: "LinkedField",
                name: "supervision_info",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "is_guardian_of_viewer",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "is_supervised_by_viewer",
                    storageKey: null
                }],
                storageKey: null
            },
            W = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "name",
                storageKey: null
            },
            q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_liked",
                storageKey: null
            },
            U = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "like_count",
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
                kind: "ScalarField",
                name: "product_type",
                storageKey: null
            },
            G = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_type",
                storageKey: null
            },
            z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "position",
                storageKey: null
            },
            j = {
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
                        selections: [o, v, b, S, P, a],
                        storageKey: null
                    }, z],
                    storageKey: null
                }],
                storageKey: null
            },
            K = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action",
                storageKey: null
            },
            Q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action_url",
                storageKey: null
            },
            X = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "button_type",
                storageKey: null
            },
            Y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_chevron",
                storageKey: null
            },
            J = {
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
                }, W, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "src",
                    storageKey: null
                }],
                storageKey: null
            },
            Z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_text_centered",
                storageKey: null
            },
            ee = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "secondary_text",
                storageKey: null
            },
            te = [{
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
            ne = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "text_color",
                plural: !1,
                selections: te,
                storageKey: null
            },
            re = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "secondary_text_color",
                plural: !1,
                selections: te,
                storageKey: null
            },
            oe = {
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
            ae = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "description",
                storageKey: null
            },
            ie = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "misinformation_type",
                storageKey: null
            },
            le = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_applied_timestamp",
                storageKey: null
            },
            se = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_layout",
                storageKey: null
            },
            ue = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_type",
                storageKey: null
            },
            ce = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "session_id",
                storageKey: null
            },
            de = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "sub_category",
                storageKey: null
            },
            me = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "carousel_parent_id",
                storageKey: null
            },
            pe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "accessibility_caption",
                storageKey: null
            },
            _e = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "saved_collection_ids",
                storageKey: null
            },
            fe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_viewer_saved",
                storageKey: null
            },
            ge = [K, Q, X, Y, J, Z, ee, re, i, ne],
            he = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "display_uri",
                storageKey: null
            },
            ye = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "previous_submitter",
                plural: !1,
                selections: [b, S, a],
                storageKey: null
            },
            Ce = [a],
            be = {
                name: "client__relayID",
                args: null,
                fragment: {
                    kind: "InlineFragment",
                    selections: Ce,
                    type: "XDTMediaDict",
                    abstractKey: null
                },
                kind: "RelayResolver",
                storageKey: null,
                isOutputType: !0
            },
            ve = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "logging_info_token",
                storageKey: null
            },
            Se = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_mute_audio",
                storageKey: null
            },
            Re = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_mute_audio_reason",
                storageKey: null
            },
            Le = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_trending_in_clips",
                storageKey: null
            },
            Ee = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_explicit",
                storageKey: null
            },
            ke = [b, a],
            Ie = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "attribution_type",
                storageKey: null
            },
            Te = {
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
                    selections: [m, p, d],
                    storageKey: null
                }],
                storageKey: null
            },
            De = [{
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "crop_bottom",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "crop_left",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "crop_right",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "crop_top",
                storageKey: null
            }],
            xe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "user_id",
                storageKey: null
            },
            $e = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: [a, S, v, b],
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisProfilePostsTabContentQuery_connection",
                selections: [{
                    args: null,
                    kind: "FragmentSpread",
                    name: "PolarisProfilePostsTabContentFragment"
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisProfilePostsTabContentQuery_connection",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XDTProfileFeedConnection",
                    kind: "LinkedField",
                    name: "xdt_api__v1__feed__user_timeline_graphql_connection",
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
                            selections: [r, o, a, {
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
                                }, o, i, {
                                    kind: "ClientExtension",
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "show_translation",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "translated_text",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "loading_translation",
                                        storageKey: null
                                    }]
                                }],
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
                                selections: s,
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTFeedDemotionControlDict",
                                kind: "LinkedField",
                                name: "feed_recs_demotion_control",
                                plural: !1,
                                selections: s,
                                storageKey: null
                            }, u, c, _, f, g, h, y, C, {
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
                                    selections: [o, b, a, v, S, R],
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
                                selections: [L],
                                storageKey: null
                            }, E, k, I, T, D, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "user",
                                plural: !1,
                                selections: [o, S, b, x, $, R, P, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTRelationshipInfoDict",
                                    kind: "LinkedField",
                                    name: "friendship_status",
                                    plural: !1,
                                    selections: [N, M, w, A],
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
                                }, F, {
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
                                }, a, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTProfilePicUrlInfo",
                                    kind: "LinkedField",
                                    name: "hd_profile_pic_url_info",
                                    plural: !1,
                                    selections: [p],
                                    storageKey: null
                                }, v, L],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "group",
                                plural: !1,
                                selections: [o, b, S, x, $, R, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "coauthor_producers",
                                plural: !0,
                                selections: [o, S, R, b, a, L, v, P, O, B],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "invited_coauthor_producers",
                                plural: !0,
                                selections: [o, S, R, b, a, v, P],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaFollowHashtagInfo",
                                kind: "LinkedField",
                                name: "follow_hashtag_info",
                                plural: !1,
                                selections: [W, S, a, L],
                                storageKey: null
                            }, l, {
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
                            }, q, {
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
                                selections: [S, o, b, a],
                                storageKey: null
                            }, U, V, {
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
                                    selections: [S, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "pk_id",
                                        storageKey: null
                                    }, b, a, {
                                        alias: "userID",
                                        args: null,
                                        kind: "ScalarField",
                                        name: "pk_id",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, L],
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
                            }, H, G, j, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaOverlayPayloadSchema",
                                kind: "LinkedField",
                                name: "media_overlay_info",
                                plural: !1,
                                selections: [l, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTButtonSpec",
                                    kind: "LinkedField",
                                    name: "banner",
                                    plural: !1,
                                    selections: [K, Q, X, Y, J, Z, ee, i, ne, re],
                                    storageKey: null
                                }, oe, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTButtonSpec",
                                    kind: "LinkedField",
                                    name: "buttons",
                                    plural: !0,
                                    selections: [K, Q, X, Y, J, Z, ee, re, i, ne, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "headline_text",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, ae, J, ie, le, se, ue, ce, de, L],
                                storageKey: null
                            }, me, {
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
                                selections: [a, o, pe, f, h, G, E, k, c, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "user",
                                    plural: !1,
                                    selections: [a, o],
                                    storageKey: null
                                }, j, y, me, C, V, I, _e, fe, _, {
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
                                        selections: ge,
                                        storageKey: null
                                    }, oe, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTButtonSpec",
                                        kind: "LinkedField",
                                        name: "buttons",
                                        plural: !0,
                                        selections: ge,
                                        storageKey: null
                                    }, ae, J, ie, le, se, ue, ce, de, l],
                                    storageKey: null
                                }, r, he, g, H, u, ye, T, D, q, U, be, ve],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTLocationDict",
                                kind: "LinkedField",
                                name: "location",
                                plural: !1,
                                selections: [o, {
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
                                }, W, S, L],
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
                                        selections: [Se, Re, Le],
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
                                        }, l, {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "display_artist",
                                            storageKey: null
                                        }, Ee],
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
                                    }, Se, {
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
                                        selections: [Le, Re, {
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
                                        selections: ke,
                                        storageKey: null
                                    }, Ee],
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
                                            selections: ke,
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_shared_to_fb",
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
                                }, Ie],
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
                                }, Ie],
                                storageKey: null
                            }, pe, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "audience",
                                storageKey: null
                            }, he, {
                                name: "client__srcSet",
                                args: null,
                                fragment: {
                                    kind: "InlineFragment",
                                    selections: [G, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTMediaDict",
                                        kind: "LinkedField",
                                        name: "carousel_media",
                                        plural: !0,
                                        selections: [Te, a],
                                        storageKey: null
                                    }, Te],
                                    type: "XDTMediaDict",
                                    abstractKey: null
                                },
                                kind: "RelayResolver",
                                storageKey: null,
                                isOutputType: !0
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaCroppingInfo",
                                kind: "LinkedField",
                                name: "media_cropping_info",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaCroppingCoordinates",
                                    kind: "LinkedField",
                                    name: "square_crop",
                                    plural: !1,
                                    selections: De,
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaCroppingCoordinates",
                                    kind: "LinkedField",
                                    name: "four_by_three_crop",
                                    plural: !1,
                                    selections: De,
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "profile_grid_thumbnail_fitting_style",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTSpritesheetInfo",
                                kind: "LinkedField",
                                name: "thumbnails",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "sprite_height",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "sprite_urls",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "sprite_width",
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "timeline_pinned_user_ids",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUpcomingEventDict",
                                kind: "LinkedField",
                                name: "upcoming_event",
                                plural: !1,
                                selections: [L, a],
                                storageKey: null
                            }, {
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
                                    selections: [xe, i, a],
                                    storageKey: null
                                }],
                                storageKey: null
                            }, ve, {
                                alias: null,
                                args: null,
                                concreteType: "XDTExploreDict",
                                kind: "LinkedField",
                                name: "explore",
                                plural: !1,
                                selections: s,
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "main_feed_carousel_starting_media_id",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "is_seen",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTLazyFloatingContextItem",
                                kind: "LinkedField",
                                name: "floating_context_items",
                                plural: !0,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "floating_context_item_type",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaNoteResponse",
                                    kind: "LinkedField",
                                    name: "media_note",
                                    plural: !1,
                                    selections: [a, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "media_id",
                                        storageKey: null
                                    }, i, xe, {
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
                                        selections: [$e, {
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
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTUserDict",
                                        kind: "LinkedField",
                                        name: "user",
                                        plural: !1,
                                        selections: [xe, S, v, b, a],
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTCommentDict",
                                    kind: "LinkedField",
                                    name: "comment",
                                    plural: !1,
                                    selections: [i, o],
                                    storageKey: null
                                }, $e],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "open_carousel_submission_state",
                                storageKey: null
                            }, ye, be, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "all_previous_submitters",
                                plural: !0,
                                selections: [L, a, o, b, S, v, P, O, B],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTCommentDict",
                                kind: "LinkedField",
                                name: "headline",
                                plural: !1,
                                selections: [o, i],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "hidden_likes_string_variant",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "fb_like_count",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTCrosspostMetadataDict",
                                kind: "LinkedField",
                                name: "crosspost_metadata",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_feedback_aggregated",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_feed_feedback_aggregated",
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "enable_media_notes_production",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "media_repost_count",
                                storageKey: null
                            }, _e, fe, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "owner",
                                plural: !1,
                                selections: [F, a],
                                storageKey: null
                            }, {
                                name: "client__usertags",
                                args: null,
                                fragment: {
                                    kind: "InlineFragment",
                                    selections: [{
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
                                            selections: [z, {
                                                alias: null,
                                                args: null,
                                                concreteType: "XDTUserDict",
                                                kind: "LinkedField",
                                                name: "user",
                                                plural: !1,
                                                selections: [o, v, P, S, b, a],
                                                storageKey: null
                                            }],
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }],
                                    type: "XDTMediaDict",
                                    abstractKey: null
                                },
                                kind: "RelayResolver",
                                storageKey: null,
                                isOutputType: !0
                            }, L],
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
                    args: t,
                    filters: ["username"],
                    handle: "connection",
                    key: "PolarisProfilePostsTabContentQuery_connection_xdt_api__v1__feed__user_timeline_graphql_connection",
                    kind: "LinkedHandle",
                    name: "xdt_api__v1__feed__user_timeline_graphql_connection"
                }, {
                    alias: null,
                    args: null,
                    concreteType: "XDTViewer",
                    kind: "LinkedField",
                    name: "xdt_viewer",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTUserDict",
                        kind: "LinkedField",
                        name: "user",
                        plural: !1,
                        selections: Ce,
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: n("PolarisProfilePostsTabContentQuery_connection_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__feed__user_timeline_graphql_connection", "xdt_viewer"]
                },
                name: "PolarisProfilePostsTabContentQuery_connection",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)