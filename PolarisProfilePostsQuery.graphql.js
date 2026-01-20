__d("PolarisProfilePostsQuery.graphql", ["PolarisProfilePostsQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "after"
            },
            t = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "before"
            },
            r = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "data"
            },
            o = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "first"
            },
            a = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "last"
            },
            i = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "username"
            },
            l = [{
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
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "code",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "pk",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            },
            m = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "title",
                storageKey: null
            },
            p = [m],
            _ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "taken_at",
                storageKey: null
            },
            f = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "inventory_source",
                storageKey: null
            },
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "width",
                storageKey: null
            },
            h = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            C = {
                alias: null,
                args: null,
                concreteType: "XDTVideoVersion",
                kind: "LinkedField",
                name: "video_versions",
                plural: !0,
                selections: [g, h, y, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "type",
                    storageKey: null
                }],
                storageKey: null
            },
            b = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_dash_eligible",
                storageKey: null
            },
            v = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "number_of_qualities",
                storageKey: null
            },
            S = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_dash_manifest",
                storageKey: null
            },
            R = {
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
                    selections: [y, h, g],
                    storageKey: null
                }],
                storageKey: null
            },
            L = {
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
            E = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            k = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "full_name",
                storageKey: null
            },
            I = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            T = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_unpublished",
                storageKey: null
            },
            D = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "__typename",
                storageKey: null
            },
            x = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_height",
                storageKey: null
            },
            $ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_width",
                storageKey: null
            },
            P = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "organic_tracking_token",
                storageKey: null
            },
            N = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "link",
                storageKey: null
            },
            M = {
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
            w = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_private",
                storageKey: null
            },
            A = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_embeds_disabled",
                storageKey: null
            },
            F = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_verified",
                storageKey: null
            },
            O = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "following",
                storageKey: null
            },
            B = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_bestie",
                storageKey: null
            },
            W = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_feed_favorite",
                storageKey: null
            },
            q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_restricted",
                storageKey: null
            },
            U = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "show_account_transparency_details",
                storageKey: null
            },
            V = {
                alias: null,
                args: null,
                concreteType: "XDTRelationshipInfoDict",
                kind: "LinkedField",
                name: "friendship_status",
                plural: !1,
                selections: [O, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "blocking",
                    storageKey: null
                }, W, {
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
                }, q, B],
                storageKey: null
            },
            H = {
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
            G = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "name",
                storageKey: null
            },
            z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_liked",
                storageKey: null
            },
            j = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "like_count",
                storageKey: null
            },
            K = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "preview",
                storageKey: null
            },
            Q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "product_type",
                storageKey: null
            },
            X = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_type",
                storageKey: null
            },
            Y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "position",
                storageKey: null
            },
            J = {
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
                        selections: [u, k, E, I, F, c],
                        storageKey: null
                    }, Y],
                    storageKey: null
                }],
                storageKey: null
            },
            Z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action",
                storageKey: null
            },
            ee = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action_url",
                storageKey: null
            },
            te = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "button_type",
                storageKey: null
            },
            ne = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_chevron",
                storageKey: null
            },
            re = {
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
                }, G, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "src",
                    storageKey: null
                }],
                storageKey: null
            },
            oe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_text_centered",
                storageKey: null
            },
            ae = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "secondary_text",
                storageKey: null
            },
            ie = [{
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
            le = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "text_color",
                plural: !1,
                selections: ie,
                storageKey: null
            },
            se = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "secondary_text_color",
                plural: !1,
                selections: ie,
                storageKey: null
            },
            ue = {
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
            ce = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "description",
                storageKey: null
            },
            de = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "misinformation_type",
                storageKey: null
            },
            me = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_applied_timestamp",
                storageKey: null
            },
            pe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_layout",
                storageKey: null
            },
            _e = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_type",
                storageKey: null
            },
            fe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "session_id",
                storageKey: null
            },
            ge = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "sub_category",
                storageKey: null
            },
            he = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "carousel_parent_id",
                storageKey: null
            },
            ye = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "accessibility_caption",
                storageKey: null
            },
            Ce = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "saved_collection_ids",
                storageKey: null
            },
            be = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_viewer_saved",
                storageKey: null
            },
            ve = [Z, ee, te, ne, re, oe, ae, se, d, le],
            Se = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "display_uri",
                storageKey: null
            },
            Re = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "previous_submitter",
                plural: !1,
                selections: [E, I, c],
                storageKey: null
            },
            Le = [c],
            Ee = {
                name: "client__relayID",
                args: null,
                fragment: {
                    kind: "InlineFragment",
                    selections: Le,
                    type: "XDTMediaDict",
                    abstractKey: null
                },
                kind: "RelayResolver",
                storageKey: null,
                isOutputType: !0
            },
            ke = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "logging_info_token",
                storageKey: null
            },
            Ie = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_mute_audio",
                storageKey: null
            },
            Te = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_mute_audio_reason",
                storageKey: null
            },
            De = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_trending_in_clips",
                storageKey: null
            },
            xe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_explicit",
                storageKey: null
            },
            $e = [E, c],
            Pe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "attribution_type",
                storageKey: null
            },
            Ne = {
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
                    selections: [h, y, g],
                    storageKey: null
                }],
                storageKey: null
            },
            Me = [{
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
            we = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "user_id",
                storageKey: null
            },
            Ae = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: [c, I, k, E],
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: [e, t, r, o, a, i],
                kind: "Fragment",
                metadata: null,
                name: "PolarisProfilePostsQuery",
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
                argumentDefinitions: [r, i, o, a, t, e],
                kind: "Operation",
                name: "PolarisProfilePostsQuery",
                selections: [{
                    alias: null,
                    args: l,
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
                            selections: [s, u, c, {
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
                                }, u, d, {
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
                                selections: p,
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTFeedDemotionControlDict",
                                kind: "LinkedField",
                                name: "feed_recs_demotion_control",
                                plural: !1,
                                selections: p,
                                storageKey: null
                            }, _, f, C, b, v, S, R, L, {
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
                                    selections: [u, E, c, k, I, T],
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
                                selections: [D],
                                storageKey: null
                            }, x, $, P, N, M, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "user",
                                plural: !1,
                                selections: [u, I, E, w, A, T, F, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTRelationshipInfoDict",
                                    kind: "LinkedField",
                                    name: "friendship_status",
                                    plural: !1,
                                    selections: [O, B, W, q],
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
                                }, U, {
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
                                }, c, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTProfilePicUrlInfo",
                                    kind: "LinkedField",
                                    name: "hd_profile_pic_url_info",
                                    plural: !1,
                                    selections: [y],
                                    storageKey: null
                                }, k, D],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "group",
                                plural: !1,
                                selections: [u, E, I, w, A, T, c],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "coauthor_producers",
                                plural: !0,
                                selections: [u, I, T, E, c, D, k, F, V, H],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "invited_coauthor_producers",
                                plural: !0,
                                selections: [u, I, T, E, c, k, F],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaFollowHashtagInfo",
                                kind: "LinkedField",
                                name: "follow_hashtag_info",
                                plural: !1,
                                selections: [G, I, c, D],
                                storageKey: null
                            }, m, {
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
                            }, z, {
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
                                selections: [I, u, E, c],
                                storageKey: null
                            }, j, K, {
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
                                    selections: [I, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "pk_id",
                                        storageKey: null
                                    }, E, c, {
                                        alias: "userID",
                                        args: null,
                                        kind: "ScalarField",
                                        name: "pk_id",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, D],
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
                            }, Q, X, J, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaOverlayPayloadSchema",
                                kind: "LinkedField",
                                name: "media_overlay_info",
                                plural: !1,
                                selections: [m, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTButtonSpec",
                                    kind: "LinkedField",
                                    name: "banner",
                                    plural: !1,
                                    selections: [Z, ee, te, ne, re, oe, ae, d, le, se],
                                    storageKey: null
                                }, ue, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTButtonSpec",
                                    kind: "LinkedField",
                                    name: "buttons",
                                    plural: !0,
                                    selections: [Z, ee, te, ne, re, oe, ae, se, d, le, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "headline_text",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, ce, re, de, me, pe, _e, fe, ge, D],
                                storageKey: null
                            }, he, {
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
                                selections: [c, u, ye, b, S, X, x, $, f, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "user",
                                    plural: !1,
                                    selections: [c, u],
                                    storageKey: null
                                }, J, R, he, L, K, P, Ce, be, C, {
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
                                        selections: ve,
                                        storageKey: null
                                    }, ue, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTButtonSpec",
                                        kind: "LinkedField",
                                        name: "buttons",
                                        plural: !0,
                                        selections: ve,
                                        storageKey: null
                                    }, ce, re, de, me, pe, _e, fe, ge, m],
                                    storageKey: null
                                }, s, Se, v, Q, _, Re, N, M, z, j, Ee, ke],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTLocationDict",
                                kind: "LinkedField",
                                name: "location",
                                plural: !1,
                                selections: [u, {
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
                                }, G, I, D],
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
                                        selections: [Ie, Te, De],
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
                                        }, m, {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "display_artist",
                                            storageKey: null
                                        }, xe],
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
                                    }, Ie, {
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
                                        selections: [De, Te, {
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
                                        selections: $e,
                                        storageKey: null
                                    }, xe],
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
                                            selections: $e,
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
                                }, Pe],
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
                                }, Pe],
                                storageKey: null
                            }, ye, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "audience",
                                storageKey: null
                            }, Se, {
                                name: "client__srcSet",
                                args: null,
                                fragment: {
                                    kind: "InlineFragment",
                                    selections: [X, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTMediaDict",
                                        kind: "LinkedField",
                                        name: "carousel_media",
                                        plural: !0,
                                        selections: [Ne, c],
                                        storageKey: null
                                    }, Ne],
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
                                    selections: Me,
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaCroppingCoordinates",
                                    kind: "LinkedField",
                                    name: "four_by_three_crop",
                                    plural: !1,
                                    selections: Me,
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
                                selections: [D, c],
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
                                    selections: [we, d, c],
                                    storageKey: null
                                }],
                                storageKey: null
                            }, ke, {
                                alias: null,
                                args: null,
                                concreteType: "XDTExploreDict",
                                kind: "LinkedField",
                                name: "explore",
                                plural: !1,
                                selections: p,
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
                                    selections: [c, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "media_id",
                                        storageKey: null
                                    }, d, we, {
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
                                        selections: [Ae, {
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
                                        selections: [we, I, k, E, c],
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
                                    selections: [d, u],
                                    storageKey: null
                                }, Ae],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "open_carousel_submission_state",
                                storageKey: null
                            }, Re, Ee, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "all_previous_submitters",
                                plural: !0,
                                selections: [D, c, u, E, I, k, F, V, H],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTCommentDict",
                                kind: "LinkedField",
                                name: "headline",
                                plural: !1,
                                selections: [u, d],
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
                            }, Ce, be, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "owner",
                                plural: !1,
                                selections: [U, c],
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
                                            selections: [Y, {
                                                alias: null,
                                                args: null,
                                                concreteType: "XDTUserDict",
                                                kind: "LinkedField",
                                                name: "user",
                                                plural: !1,
                                                selections: [u, k, F, I, E, c],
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
                            }, D],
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
                    args: l,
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
                        selections: Le,
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: n("PolarisProfilePostsQuery_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__feed__user_timeline_graphql_connection", "xdt_viewer"]
                },
                name: "PolarisProfilePostsQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)