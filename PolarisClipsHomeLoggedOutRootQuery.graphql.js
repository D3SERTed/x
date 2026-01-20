__d("PolarisClipsHomeLoggedOutRootQuery.graphql", ["PolarisClipsHomeLoggedOutRootQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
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
                name: "__typename",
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
            i = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_unpublished",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "full_name",
                storageKey: null
            },
            c = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_verified",
                storageKey: null
            },
            d = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_type",
                storageKey: null
            },
            m = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "name",
                storageKey: null
            },
            p = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "title",
                storageKey: null
            },
            _ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_explicit",
                storageKey: null
            },
            f = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_trending_in_clips",
                storageKey: null
            },
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            },
            h = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action",
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "action_url",
                storageKey: null
            },
            C = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "button_type",
                storageKey: null
            },
            b = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "has_chevron",
                storageKey: null
            },
            v = {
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
                }, m, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "src",
                    storageKey: null
                }],
                storageKey: null
            },
            S = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "is_text_centered",
                storageKey: null
            },
            R = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "secondary_text",
                storageKey: null
            },
            L = [{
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
            E = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "secondary_text_color",
                plural: !1,
                selections: L,
                storageKey: null
            },
            k = {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "text_color",
                plural: !1,
                selections: L,
                storageKey: null
            },
            I = [h, y, C, b, v, S, R, E, g, k],
            T = {
                alias: null,
                args: null,
                concreteType: "XDTButtonSpec",
                kind: "LinkedField",
                name: "banner",
                plural: !1,
                selections: I,
                storageKey: null
            },
            D = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "layout",
                storageKey: null
            },
            x = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "description",
                storageKey: null
            },
            $ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "misinformation_type",
                storageKey: null
            },
            P = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_applied_timestamp",
                storageKey: null
            },
            N = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_layout",
                storageKey: null
            },
            M = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "overlay_type",
                storageKey: null
            },
            w = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "session_id",
                storageKey: null
            },
            A = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "sub_category",
                storageKey: null
            },
            F = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "height",
                storageKey: null
            },
            O = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
                storageKey: null
            },
            B = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "width",
                storageKey: null
            },
            W = {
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
                    selections: [F, O, B],
                    storageKey: null
                }],
                storageKey: null
            },
            q = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "user_id",
                storageKey: null
            },
            U = {
                alias: null,
                args: null,
                concreteType: "XDTUserDict",
                kind: "LinkedField",
                name: "user",
                plural: !1,
                selections: [o, l, u, i],
                storageKey: null
            },
            V = [p];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisClipsHomeLoggedOutRootQuery",
                selections: [{
                    args: null,
                    kind: "FragmentSpread",
                    name: "PolarisClipsHomeLoggedOutRootFragment_query"
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisClipsHomeLoggedOutRootQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XDTClipsFeedResponseConnection",
                    kind: "LinkedField",
                    name: "xdt_api__v1__clips__clips_on_logged_out_connection_v2",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTClipsFeedResponseEdge",
                        kind: "LinkedField",
                        name: "edges",
                        plural: !0,
                        selections: [{
                            alias: null,
                            args: null,
                            concreteType: "XDTClipsItemDict",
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
                                selections: [r, o, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "code",
                                    storageKey: null
                                }, a, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "user",
                                    plural: !1,
                                    selections: [o, i, l, s, u, a, {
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
                                    }, c, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "is_private",
                                        storageKey: null
                                    }, r, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "is_embeds_disabled",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "original_height",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "original_width",
                                    storageKey: null
                                }, d, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_shared_from_basel",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "logging_info_token",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "inventory_source",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTCreativeConfigDict",
                                    kind: "LinkedField",
                                    name: "creative_config",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTEffectPreviewDict",
                                        kind: "LinkedField",
                                        name: "effect_configs",
                                        plural: !0,
                                        selections: [o, m],
                                        storageKey: null
                                    }],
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
                                            selections: [i, o, a, u, l, c],
                                            storageKey: null
                                        }],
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
                                    selections: [a, m],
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
                                            }, p, {
                                                alias: null,
                                                args: null,
                                                kind: "ScalarField",
                                                name: "display_artist",
                                                storageKey: null
                                            }, _, {
                                                alias: null,
                                                args: null,
                                                kind: "ScalarField",
                                                name: "cover_artwork_thumbnail_uri",
                                                storageKey: null
                                            }],
                                            storageKey: null
                                        }, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTMusicConsumptionInfoDict",
                                            kind: "LinkedField",
                                            name: "music_consumption_info",
                                            plural: !1,
                                            selections: [f, {
                                                alias: null,
                                                args: null,
                                                kind: "ScalarField",
                                                name: "should_mute_audio",
                                                storageKey: null
                                            }],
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
                                            selections: [i, o, l],
                                            storageKey: null
                                        }, _, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTOriginalSoundConsumptionInfo",
                                            kind: "LinkedField",
                                            name: "consumption_info",
                                            plural: !1,
                                            selections: [f, {
                                                alias: null,
                                                args: null,
                                                kind: "ScalarField",
                                                name: "should_mute_audio_reason_type",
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
                                    kind: "ScalarField",
                                    name: "product_type",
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
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "attribution_type",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTCommentDict",
                                    kind: "LinkedField",
                                    name: "caption",
                                    plural: !1,
                                    selections: [g, a, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "has_translation",
                                        storageKey: null
                                    }, {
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
                                            name: "loading_translation",
                                            storageKey: null
                                        }, {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "translated_text",
                                            storageKey: null
                                        }]
                                    }],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "invited_coauthor_producers",
                                    plural: !0,
                                    selections: [a, o, u, s, i, c, l],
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
                                    concreteType: "XDTMediaDict",
                                    kind: "LinkedField",
                                    name: "carousel_media",
                                    plural: !0,
                                    selections: [a, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTMediaOverlayPayloadSchema",
                                        kind: "LinkedField",
                                        name: "media_overlay_info",
                                        plural: !1,
                                        selections: [T, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTBloksRenderResponse",
                                            kind: "LinkedField",
                                            name: "bloks_data",
                                            plural: !1,
                                            selections: [D],
                                            storageKey: null
                                        }, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTButtonSpec",
                                            kind: "LinkedField",
                                            name: "buttons",
                                            plural: !0,
                                            selections: I,
                                            storageKey: null
                                        }, x, v, $, P, N, M, w, A, p],
                                        storageKey: null
                                    }, o],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaOverlayPayloadSchema",
                                    kind: "LinkedField",
                                    name: "media_overlay_info",
                                    plural: !1,
                                    selections: [T, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTBloksRenderResponse",
                                        kind: "LinkedField",
                                        name: "bloks_data",
                                        plural: !1,
                                        selections: [D, r],
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTButtonSpec",
                                        kind: "LinkedField",
                                        name: "buttons",
                                        plural: !0,
                                        selections: [h, y, C, b, v, S, R, E, g, k, {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "headline_text",
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }, x, v, $, P, N, M, w, A, p],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "link_text",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "link",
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
                                    name: "like_count",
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
                                    name: "has_liked",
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
                                    kind: "ScalarField",
                                    name: "view_count",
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
                                    name: "client__relayID",
                                    args: null,
                                    fragment: {
                                        kind: "InlineFragment",
                                        selections: [o],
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
                                    name: "organic_tracking_token",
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
                                    kind: "ScalarField",
                                    name: "taken_at",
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
                                    name: "fb_comment_count",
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
                                        selections: [d, {
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTMediaDict",
                                            kind: "LinkedField",
                                            name: "carousel_media",
                                            plural: !0,
                                            selections: [W, o],
                                            storageKey: null
                                        }, W],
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
                                    name: "can_viewer_reshare",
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
                                        name: "should_have_sharing_friction",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "bloks_app_url",
                                        storageKey: null
                                    }],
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
                                        selections: [o, q, {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "media_id",
                                            storageKey: null
                                        }, g, {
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
                                            selections: [U, {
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
                                            selections: [q, l, u, i, o],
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
                                        selections: [g, a],
                                        storageKey: null
                                    }, U],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "audience",
                                    storageKey: null
                                }, {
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
                                        selections: [F, B, O],
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "is_dash_eligible",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "number_of_qualities",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "video_dash_manifest",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTVideoVersion",
                                    kind: "LinkedField",
                                    name: "video_versions",
                                    plural: !0,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "type",
                                        storageKey: null
                                    }, O, B, F],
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
                                    name: "preview",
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
                                    }, o],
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
                                    selections: V,
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTFeedDemotionControlDict",
                                    kind: "LinkedField",
                                    name: "feed_recs_demotion_control",
                                    plural: !1,
                                    selections: V,
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTUserDict",
                                    kind: "LinkedField",
                                    name: "coauthor_producers",
                                    plural: !0,
                                    selections: [a, o],
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "open_carousel_submission_state",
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
                                                selections: [{
                                                    alias: null,
                                                    args: null,
                                                    kind: "ScalarField",
                                                    name: "position",
                                                    storageKey: null
                                                }, {
                                                    alias: null,
                                                    args: null,
                                                    concreteType: "XDTUserDict",
                                                    kind: "LinkedField",
                                                    name: "user",
                                                    plural: !1,
                                                    selections: [a, u, c, l, i, o],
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
                                    name: "view_state_item_type",
                                    storageKey: null
                                }],
                                storageKey: null
                            }, r],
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
                    filters: ["data"],
                    handle: "connection",
                    key: "PolarisClipsHomeLoggedOutRootFragment__xdt_api__v1__clips__clips_on_logged_out_connection_v2",
                    kind: "LinkedHandle",
                    name: "xdt_api__v1__clips__clips_on_logged_out_connection_v2"
                }]
            },
            params: {
                id: n("PolarisClipsHomeLoggedOutRootQuery_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__clips__clips_on_logged_out_connection_v2"]
                },
                name: "PolarisClipsHomeLoggedOutRootQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)