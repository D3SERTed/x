__d("PolarisFeedRootPaginationCachedQuery_subscribe.graphql", ["PolarisFeedRootPaginationCachedQuery_subscribe_instagramRelayOperation"], (function(t, n, r, o, a, i) {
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
                name: "variant"
            }],
            t = [{
                kind: "Variable",
                name: "_variant",
                variableName: "variant"
            }, {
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
            }],
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "pagination_source",
                storageKey: null
            },
            o = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "id",
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "pk",
                storageKey: null
            },
            i = [a, o],
            l = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: i,
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "view_state_item_type",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "brs_severity",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "ad_id",
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "tracking_token",
                storageKey: null
            },
            m = [o],
            p = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "type",
                storageKey: null
            },
            _ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "payload",
                storageKey: null
            },
            f = {
                alias: null,
                args: null,
                concreteType: "XDTBloksNetegoFeedItem",
                kind: "LinkedField",
                name: "bloks_netego",
                plural: !1,
                selections: [_, o],
                storageKey: null
            },
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "inventory_source",
                storageKey: null
            },
            h = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "logging_info_token",
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "title",
                storageKey: null
            },
            C = [y],
            b = {
                alias: null,
                args: null,
                concreteType: "XDTExploreDict",
                kind: "LinkedField",
                name: "explore",
                plural: !1,
                selections: C,
                storageKey: null
            },
            v = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "main_feed_carousel_starting_media_id",
                storageKey: null
            },
            S = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_height",
                storageKey: null
            },
            R = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_width",
                storageKey: null
            },
            L = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_type",
                storageKey: null
            },
            E = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "code",
                storageKey: null
            },
            k = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_type",
                storageKey: null
            },
            I = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action",
                storageKey: null
            },
            T = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action_url",
                storageKey: null
            },
            D = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "button_type",
                storageKey: null
            },
            x = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_chevron",
                storageKey: null
            },
            $ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "name",
                storageKey: null
            },
            P = {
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
                }, $, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "src",
                    storageKey: null
                }],
                storageKey: null
            },
            N = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_text_centered",
                storageKey: null
            },
            M = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "secondary_text",
                storageKey: null
            },
            w = [{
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
            A = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "secondary_text_color",
                plural: !1,
                selections: w,
                storageKey: null
            },
            F = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            },
            O = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "text_color",
                plural: !1,
                selections: w,
                storageKey: null
            },
            B = [I, T, D, x, P, N, M, A, F, O],
            W = {
                alias: null,
                args: null,
                concreteType: "XDTButtonSpec",
                kind: "LinkedField",
                name: "banner",
                plural: !1,
                selections: B,
                storageKey: null
            },
            q = {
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
            U = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "description",
                storageKey: null
            },
            V = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "misinformation_type",
                storageKey: null
            },
            H = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_applied_timestamp",
                storageKey: null
            },
            G = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_layout",
                storageKey: null
            },
            z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "session_id",
                storageKey: null
            },
            j = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "sub_category",
                storageKey: null
            },
            K = {
                alias: null,
                args: null,
                concreteType: "XDTMediaOverlayPayloadSchema",
                kind: "LinkedField",
                name: "media_overlay_info",
                plural: !1,
                selections: [k, W, q, {
                    alias: null,
                    args: null,
                    concreteType: "XDTButtonSpec",
                    kind: "LinkedField",
                    name: "buttons",
                    plural: !0,
                    selections: B,
                    storageKey: null
                }, U, P, V, H, G, z, j, y],
                storageKey: null
            },
            Q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "carousel_parent_id",
                storageKey: null
            },
            X = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "display_uri",
                storageKey: null
            },
            Y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_dash_eligible",
                storageKey: null
            },
            J = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "number_of_qualities",
                storageKey: null
            },
            Z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_dash_manifest",
                storageKey: null
            },
            ee = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            te = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "width",
                storageKey: null
            },
            ne = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null
            },
            re = {
                alias: null,
                args: null,
                concreteType: "XDTVideoVersion",
                kind: "LinkedField",
                name: "video_versions",
                plural: !0,
                selections: [p, ee, te, ne],
                storageKey: null
            },
            oe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "preview",
                storageKey: null
            },
            ae = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "product_type",
                storageKey: null
            },
            ie = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "accessibility_caption",
                storageKey: null
            },
            le = {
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
                    selections: [ee, ne, te],
                    storageKey: null
                }],
                storageKey: null
            },
            se = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "position",
                storageKey: null
            },
            ue = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "full_name",
                storageKey: null
            },
            ce = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_verified",
                storageKey: null
            },
            de = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            me = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            pe = {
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
                    selections: [se, {
                        alias: null,
                        args: null,
                        concreteType: "XDTUserDict",
                        kind: "LinkedField",
                        name: "user",
                        plural: !1,
                        selections: [o, ue, ce, de, me],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            },
            _e = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "taken_at",
                storageKey: null
            },
            fe = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "previous_submitter",
                plural: !1,
                selections: [me, de, o],
                storageKey: null
            },
            ge = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "link",
                storageKey: null
            },
            he = {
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
            ye = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_liked",
                storageKey: null
            },
            Ce = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "like_count",
                storageKey: null
            },
            be = {
                name: "client__relayID",
                args: null,
                fragment: {
                    kind: "InlineFragment",
                    selections: m,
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
                name: "organic_tracking_token",
                storageKey: null
            },
            Se = {
                alias: null,
                args: null,
                concreteType: "XDTCommentDict",
                kind: "LinkedField",
                name: "headline",
                plural: !1,
                selections: [a, F],
                storageKey: null
            },
            Re = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "bloks_app_url",
                storageKey: null
            },
            Le = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_have_sharing_friction",
                storageKey: null
            },
            Ee = {
                alias: null,
                args: null,
                concreteType: "XDTSharingFrictionInfo",
                kind: "LinkedField",
                name: "sharing_friction_info",
                plural: !1,
                selections: [Re, Le],
                storageKey: null
            },
            ke = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_audio",
                storageKey: null
            },
            Ie = {
                alias: null,
                args: null,
                concreteType: "XDTMediaDict",
                kind: "LinkedField",
                name: "carousel_media",
                plural: !0,
                selections: [a, o, S, R, L, E, K, Q, X, l, Y, J, Z, re, oe, ae, ie, le, pe, _e, fe, ge, he, ye, Ce, be, ve, g, h, Se, Ee, ke],
                storageKey: null
            },
            Te = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "audience",
                storageKey: null
            },
            De = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_seen",
                storageKey: null
            },
            xe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_shared_from_basel",
                storageKey: null
            },
            $e = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_id",
                storageKey: null
            },
            Pe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "user_id",
                storageKey: null
            },
            Ne = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "viewer_has_liked",
                storageKey: null
            },
            Me = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: [o, de, ue, me],
                storageKey: null
            },
            we = {
                alias: null,
                args: null,
                concreteType: "XDTNoteEmojiReactionInfo",
                kind: "LinkedField",
                name: "reactions",
                plural: !0,
                selections: [Me, {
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
            },
            Ae = {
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
                    selections: [o, $e, F, Pe, Ne, we, {
                        alias: null,
                        args: null,
                        concreteType: "XDTUserDict",
                        kind: "LinkedField",
                        name: "user",
                        plural: !1,
                        selections: [Pe, de, ue, me, o],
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
                    selections: [F, a],
                    storageKey: null
                }, Me],
                storageKey: null
            },
            Fe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "open_carousel_submission_state",
                storageKey: null
            },
            Oe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "headline_text",
                storageKey: null
            },
            Be = {
                alias: null,
                args: null,
                concreteType: "XDTMediaOverlayPayloadSchema",
                kind: "LinkedField",
                name: "media_overlay_info",
                plural: !1,
                selections: [y, k, W, q, {
                    alias: null,
                    args: null,
                    concreteType: "XDTButtonSpec",
                    kind: "LinkedField",
                    name: "buttons",
                    plural: !0,
                    selections: [I, T, D, x, P, N, M, A, F, O, Oe],
                    storageKey: null
                }, U, P, V, H, G, z, j],
                storageKey: null
            },
            We = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_unpublished",
                storageKey: null
            },
            qe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "following",
                storageKey: null
            },
            Ue = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_feed_favorite",
                storageKey: null
            },
            Ve = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_private",
                storageKey: null
            },
            He = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "__typename",
                storageKey: null
            },
            Ge = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_embeds_disabled",
                storageKey: null
            },
            ze = {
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
            },
            je = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: [a, de, me, o, We, {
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
                    concreteType: "XDTProfilePicUrlInfo",
                    kind: "LinkedField",
                    name: "hd_profile_pic_url_info",
                    plural: !1,
                    selections: [ee],
                    storageKey: null
                }, ue, ce, {
                    alias: null,
                    args: null,
                    concreteType: "XDTRelationshipInfoDict",
                    kind: "LinkedField",
                    name: "friendship_status",
                    plural: !1,
                    selections: [qe, Ue],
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
                }, Ve, He, Ge, ze],
                storageKey: null
            },
            Ke = {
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
                    selections: [se, {
                        alias: null,
                        args: null,
                        concreteType: "XDTUserDict",
                        kind: "LinkedField",
                        name: "user",
                        plural: !1,
                        selections: [o, ue, ce, de, me, a],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            },
            Qe = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "invited_coauthor_producers",
                plural: !0,
                selections: [a, o, ue, We, me, ce, de],
                storageKey: null
            },
            Xe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "carousel_media_count",
                storageKey: null
            },
            Ye = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "blocking",
                storageKey: null
            },
            Je = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "outgoing_request",
                storageKey: null
            },
            Ze = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "followed_by",
                storageKey: null
            },
            et = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "incoming_request",
                storageKey: null
            },
            tt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_restricted",
                storageKey: null
            },
            nt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_bestie",
                storageKey: null
            },
            rt = {
                alias: null,
                args: null,
                concreteType: "XDTRelationshipInfoDict",
                kind: "LinkedField",
                name: "friendship_status",
                plural: !1,
                selections: [qe, Ye, Ue, Je, Ze, et, tt, nt],
                storageKey: null
            },
            ot = {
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
            at = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "all_previous_submitters",
                plural: !0,
                selections: [He, o, a, me, de, ue, ce, rt, ot],
                storageKey: null
            },
            it = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "coauthor_producers",
                plural: !0,
                selections: [He, o, a, de, We, me, ue, ce, rt, ot],
                storageKey: null
            },
            lt = {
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
                    selections: [a, me, ue, de, We, o],
                    storageKey: null
                }],
                storageKey: null
            },
            st = {
                alias: null,
                args: null,
                concreteType: "XDTMediaFollowHashtagInfo",
                kind: "LinkedField",
                name: "follow_hashtag_info",
                plural: !1,
                selections: [$, de, o, He],
                storageKey: null
            },
            ut = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_paid_partnership",
                storageKey: null
            },
            ct = [He],
            dt = {
                alias: null,
                args: null,
                concreteType: "XDTAffiliateInfo",
                kind: "LinkedField",
                name: "affiliate_info",
                plural: !1,
                selections: ct,
                storageKey: null
            },
            mt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "attribution_app_name",
                storageKey: null
            },
            pt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "attribution_app_id",
                storageKey: null
            },
            _t = {
                alias: null,
                args: null,
                concreteType: "XDTClipsAppAttribution",
                kind: "LinkedField",
                name: "clips_attribution_info",
                plural: !1,
                selections: [mt, pt],
                storageKey: null
            },
            ft = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "attribution_type",
                storageKey: null
            },
            gt = {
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
                }, ft],
                storageKey: null
            },
            ht = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_explicit",
                storageKey: null
            },
            yt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_mute_audio",
                storageKey: null
            },
            Ct = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_mute_audio_reason",
                storageKey: null
            },
            bt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_trending_in_clips",
                storageKey: null
            },
            vt = [me, o],
            St = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_shared_to_fb",
                storageKey: null
            },
            Rt = {
                alias: null,
                args: null,
                concreteType: "XDTClipsMetadataDict",
                kind: "LinkedField",
                name: "clips_metadata",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTMusicInfo",
                    kind: "LinkedField",
                    name: "music_info",
                    plural: !1,
                    selections: [{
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
                        }, y, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "display_artist",
                            storageKey: null
                        }, ht],
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTMusicConsumptionInfoDict",
                        kind: "LinkedField",
                        name: "music_consumption_info",
                        plural: !1,
                        selections: [yt, Ct, bt],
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
                        name: "audio_asset_id",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "original_audio_title",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        concreteType: "XDTUserDict",
                        kind: "LinkedField",
                        name: "ig_artist",
                        plural: !1,
                        selections: vt,
                        storageKey: null
                    }, ht, yt, {
                        alias: null,
                        args: null,
                        concreteType: "XDTOriginalSoundConsumptionInfo",
                        kind: "LinkedField",
                        name: "consumption_info",
                        plural: !1,
                        selections: [Ct, bt],
                        storageKey: null
                    }],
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
                            selections: vt,
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }, St],
                storageKey: null
            },
            Lt = {
                alias: null,
                args: null,
                concreteType: "XDTLocationDict",
                kind: "LinkedField",
                name: "location",
                plural: !1,
                selections: [a, {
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
                }, $, de, He],
                storageKey: null
            },
            Et = {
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
                }, ft],
                storageKey: null
            },
            kt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "show_translation",
                storageKey: null
            },
            It = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "translated_text",
                storageKey: null
            },
            Tt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_translation",
                storageKey: null
            },
            Dt = {
                alias: null,
                args: null,
                concreteType: "XDTCommentDict",
                kind: "LinkedField",
                name: "caption",
                plural: !1,
                selections: [a, F, {
                    kind: "ClientExtension",
                    selections: [kt, It, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "loading_translation",
                        storageKey: null
                    }]
                }, Tt],
                storageKey: null
            },
            xt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "caption_is_edited",
                storageKey: null
            },
            $t = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "view_count",
                storageKey: null
            },
            Pt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "top_likers",
                storageKey: null
            },
            Nt = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "facepile_top_likers",
                plural: !0,
                selections: [de, o],
                storageKey: null
            },
            Mt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "hidden_likes_string_variant",
                storageKey: null
            },
            wt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "fb_like_count",
                storageKey: null
            },
            At = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "like_and_view_counts_disabled",
                storageKey: null
            },
            Ft = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_feedback_aggregated",
                storageKey: null
            },
            Ot = {
                alias: null,
                args: null,
                concreteType: "XDTCrosspostMetadataDict",
                kind: "LinkedField",
                name: "crosspost_metadata",
                plural: !1,
                selections: [Ft, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "is_feed_feedback_aggregated",
                    storageKey: null
                }],
                storageKey: null
            },
            Bt = {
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
                    selections: [de, {
                        alias: "userID",
                        args: null,
                        kind: "ScalarField",
                        name: "pk_id",
                        storageKey: null
                    }, me, o],
                    storageKey: null
                }, He],
                storageKey: null
            },
            Wt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "comment_count",
                storageKey: null
            },
            qt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "comments_disabled",
                storageKey: null
            },
            Ut = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "can_viewer_reshare",
                storageKey: null
            },
            Vt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "can_reshare",
                storageKey: null
            },
            Ht = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "enable_media_notes_production",
                storageKey: null
            },
            Gt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_repost_count",
                storageKey: null
            },
            zt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "saved_collection_ids",
                storageKey: null
            },
            jt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_viewer_saved",
                storageKey: null
            },
            Kt = {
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
                    selections: [ne, ee, te],
                    storageKey: null
                }],
                storageKey: null
            },
            Qt = {
                name: "client__srcSet",
                args: null,
                fragment: {
                    kind: "InlineFragment",
                    selections: [L, {
                        alias: null,
                        args: null,
                        concreteType: "XDTMediaDict",
                        kind: "LinkedField",
                        name: "carousel_media",
                        plural: !0,
                        selections: [Kt, o],
                        storageKey: null
                    }, Kt],
                    type: "XDTMediaDict",
                    abstractKey: null
                },
                kind: "RelayResolver",
                storageKey: null,
                isOutputType: !0
            },
            Xt = {
                alias: null,
                args: null,
                concreteType: "XDTSharingFrictionInfo",
                kind: "LinkedField",
                name: "sharing_friction_info",
                plural: !1,
                selections: [Le, Re],
                storageKey: null
            },
            Yt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "boosted_status",
                storageKey: null
            },
            Jt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "boost_unavailable_identifier",
                storageKey: null
            },
            Zt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "boost_unavailable_reason",
                storageKey: null
            },
            en = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "can_see_insights_as_brand",
                storageKey: null
            },
            tn = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "owner",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "show_account_transparency_details",
                    storageKey: null
                }, o],
                storageKey: null
            },
            nn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "ig_media_sharing_disabled",
                storageKey: null
            },
            rn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_body",
                storageKey: null
            },
            on = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_icon",
                storageKey: null
            },
            an = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_title",
                storageKey: null
            },
            ln = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_style",
                storageKey: null
            },
            sn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_title_style",
                storageKey: null
            },
            un = {
                alias: null,
                args: null,
                concreteType: "XDTFollowUpOption",
                kind: "LinkedField",
                name: "followup_options",
                plural: !0,
                selections: [o, F, {
                    alias: null,
                    args: null,
                    concreteType: "XDTFeedDemotionControlDict",
                    kind: "LinkedField",
                    name: "demotion_control",
                    plural: !1,
                    selections: [rn, on, ln],
                    storageKey: null
                }],
                storageKey: null
            },
            cn = [y, rn, on, an, ln, sn, un],
            dn = {
                alias: null,
                args: null,
                concreteType: "XDTFeedDemotionControlDict",
                kind: "LinkedField",
                name: "feed_demotion_control",
                plural: !1,
                selections: cn,
                storageKey: null
            },
            mn = {
                alias: null,
                args: null,
                concreteType: "XDTFeedDemotionControlDict",
                kind: "LinkedField",
                name: "feed_recs_demotion_control",
                plural: !1,
                selections: cn,
                storageKey: null
            },
            pn = {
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
                            selections: [se, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "user",
                                plural: !1,
                                selections: [a, ue, ce, de, me, o],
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
            },
            _n = {
                kind: "ClientExtension",
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "is_hidden",
                    storageKey: null
                }]
            },
            fn = {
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
                    selections: [Pe, o, F, {
                        alias: null,
                        args: null,
                        concreteType: "XDTUserDict",
                        kind: "LinkedField",
                        name: "user",
                        plural: !1,
                        selections: [me, de, ue, o],
                        storageKey: null
                    }, Ne, we],
                    storageKey: null
                }],
                storageKey: null
            },
            gn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "link_text",
                storageKey: null
            },
            hn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "dominant_color",
                storageKey: null
            },
            yn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "label",
                storageKey: null
            },
            Cn = {
                alias: null,
                args: null,
                concreteType: "XDTVideoVersion",
                kind: "LinkedField",
                name: "video_versions",
                plural: !0,
                selections: [te, ne, ee, p],
                storageKey: null
            },
            bn = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: [a, me, o, We, ce, Ve, {
                    alias: null,
                    args: null,
                    concreteType: "XDTRelationshipInfoDict",
                    kind: "LinkedField",
                    name: "friendship_status",
                    plural: !1,
                    selections: [qe],
                    storageKey: null
                }, ue, de, Ge, ze],
                storageKey: null
            },
            vn = {
                alias: null,
                args: null,
                concreteType: "XDTClipsMetadataDict",
                kind: "LinkedField",
                name: "clips_metadata",
                plural: !1,
                selections: [St],
                storageKey: null
            },
            Sn = {
                alias: null,
                args: null,
                concreteType: "XDTLazyFloatingContextItem",
                kind: "LinkedField",
                name: "floating_context_items",
                plural: !0,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTMediaNoteResponse",
                    kind: "LinkedField",
                    name: "media_note",
                    plural: !1,
                    selections: [o, Pe],
                    storageKey: null
                }],
                storageKey: null
            },
            Rn = {
                alias: null,
                args: null,
                concreteType: "XDTButtonSpec",
                kind: "LinkedField",
                name: "banner",
                plural: !1,
                selections: [I, T, D, x, P, N, M, F, O],
                storageKey: null
            },
            Ln = {
                alias: null,
                args: null,
                concreteType: "XDTMediaOverlayPayloadSchema",
                kind: "LinkedField",
                name: "media_overlay_info",
                plural: !1,
                selections: [z, {
                    alias: null,
                    args: null,
                    concreteType: "XDTButtonSpec",
                    kind: "LinkedField",
                    name: "buttons",
                    plural: !0,
                    selections: [Oe, M, F, D, T],
                    storageKey: null
                }, Rn],
                storageKey: null
            },
            En = {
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
                        selections: [a, ue, me, de, ce, o],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            },
            kn = {
                alias: null,
                args: null,
                concreteType: "XDTMediaOverlayPayloadSchema",
                kind: "LinkedField",
                name: "media_overlay_info",
                plural: !1,
                selections: [Rn],
                storageKey: null
            },
            In = {
                alias: null,
                args: null,
                concreteType: "XDTMediaDict",
                kind: "LinkedField",
                name: "carousel_media",
                plural: !0,
                selections: [o, ie, Y, Z, S, R, le, Q, Ee, oe, ve, ke, Cn, kn],
                storageKey: null
            },
            Tn = [rn, on, an, ln, sn, un, y],
            Dn = {
                alias: null,
                args: null,
                concreteType: "XDTFeedDemotionControlDict",
                kind: "LinkedField",
                name: "feed_recs_demotion_control",
                plural: !1,
                selections: Tn,
                storageKey: null
            },
            xn = {
                alias: null,
                args: null,
                concreteType: "XDTFeedDemotionControlDict",
                kind: "LinkedField",
                name: "feed_demotion_control",
                plural: !1,
                selections: Tn,
                storageKey: null
            },
            $n = {
                alias: null,
                args: null,
                concreteType: "XDTAdInsertionItemClientDict",
                kind: "LinkedField",
                name: "ad",
                plural: !1,
                selections: [c, $e, d, yn, {
                    alias: null,
                    args: null,
                    concreteType: "XDTMediaDict",
                    kind: "LinkedField",
                    name: "items",
                    plural: !0,
                    selections: [a, g, o, E, _e, gn, hn, ge, ke, Cn, bn, L, Dt, h, xt, ae, Se, $t, Ce, Pt, Nt, Mt, wt, At, Ot, vn, Bt, ye, Wt, qt, Ut, Vt, Ht, Gt, Sn, be, ve, zt, jt, Qt, Xt, Ln, Y, J, Z, le, S, R, En, In, Dn, xn],
                    storageKey: null
                }, o],
                storageKey: null
            },
            Pn = {
                alias: null,
                args: null,
                concreteType: "XDTStoriesInFeedItem",
                kind: "LinkedField",
                name: "stories_netego",
                plural: !1,
                selections: [o, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "hide_unit_if_seen",
                    storageKey: null
                }, d],
                storageKey: null
            },
            Nn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "social_context",
                storageKey: null
            },
            Mn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "feed_item_type",
                storageKey: null
            },
            wn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "qp_id",
                storageKey: null
            },
            An = {
                alias: null,
                args: null,
                concreteType: "XDTMediaAttribution",
                kind: "LinkedField",
                name: "attribution",
                plural: !1,
                selections: [$],
                storageKey: null
            },
            Fn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "background_color",
                storageKey: null
            },
            On = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "background_color_alpha",
                storageKey: null
            },
            Bn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "created_at",
                storageKey: null
            },
            Wn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text_color",
                storageKey: null
            },
            qn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text_size",
                storageKey: null
            },
            Un = {
                alias: null,
                args: null,
                concreteType: "XDTClipsAppAttribution",
                kind: "LinkedField",
                name: "clips_attribution_info",
                plural: !1,
                selections: [{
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
                        name: "content_url",
                        storageKey: null
                    }],
                    storageKey: null
                }, pt, mt],
                storageKey: null
            },
            Vn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "commenting_disabled_for_viewer",
                storageKey: null
            },
            Hn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "expiring_at",
                storageKey: null
            },
            Gn = {
                alias: null,
                args: null,
                concreteType: "XDTClipsMetadataDict",
                kind: "LinkedField",
                name: "clips_metadata",
                plural: !1,
                selections: [{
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
                        selections: ct,
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            },
            zn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_bitrates",
                storageKey: null
            },
            jn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_codec",
                storageKey: null
            },
            Kn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_duration",
                storageKey: null
            },
            Qn = {
                alias: null,
                args: null,
                concreteType: "XDTCrosspostMetadataDict",
                kind: "LinkedField",
                name: "crosspost_metadata",
                plural: !1,
                selections: [Ft],
                storageKey: null
            },
            Xn = {
                alias: null,
                args: null,
                concreteType: "XDTMediaAttributionData",
                kind: "LinkedField",
                name: "media_attributions_data",
                plural: !0,
                selections: ct,
                storageKey: null
            },
            Yn = {
                alias: null,
                args: null,
                concreteType: "XDTMediaOverlayPayloadSchema",
                kind: "LinkedField",
                name: "media_overlay_info",
                plural: !1,
                selections: [G],
                storageKey: null
            },
            Jn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_subtitles_confidence",
                storageKey: null
            },
            Zn = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_subtitles_enabled",
                storageKey: null
            },
            er = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_subtitles_uri",
                storageKey: null
            },
            tr = {
                alias: null,
                args: null,
                concreteType: "XDTVideoVersion",
                kind: "LinkedField",
                name: "video_versions",
                plural: !0,
                selections: [ee, p],
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisFeedRootPaginationCachedQuery_subscribe",
                selections: [{
                    args: null,
                    kind: "FragmentSpread",
                    name: "PolarisFeedTimelineFragmentCachedQuery_items_connection"
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisFeedRootPaginationCachedQuery_subscribe",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XDTFeedTimelineResponseConnection",
                    kind: "LinkedField",
                    name: "xdt_api__v1__feed__timeline__connection",
                    plural: !1,
                    selections: [r, {
                        name: "client__feedDedupedIds",
                        args: null,
                        fragment: {
                            kind: "InlineFragment",
                            selections: [{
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
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTMediaDict",
                                        kind: "LinkedField",
                                        name: "media",
                                        plural: !1,
                                        selections: [o, l, s, u],
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTAdInsertionItemClientDict",
                                        kind: "LinkedField",
                                        name: "ad",
                                        plural: !1,
                                        selections: [c, {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "global_position",
                                            storageKey: null
                                        }, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTMediaDict",
                                            kind: "LinkedField",
                                            name: "items",
                                            plural: !0,
                                            selections: [o, {
                                                alias: null,
                                                args: null,
                                                concreteType: "XDTPushupClientGapRulesClientDict",
                                                kind: "LinkedField",
                                                name: "item_client_gap_rules",
                                                plural: !1,
                                                selections: [{
                                                    alias: null,
                                                    args: null,
                                                    kind: "ScalarField",
                                                    name: "post_gap_to_previous_ad",
                                                    storageKey: null
                                                }],
                                                storageKey: null
                                            }],
                                            storageKey: null
                                        }, d, s, {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "brs_threshold",
                                            storageKey: null
                                        }, o],
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTExploreStory",
                                        kind: "LinkedField",
                                        name: "explore_story",
                                        plural: !1,
                                        selections: [{
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTMediaDict",
                                            kind: "LinkedField",
                                            name: "media",
                                            plural: !1,
                                            selections: [o, u],
                                            storageKey: null
                                        }, s, o],
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTEndOfFeedDemarcator",
                                        kind: "LinkedField",
                                        name: "end_of_feed_demarcator",
                                        plural: !1,
                                        selections: m,
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTStoriesInFeedItem",
                                        kind: "LinkedField",
                                        name: "stories_netego",
                                        plural: !1,
                                        selections: m,
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTSuggestedUsers",
                                        kind: "LinkedField",
                                        name: "suggested_users",
                                        plural: !1,
                                        selections: [o, p],
                                        storageKey: null
                                    }, f, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTAbraIcebreakersInFeedUnit",
                                        kind: "LinkedField",
                                        name: "abra_icebreakers_in_feed_unit",
                                        plural: !1,
                                        selections: m,
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTAd4AdInWebFeedUnit",
                                        kind: "LinkedField",
                                        name: "ad4ad_in_webfeed",
                                        plural: !1,
                                        selections: m,
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                kind: "ClientExtension",
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "unfollowed_users",
                                    storageKey: null
                                }]
                            }],
                            type: "XDTFeedTimelineResponseConnection",
                            abstractKey: null
                        },
                        kind: "RelayResolver",
                        storageKey: null,
                        isOutputType: !0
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
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaDict",
                                kind: "LinkedField",
                                name: "media",
                                plural: !1,
                                selections: [o, a, g, h, b, v, Ie, Te, De, L, S, R, xe, Ae, ye, Fe, Be, E, je, Q, X, Y, J, Z, re, oe, ae, ie, le, Ke, _e, fe, ge, he, Ce, be, ve, Qe, Xe, at, it, lt, st, ut, dt, _t, gt, Rt, Lt, Et, Dt, xt, Se, $t, Pt, Nt, Mt, wt, At, Ot, Bt, Wt, qt, Ut, Vt, Ht, Gt, zt, jt, Qt, Xt, Yt, Jt, Zt, en, tn, nn, dn, mn, pn, _n, ke, fn],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTAdInsertionItemClientDict",
                                kind: "LinkedField",
                                name: "ad",
                                plural: !1,
                                selections: [c, o, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "primary_media_id",
                                    storageKey: null
                                }, $e, d, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaDict",
                                    kind: "LinkedField",
                                    name: "items",
                                    plural: !0,
                                    selections: [a, Bt, g, h, b, v, Ie, Te, De, L, S, R, xe, Ae, ye, Fe, Be, E, je, o, Q, X, Y, J, Z, re, oe, ae, ie, le, Ke, _e, fe, ge, he, Ce, be, ve, Qe, Xe, at, it, lt, st, ut, dt, _t, gt, Rt, Lt, Et, Dt, xt, Se, $t, Pt, Nt, Mt, wt, At, Ot, Wt, qt, Ut, Vt, Ht, Gt, zt, jt, Qt, Xt, Yt, Jt, Zt, en, tn, nn, dn, mn, pn, gn, c, hn, ke, fn],
                                    storageKey: null
                                }, L, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "ad_title",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "display_fb_page_name",
                                    storageKey: null
                                }, yn, {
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
                                        selections: [yn, {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "placement",
                                            storageKey: null
                                        }, {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "label_id",
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "direct_share",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "lead_gen_form_id",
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
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaDict",
                                    kind: "LinkedField",
                                    name: "media",
                                    plural: !1,
                                    selections: [o, a, g, h, b, v, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTMediaDict",
                                        kind: "LinkedField",
                                        name: "carousel_media",
                                        plural: !0,
                                        selections: [a, o, S, R, L, E, K, Q, X, l, Y, J, Z, re, oe, ae, ie, le, pe, _e, fe, ge, he, ye, Ce, be, ve, g, h, Ee, ke],
                                        storageKey: null
                                    }, Te, De, L, S, R, xe, Ae, ye, Fe, Be, E, je, Q, X, Y, J, Z, re, oe, ae, ie, le, Ke, _e, fe, ge, he, Ce, be, ve, Qe, Xe, at, it, lt, st, ut, dt, _t, gt, Rt, Lt, Et, Dt, xt, Se, $t, Pt, Nt, Mt, wt, At, Ot, Bt, Wt, qt, Ut, Vt, Ht, Gt, zt, jt, Qt, Xt, Yt, Jt, Zt, en, tn, nn, dn, mn, pn, _n, ke, fn],
                                    storageKey: null
                                }, o, g, $n],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTEndOfFeedDemarcator",
                                kind: "LinkedField",
                                name: "end_of_feed_demarcator",
                                plural: !1,
                                selections: [o, y, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "subtitle",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTGroupSet",
                                    kind: "LinkedField",
                                    name: "group_set",
                                    plural: !1,
                                    selections: [He, o, {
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
                                        }, o, r, y, {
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
                                                selections: [a, o, g, E, _e, ke, fn, Cn, bn, L, Dt, h, xt, ae, Se, $t, Ce, Pt, Nt, Mt, wt, At, Ot, vn, Bt, ye, Wt, qt, Ut, Vt, Ht, Gt, Sn, be, ve, zt, jt, Qt, Xt, Ln, Y, J, Z, le, S, R, En, {
                                                    alias: null,
                                                    args: null,
                                                    concreteType: "XDTMediaDict",
                                                    kind: "LinkedField",
                                                    name: "carousel_media",
                                                    plural: !0,
                                                    selections: [a, o, ie, Y, Z, S, R, le, Q, Ee, oe, ve, ke, Cn, kn],
                                                    storageKey: null
                                                }, Dn, xn],
                                                storageKey: null
                                            }, $n, {
                                                alias: null,
                                                args: null,
                                                concreteType: "XDTExploreStory",
                                                kind: "LinkedField",
                                                name: "explore_story",
                                                plural: !1,
                                                selections: [g, {
                                                    alias: null,
                                                    args: null,
                                                    concreteType: "XDTMediaDict",
                                                    kind: "LinkedField",
                                                    name: "media",
                                                    plural: !1,
                                                    selections: [a, o, g, E, _e, ke, fn, Cn, bn, L, Dt, h, xt, ae, Se, $t, Ce, Pt, Nt, Mt, wt, At, Ot, vn, Bt, ye, Wt, qt, Ut, Vt, Ht, Gt, Sn, be, ve, zt, jt, Qt, Xt, Ln, Y, J, Z, le, S, R, En, {
                                                        alias: null,
                                                        args: null,
                                                        concreteType: "XDTMediaDict",
                                                        kind: "LinkedField",
                                                        name: "carousel_media",
                                                        plural: !0,
                                                        selections: [o, a, ie, Y, Z, S, R, le, Q, Ee, oe, ve, ke, Cn, kn],
                                                        storageKey: null
                                                    }, Dn, xn],
                                                    storageKey: null
                                                }, {
                                                    alias: null,
                                                    args: null,
                                                    concreteType: "XDTAdInsertionItemClientDict",
                                                    kind: "LinkedField",
                                                    name: "ad",
                                                    plural: !1,
                                                    selections: [c, $e, d, yn, {
                                                        alias: null,
                                                        args: null,
                                                        concreteType: "XDTMediaDict",
                                                        kind: "LinkedField",
                                                        name: "items",
                                                        plural: !0,
                                                        selections: [g, a, o, E, _e, gn, hn, ge, ke, Cn, bn, L, Dt, h, xt, ae, Se, $t, Ce, Pt, Nt, Mt, wt, At, Ot, vn, Bt, ye, Wt, qt, Ut, Vt, Ht, Gt, Sn, be, ve, zt, jt, Qt, Xt, Ln, Y, J, Z, le, S, R, En, In, Dn, xn],
                                                        storageKey: null
                                                    }, o],
                                                    storageKey: null
                                                }, o],
                                                storageKey: null
                                            }, Pn, f, {
                                                alias: null,
                                                args: null,
                                                concreteType: "XDTSuggestedUsers",
                                                kind: "LinkedField",
                                                name: "suggested_users",
                                                plural: !1,
                                                selections: [o, {
                                                    alias: null,
                                                    args: null,
                                                    concreteType: "XDTSuggestedUserTypedDict",
                                                    kind: "LinkedField",
                                                    name: "suggestions",
                                                    plural: !0,
                                                    selections: [l, Nn],
                                                    storageKey: null
                                                }, d, p],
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
                                    kind: "ScalarField",
                                    name: "style",
                                    storageKey: null
                                }],
                                storageKey: null
                            }, Pn, {
                                alias: null,
                                args: null,
                                concreteType: "XDTSuggestedUsers",
                                kind: "LinkedField",
                                name: "suggested_users",
                                plural: !1,
                                selections: [o, p, d, {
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
                                        selections: [a, de, ue, ce, me, Ve, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTRelationshipInfoDict",
                                            kind: "LinkedField",
                                            name: "friendship_status",
                                            plural: !1,
                                            selections: [Ye, Ue, qe, Je, Ze, et, tt, nt],
                                            storageKey: null
                                        }, ot, o],
                                        storageKey: null
                                    }, Ze, Nn, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTUserDict",
                                        kind: "LinkedField",
                                        name: "social_context_facepile_users",
                                        plural: !0,
                                        selections: [a, me, de, o],
                                        storageKey: null
                                    }, He],
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTBloksNetegoFeedItem",
                                kind: "LinkedField",
                                name: "bloks_netego",
                                plural: !1,
                                selections: [_, o, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "netego_type",
                                    storageKey: null
                                }, d],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTAbraIcebreakersInFeedUnit",
                                kind: "LinkedField",
                                name: "abra_icebreakers_in_feed_unit",
                                plural: !1,
                                selections: [o, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTAbraPromotionalIcebreakerPrompt",
                                    kind: "LinkedField",
                                    name: "icebreakers",
                                    plural: !0,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "icebreaker_id",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "display_string",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "image_url",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "deeplink_url",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, Mn, wn, d],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTAd4AdInWebFeedUnit",
                                kind: "LinkedField",
                                name: "ad4ad_in_webfeed",
                                plural: !1,
                                selections: [o, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaDict",
                                    kind: "LinkedField",
                                    name: "media",
                                    plural: !1,
                                    selections: [o, _n, a, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTUserDict",
                                        kind: "LinkedField",
                                        name: "user",
                                        plural: !1,
                                        selections: [de, me, o, a, ce, He, Ve, Ge, We, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTRelationshipInfoDict",
                                            kind: "LinkedField",
                                            name: "friendship_status",
                                            plural: !1,
                                            selections: [Ue, qe],
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }, L, ie, le, ge, he, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTMediaDict",
                                        kind: "LinkedField",
                                        name: "carousel_media",
                                        plural: !0,
                                        selections: [o, L, S, R, a, ie, le, ge, he, Vt, Ut, An, Yt, Jt, Zt, en, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTCommentDict",
                                            kind: "LinkedField",
                                            name: "caption",
                                            plural: !1,
                                            selections: [F, Fn, On, a, Bn, Tt, Wn, qn],
                                            storageKey: null
                                        }, xt, Un, ke, Wt, qt, Vn, E, Hn, Gn, Y, zn, Z, jn, Kn, J, Qn, De, At, ye, Xn, Yn, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTUserDict",
                                            kind: "LinkedField",
                                            name: "user",
                                            plural: !1,
                                            selections: [o, a],
                                            storageKey: null
                                        }, y, ve, oe, Ce, _e, ae, Jn, Zn, er, tr, $t],
                                        storageKey: null
                                    }, Vt, Ut, An, Yt, Jt, Zt, en, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTCommentDict",
                                        kind: "LinkedField",
                                        name: "caption",
                                        plural: !1,
                                        selections: [F, Fn, On, a, Bn, Tt, Wn, qn, {
                                            kind: "ClientExtension",
                                            selections: [kt, It]
                                        }],
                                        storageKey: null
                                    }, xt, Un, ke, Wt, qt, Vn, E, Hn, Gn, Y, zn, Z, jn, Kn, J, Qn, De, At, ye, Xn, Yn, y, ve, oe, Ce, _e, ae, Jn, Zn, er, tr, $t, S, R, tn, nn, h, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTFeedDemotionControlDict",
                                        kind: "LinkedField",
                                        name: "feed_demotion_control",
                                        plural: !1,
                                        selections: C,
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTFeedDemotionControlDict",
                                        kind: "LinkedField",
                                        name: "feed_recs_demotion_control",
                                        plural: !1,
                                        selections: C,
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTUserDict",
                                        kind: "LinkedField",
                                        name: "coauthor_producers",
                                        plural: !0,
                                        selections: i,
                                        storageKey: null
                                    }, Fe, pn],
                                    storageKey: null
                                }, y, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "body",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "sponsor_text",
                                    storageKey: null
                                }, d, Mn, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "action_text",
                                    storageKey: null
                                }, wn, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "destination",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "am_url",
                                    storageKey: null
                                }, $e, s],
                                storageKey: null
                            }, He],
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
                    }],
                    storageKey: null
                }, {
                    alias: null,
                    args: t,
                    filters: ["_variant"],
                    handle: "connection",
                    key: "PolarisFeedPage__xdt_api__v1__feed__timeline__connection",
                    kind: "LinkedHandle",
                    name: "xdt_api__v1__feed__timeline__connection"
                }]
            },
            params: {
                id: n("PolarisFeedRootPaginationCachedQuery_subscribe_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__feed__timeline__connection"]
                },
                name: "PolarisFeedRootPaginationCachedQuery_subscribe",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)