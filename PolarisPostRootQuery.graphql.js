__d("PolarisPostRootQuery.graphql", ["PolarisPostRootQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "shortcode"
            }],
            t = [{
                kind: "Variable",
                name: "shortcode",
                variableName: "shortcode"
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
                name: "ad_id",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "taken_at",
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "inventory_source",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "width",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            m = {
                alias: null,
                args: null,
                concreteType: "XDTVideoVersion",
                kind: "LinkedField",
                name: "video_versions",
                plural: !0,
                selections: [u, c, d, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "type",
                    storageKey: null
                }],
                storageKey: null
            },
            p = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            _ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_unpublished",
                storageKey: null
            },
            f = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            g = [o, p, _, f],
            h = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_dash_eligible",
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "number_of_qualities",
                storageKey: null
            },
            C = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_dash_manifest",
                storageKey: null
            },
            b = {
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
                    selections: [d, c, u],
                    storageKey: null
                }],
                storageKey: null
            },
            v = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_paid_partnership",
                storageKey: null
            },
            S = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_pending",
                storageKey: null
            },
            R = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_height",
                storageKey: null
            },
            L = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_width",
                storageKey: null
            },
            E = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "organic_tracking_token",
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
                name: "is_private",
                storageKey: null
            },
            T = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_embeds_disabled",
                storageKey: null
            },
            D = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_verified",
                storageKey: null
            },
            x = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "blocking",
                storageKey: null
            },
            $ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "followed_by",
                storageKey: null
            },
            P = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "following",
                storageKey: null
            },
            N = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "incoming_request",
                storageKey: null
            },
            M = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_restricted",
                storageKey: null
            },
            w = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "outgoing_request",
                storageKey: null
            },
            A = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_feed_favorite",
                storageKey: null
            },
            F = {
                alias: null,
                args: null,
                concreteType: "XDTRelationshipInfoDict",
                kind: "LinkedField",
                name: "friendship_status",
                plural: !1,
                selections: [x, $, P, N, I, M, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "is_viewer_unconnected",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "muting",
                    storageKey: null
                }, w, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "subscribed",
                    storageKey: null
                }, A],
                storageKey: null
            },
            O = {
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
            B = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "comments_disabled",
                storageKey: null
            },
            W = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "like_and_view_counts_disabled",
                storageKey: null
            },
            q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "can_viewer_reshare",
                storageKey: null
            },
            U = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "product_type",
                storageKey: null
            },
            V = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_type",
                storageKey: null
            },
            H = {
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
                        selections: [o, k, f, p, D],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            },
            G = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action",
                storageKey: null
            },
            z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action_url",
                storageKey: null
            },
            j = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "button_type",
                storageKey: null
            },
            K = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_chevron",
                storageKey: null
            },
            Q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "name",
                storageKey: null
            },
            X = {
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
                }, Q, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "src",
                    storageKey: null
                }],
                storageKey: null
            },
            Y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_text_centered",
                storageKey: null
            },
            J = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "secondary_text",
                storageKey: null
            },
            Z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            },
            ee = [{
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
            te = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "text_color",
                plural: !1,
                selections: ee,
                storageKey: null
            },
            ne = {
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
                    selections: [G, z, j, K, X, Y, J, Z, te],
                    storageKey: null
                }],
                storageKey: null
            },
            re = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "accessibility_caption",
                storageKey: null
            },
            oe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "carousel_parent_id",
                storageKey: null
            },
            ae = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "bloks_app_url",
                storageKey: null
            },
            ie = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_have_sharing_friction",
                storageKey: null
            },
            le = {
                alias: null,
                args: null,
                concreteType: "XDTSharingFrictionInfo",
                kind: "LinkedField",
                name: "sharing_friction_info",
                plural: !1,
                selections: [ae, ie],
                storageKey: null
            },
            se = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "preview",
                storageKey: null
            },
            ue = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "lat",
                storageKey: null
            },
            ce = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "lng",
                storageKey: null
            },
            de = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_audio",
                storageKey: null
            },
            me = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "user_id",
                storageKey: null
            },
            pe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "viewer_has_liked",
                storageKey: null
            },
            _e = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: [a, p, k, f],
                storageKey: null
            },
            fe = {
                alias: null,
                args: null,
                concreteType: "XDTNoteEmojiReactionInfo",
                kind: "LinkedField",
                name: "reactions",
                plural: !0,
                selections: [_e, {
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
            ge = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "audio_type",
                storageKey: null
            },
            he = {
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
            },
            ye = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_mute_audio",
                storageKey: null
            },
            Ce = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_mute_audio_reason",
                storageKey: null
            },
            be = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "display_artist",
                storageKey: null
            },
            ve = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "title",
                storageKey: null
            },
            Se = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "audio_cluster_id",
                storageKey: null
            },
            Re = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_audio_title",
                storageKey: null
            },
            Le = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "audio_asset_id",
                storageKey: null
            },
            Ee = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_mute_audio_reason_type",
                storageKey: null
            },
            ke = {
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
            },
            Ie = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "__typename",
                storageKey: null
            },
            Te = {
                alias: null,
                args: null,
                concreteType: "XDTRelationshipInfoDict",
                kind: "LinkedField",
                name: "friendship_status",
                plural: !1,
                selections: [P, x, A, w, $, N, M, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "is_bestie",
                    storageKey: null
                }],
                storageKey: null
            },
            De = {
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
            xe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "position",
                storageKey: null
            },
            $e = {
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
                        selections: [o, k, f, p, D, a],
                        storageKey: null
                    }, xe],
                    storageKey: null
                }],
                storageKey: null
            },
            Pe = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "secondary_text_color",
                plural: !1,
                selections: ee,
                storageKey: null
            },
            Ne = {
                alias: null,
                args: null,
                concreteType: "XDTButtonSpec",
                kind: "LinkedField",
                name: "banner",
                plural: !1,
                selections: [G, z, j, K, X, Y, J, Z, te, Pe],
                storageKey: null
            },
            Me = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_type",
                storageKey: null
            },
            we = {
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
            Ae = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "description",
                storageKey: null
            },
            Fe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "misinformation_type",
                storageKey: null
            },
            Oe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_applied_timestamp",
                storageKey: null
            },
            Be = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_layout",
                storageKey: null
            },
            We = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "session_id",
                storageKey: null
            },
            qe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "sub_category",
                storageKey: null
            },
            Ue = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "display_uri",
                storageKey: null
            },
            Ve = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "previous_submitter",
                plural: !1,
                selections: [f, p, a],
                storageKey: null
            },
            He = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "link",
                storageKey: null
            },
            Ge = {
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
            ze = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_liked",
                storageKey: null
            },
            je = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "like_count",
                storageKey: null
            },
            Ke = {
                name: "client__relayID",
                args: null,
                fragment: {
                    kind: "InlineFragment",
                    selections: [a],
                    type: "XDTMediaDict",
                    abstractKey: null
                },
                kind: "RelayResolver",
                storageKey: null,
                isOutputType: !0
            },
            Qe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "logging_info_token",
                storageKey: null
            },
            Xe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_trending_in_clips",
                storageKey: null
            },
            Ye = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_explicit",
                storageKey: null
            },
            Je = [f, a],
            Ze = {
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
                    selections: [c, d, u],
                    storageKey: null
                }],
                storageKey: null
            },
            et = [ve],
            tt = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "attribution_type",
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisPostRootQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XDTMediaInfoListResponse",
                    kind: "LinkedField",
                    name: "xdt_api__v1__media__shortcode__web_info",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTMediaDict",
                        kind: "LinkedField",
                        name: "items",
                        plural: !0,
                        selections: [r, {
                            kind: "RequiredField",
                            field: o,
                            action: "THROW"
                        }, a, i, l, s, m, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "coauthor_producers",
                            plural: !0,
                            selections: g,
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "invited_coauthor_producers",
                            plural: !0,
                            selections: g,
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "facepile_top_likers",
                            plural: !0,
                            selections: [p, o, f],
                            storageKey: null
                        }, h, y, C, b, v, {
                            alias: null,
                            args: null,
                            concreteType: "XDTSponsorTag",
                            kind: "LinkedField",
                            name: "sponsor_tags",
                            plural: !0,
                            selections: [S, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "sponsor",
                                plural: !1,
                                selections: [o, f],
                                storageKey: null
                            }],
                            storageKey: null
                        }, R, L, E, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "user",
                            plural: !1,
                            selections: [o, f, k, p, I, T, _, D, F, O],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "group",
                            plural: !1,
                            selections: [o, f, p, I, T, _],
                            storageKey: null
                        }, B, W, q, U, V, H, ne, {
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaDict",
                            kind: "LinkedField",
                            name: "carousel_media",
                            plural: !0,
                            selections: [a, o, re, h, C, R, L, b, oe, le, se, E, m, ne, H],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTLocationDict",
                            kind: "LinkedField",
                            name: "location",
                            plural: !1,
                            selections: [o, ue, ce, Q, p],
                            storageKey: null
                        }, de, {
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
                                selections: [me, a, Z, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "user",
                                    plural: !1,
                                    selections: [f, p, k],
                                    storageKey: null
                                }, pe, fe],
                                storageKey: null
                            }],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTClipsMetadataDict",
                            kind: "LinkedField",
                            name: "clips_metadata",
                            plural: !1,
                            selections: [ge, he, {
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
                                    selections: [ye, Ce],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTTrackData",
                                    kind: "LinkedField",
                                    name: "music_asset_info",
                                    plural: !1,
                                    selections: [be, ve, Se],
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
                                selections: [Re, ye, Le, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTOriginalSoundConsumptionInfo",
                                    kind: "LinkedField",
                                    name: "consumption_info",
                                    plural: !1,
                                    selections: [Ce, Ee],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "ig_artist",
                                    plural: !1,
                                    selections: [f],
                                    storageKey: null
                                }],
                                storageKey: null
                            }],
                            storageKey: null
                        }, ke, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisMobilePostFragment"
                        }, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisDesktopPostFragment"
                        }, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisDesktopPostLayoutFragment"
                        }, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisPostPageWrapperFragment"
                        }, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisPostContextFragment"
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisPostRootQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XDTMediaInfoListResponse",
                    kind: "LinkedField",
                    name: "xdt_api__v1__media__shortcode__web_info",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTMediaDict",
                        kind: "LinkedField",
                        name: "items",
                        plural: !0,
                        selections: [r, o, a, i, l, s, m, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "coauthor_producers",
                            plural: !0,
                            selections: [o, p, _, f, a, Ie, k, D, Te, De],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "invited_coauthor_producers",
                            plural: !0,
                            selections: [o, p, _, f, a, k, D],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "facepile_top_likers",
                            plural: !0,
                            selections: [p, o, f, a],
                            storageKey: null
                        }, h, y, C, b, v, {
                            alias: null,
                            args: null,
                            concreteType: "XDTSponsorTag",
                            kind: "LinkedField",
                            name: "sponsor_tags",
                            plural: !0,
                            selections: [S, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "sponsor",
                                plural: !1,
                                selections: [o, f, a, k, p, _],
                                storageKey: null
                            }],
                            storageKey: null
                        }, R, L, E, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "user",
                            plural: !1,
                            selections: [o, f, k, p, I, T, _, D, F, O, a, Ie, {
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
                                selections: [d],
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
                            selections: [o, f, p, I, T, _, a],
                            storageKey: null
                        }, B, W, q, U, V, $e, {
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaOverlayPayloadSchema",
                            kind: "LinkedField",
                            name: "media_overlay_info",
                            plural: !1,
                            selections: [Ne, ve, Me, we, {
                                alias: null,
                                args: null,
                                concreteType: "XDTButtonSpec",
                                kind: "LinkedField",
                                name: "buttons",
                                plural: !0,
                                selections: [G, z, j, K, X, Y, J, Pe, Z, te, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "headline_text",
                                    storageKey: null
                                }],
                                storageKey: null
                            }, Ae, X, Fe, Oe, Be, We, qe],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaDict",
                            kind: "LinkedField",
                            name: "carousel_media",
                            plural: !0,
                            selections: [a, o, re, h, C, R, L, b, oe, le, se, E, m, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaOverlayPayloadSchema",
                                kind: "LinkedField",
                                name: "media_overlay_info",
                                plural: !1,
                                selections: [Ne, Me, we, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTButtonSpec",
                                    kind: "LinkedField",
                                    name: "buttons",
                                    plural: !0,
                                    selections: [G, z, j, K, X, Y, J, Pe, Z, te],
                                    storageKey: null
                                }, Ae, X, Fe, Oe, Be, We, qe, ve],
                                storageKey: null
                            }, $e, V, r, Ue, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "user",
                                plural: !1,
                                selections: [o, a],
                                storageKey: null
                            }, y, U, l, Ve, He, Ge, ze, je, Ke, s, Qe],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTLocationDict",
                            kind: "LinkedField",
                            name: "location",
                            plural: !1,
                            selections: [o, ue, ce, Q, p, Ie],
                            storageKey: null
                        }, de, {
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
                                selections: [me, a, Z, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "user",
                                    plural: !1,
                                    selections: [f, p, k, a, me],
                                    storageKey: null
                                }, pe, fe, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "media_id",
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "floating_context_item_type",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTCommentDict",
                                kind: "LinkedField",
                                name: "comment",
                                plural: !1,
                                selections: [Z, o],
                                storageKey: null
                            }, _e],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTClipsMetadataDict",
                            kind: "LinkedField",
                            name: "clips_metadata",
                            plural: !1,
                            selections: [ge, he, {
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
                                    selections: [ye, Ce, Xe],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTTrackData",
                                    kind: "LinkedField",
                                    name: "music_asset_info",
                                    plural: !1,
                                    selections: [be, ve, Se, Ye],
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
                                selections: [Re, ye, Le, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTOriginalSoundConsumptionInfo",
                                    kind: "LinkedField",
                                    name: "consumption_info",
                                    plural: !1,
                                    selections: [Ce, Ee, Xe],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "ig_artist",
                                    plural: !1,
                                    selections: Je,
                                    storageKey: null
                                }, Ye],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "is_shared_to_fb",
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
                                    selections: [o, {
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
                                        selections: Je,
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }],
                                storageKey: null
                            }],
                            storageKey: null
                        }, ke, ze, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "open_carousel_submission_state",
                            storageKey: null
                        }, oe, Ue, se, re, Ve, He, Ge, je, Ke, Qe, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "carousel_media_count",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "comment_count",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTCommentDict",
                            kind: "LinkedField",
                            name: "preview_comments",
                            plural: !0,
                            selections: [Ie, o, Z, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "user",
                                plural: !1,
                                selections: [o, D, f, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "has_liked_comment",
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
                            name: "top_likers",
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
                                selections: [p, {
                                    alias: "userID",
                                    args: null,
                                    kind: "ScalarField",
                                    name: "pk_id",
                                    storageKey: null
                                }, f, a],
                                storageKey: null
                            }, Ie],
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
                            name: "enable_media_notes_production",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "media_repost_count",
                            storageKey: null
                        }, {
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
                        }, {
                            name: "client__srcSet",
                            args: null,
                            fragment: {
                                kind: "InlineFragment",
                                selections: [V, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaDict",
                                    kind: "LinkedField",
                                    name: "carousel_media",
                                    plural: !0,
                                    selections: [Ze, a],
                                    storageKey: null
                                }, Ze],
                                type: "XDTMediaDict",
                                abstractKey: null
                            },
                            kind: "RelayResolver",
                            storageKey: null,
                            isOutputType: !0
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTSharingFrictionInfo",
                            kind: "LinkedField",
                            name: "sharing_friction_info",
                            plural: !1,
                            selections: [ie, ae],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTCommentDict",
                            kind: "LinkedField",
                            name: "caption",
                            plural: !1,
                            selections: [Z, o, {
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
                            }],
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
                            kind: "ScalarField",
                            name: "can_see_insights_as_brand",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTAffiliateInfo",
                            kind: "LinkedField",
                            name: "affiliate_info",
                            plural: !1,
                            selections: [{
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "disclosure_tag",
                                storageKey: null
                            }, Ie],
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
                            }, a],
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
                            concreteType: "XDTFeedDemotionControlDict",
                            kind: "LinkedField",
                            name: "feed_demotion_control",
                            plural: !1,
                            selections: et,
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTFeedDemotionControlDict",
                            kind: "LinkedField",
                            name: "feed_recs_demotion_control",
                            plural: !1,
                            selections: et,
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
                                        selections: [xe, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTUserDict",
                                            kind: "LinkedField",
                                            name: "user",
                                            plural: !1,
                                            selections: [o, k, D, p, f, a],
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
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "is_shared_from_basel",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "fb_comment_count",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "all_previous_submitters",
                            plural: !0,
                            selections: [Ie, a, o, f, p, k, D, Te, De],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaFollowHashtagInfo",
                            kind: "LinkedField",
                            name: "follow_hashtag_info",
                            plural: !1,
                            selections: [Q, p, a, Ie],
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
                            }, tt],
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
                            }, tt],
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
                            kind: "ScalarField",
                            name: "commenting_disabled_for_viewer",
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: n("PolarisPostRootQuery_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__media__shortcode__web_info"]
                },
                name: "PolarisPostRootQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)