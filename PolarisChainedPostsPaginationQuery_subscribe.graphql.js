__d("PolarisChainedPostsPaginationQuery_subscribe.graphql", ["PolarisChainedPostsPaginationQuery_subscribe_instagramRelayOperation"], (function(t, n, r, o, a, i) {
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
            }],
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
                name: "number_of_qualities",
                storageKey: null
            },
            _ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "video_dash_manifest",
                storageKey: null
            },
            f = {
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
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_height",
                storageKey: null
            },
            h = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_width",
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "organic_tracking_token",
                storageKey: null
            },
            C = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "full_name",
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
                name: "profile_pic_url",
                storageKey: null
            },
            S = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_unpublished",
                storageKey: null
            },
            R = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_verified",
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
                name: "product_type",
                storageKey: null
            },
            k = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_type",
                storageKey: null
            },
            I = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "position",
                storageKey: null
            },
            T = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action",
                storageKey: null
            },
            D = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action_url",
                storageKey: null
            },
            x = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "button_type",
                storageKey: null
            },
            $ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_chevron",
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
            w = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            },
            A = [{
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
            F = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "text_color",
                plural: !1,
                selections: A,
                storageKey: null
            },
            O = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "secondary_text_color",
                plural: !1,
                selections: A,
                storageKey: null
            },
            B = {
                alias: null,
                args: null,
                concreteType: "XDTButtonSpec",
                kind: "LinkedField",
                name: "banner",
                plural: !1,
                selections: [T, D, x, $, P, N, M, w, F, O],
                storageKey: null
            },
            W = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "title",
                storageKey: null
            },
            q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_type",
                storageKey: null
            },
            U = {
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
                name: "session_id",
                storageKey: null
            },
            K = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "sub_category",
                storageKey: null
            },
            Q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "accessibility_caption",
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
                kind: "ScalarField",
                name: "bloks_app_url",
                storageKey: null
            },
            J = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "should_have_sharing_friction",
                storageKey: null
            },
            Z = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "preview",
                storageKey: null
            },
            ee = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "display_uri",
                storageKey: null
            },
            te = [o, r],
            ne = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "previous_submitter",
                plural: !1,
                selections: [b, v, r],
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
            ae = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_liked",
                storageKey: null
            },
            ie = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "like_count",
                storageKey: null
            },
            le = {
                name: "client__relayID",
                args: null,
                fragment: {
                    kind: "InlineFragment",
                    selections: [r],
                    type: "XDTMediaDict",
                    abstractKey: null
                },
                kind: "RelayResolver",
                storageKey: null,
                isOutputType: !0
            },
            se = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "logging_info_token",
                storageKey: null
            },
            ue = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_body",
                storageKey: null
            },
            ce = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_icon",
                storageKey: null
            },
            de = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_style",
                storageKey: null
            },
            me = [ue, ce, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "confirmation_title",
                storageKey: null
            }, de, {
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
                selections: [r, w, {
                    alias: null,
                    args: null,
                    concreteType: "XDTFeedDemotionControlDict",
                    kind: "LinkedField",
                    name: "demotion_control",
                    plural: !1,
                    selections: [ue, ce, de],
                    storageKey: null
                }],
                storageKey: null
            }, W],
            pe = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "user_id",
                storageKey: null
            },
            _e = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: [r, v, C, b],
                storageKey: null
            },
            fe = {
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
                    selections: [u, c, s],
                    storageKey: null
                }],
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisChainedPostsPaginationQuery_subscribe",
                selections: [{
                    args: null,
                    kind: "FragmentSpread",
                    name: "PolarisChainedPostsPaginationQuery_items_connection"
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisChainedPostsPaginationQuery_subscribe",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XDTChainingExperienceFeedConnectionResponse",
                    kind: "LinkedField",
                    name: "xdt_api__v1__discover__chaining_experience_feed_connection",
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
                                selections: [r, o, a, i, l, d, m, p, _, f, g, h, y, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "user",
                                    plural: !1,
                                    selections: [o, C, b, v, {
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
                                    }, S, R, r, {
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
                                            name: "is_feed_favorite",
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }, L],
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
                                }, E, k, {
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
                                            selections: [o, C, b, v, R, r],
                                            storageKey: null
                                        }, I],
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaOverlayPayloadSchema",
                                    kind: "LinkedField",
                                    name: "media_overlay_info",
                                    plural: !1,
                                    selections: [B, W, q, U, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTButtonSpec",
                                        kind: "LinkedField",
                                        name: "buttons",
                                        plural: !0,
                                        selections: [T, D, x, $, P, N, M, O, w, F, {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "headline_text",
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }, V, P, H, G, z, j, K],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaDict",
                                    kind: "LinkedField",
                                    name: "carousel_media",
                                    plural: !0,
                                    selections: [r, o, Q, m, _, g, h, f, X, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTSharingFrictionInfo",
                                        kind: "LinkedField",
                                        name: "sharing_friction_info",
                                        plural: !1,
                                        selections: [Y, J],
                                        storageKey: null
                                    }, Z, y, d, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTMediaOverlayPayloadSchema",
                                        kind: "LinkedField",
                                        name: "media_overlay_info",
                                        plural: !1,
                                        selections: [B, q, U, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTButtonSpec",
                                            kind: "LinkedField",
                                            name: "buttons",
                                            plural: !0,
                                            selections: [T, D, x, $, P, N, M, O, w, F],
                                            storageKey: null
                                        }, V, P, H, G, z, j, K, W],
                                        storageKey: null
                                    }, k, a, ee, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTUserDict",
                                        kind: "LinkedField",
                                        name: "user",
                                        plural: !1,
                                        selections: te,
                                        storageKey: null
                                    }, p, E, {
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
                                            selections: [I, {
                                                alias: null,
                                                args: null,
                                                concreteType: "XDTUserDict",
                                                kind: "LinkedField",
                                                name: "user",
                                                plural: !1,
                                                selections: [r, C, R, v, b],
                                                storageKey: null
                                            }],
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }, i, ne, re, oe, ae, ie, le, l, se],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTFeedDemotionControlDict",
                                    kind: "LinkedField",
                                    name: "feed_recs_demotion_control",
                                    plural: !1,
                                    selections: me,
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTFeedDemotionControlDict",
                                    kind: "LinkedField",
                                    name: "feed_demotion_control",
                                    plural: !1,
                                    selections: me,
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
                                        selections: [r, {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "media_id",
                                            storageKey: null
                                        }, w, pe, {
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
                                        }, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTUserDict",
                                            kind: "LinkedField",
                                            name: "user",
                                            plural: !1,
                                            selections: [pe, v, C, b, r],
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
                                        selections: [w, o],
                                        storageKey: null
                                    }, _e],
                                    storageKey: null
                                }, ae, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "open_carousel_submission_state",
                                    storageKey: null
                                }, X, ee, Z, Q, ne, re, oe, ie, le, se, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "invited_coauthor_producers",
                                    plural: !0,
                                    selections: [o, r, C, S, b, R, v],
                                    storageKey: null
                                }, {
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
                                    selections: [L, o, w, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTUserDict",
                                        kind: "LinkedField",
                                        name: "user",
                                        plural: !1,
                                        selections: [o, R, b, r],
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
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "facepile_top_likers",
                                    plural: !0,
                                    selections: [v, r],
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
                                    concreteType: "XDTClipsMetadataDict",
                                    kind: "LinkedField",
                                    name: "clips_metadata",
                                    plural: !1,
                                    selections: [{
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
                                                selections: [b, r],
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
                                            alias: "userID",
                                            args: null,
                                            kind: "ScalarField",
                                            name: "pk_id",
                                            storageKey: null
                                        }, b, r],
                                        storageKey: null
                                    }, L],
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
                                        selections: [k, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTMediaDict",
                                            kind: "LinkedField",
                                            name: "carousel_media",
                                            plural: !0,
                                            selections: [fe, r],
                                            storageKey: null
                                        }, fe],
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
                                    selections: [J, Y],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTCommentDict",
                                    kind: "LinkedField",
                                    name: "caption",
                                    plural: !1,
                                    selections: [w],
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
                                    kind: "ScalarField",
                                    name: "is_paid_partnership",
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
                                    }],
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
                                    }, r],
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
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "coauthor_producers",
                                    plural: !0,
                                    selections: te,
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
                                                selections: [I, {
                                                    alias: null,
                                                    args: null,
                                                    concreteType: "XDTUserDict",
                                                    kind: "LinkedField",
                                                    name: "user",
                                                    plural: !1,
                                                    selections: [o, C, R, v, b, r],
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
                                }],
                                storageKey: null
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
                    }],
                    storageKey: null
                }, {
                    alias: null,
                    args: t,
                    filters: [],
                    handle: "connection",
                    key: "PolarisChainedPostsPaginationQuery_xdt_api__v1__discover__chaining_experience_feed_connection",
                    kind: "LinkedHandle",
                    name: "xdt_api__v1__discover__chaining_experience_feed_connection"
                }]
            },
            params: {
                id: n("PolarisChainedPostsPaginationQuery_subscribe_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__discover__chaining_experience_feed_connection"]
                },
                name: "PolarisChainedPostsPaginationQuery_subscribe",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)