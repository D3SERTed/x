__d("PolarisStoriesV3ReelPageStandaloneQuery.graphql", ["PolarisStoriesV3ReelPageStandaloneQuery_instagramRelayOperation", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = {
                defaultValue: !1,
                kind: "LocalArgument",
                name: "is_highlight"
            },
            t = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "media_id"
            },
            r = {
                defaultValue: null,
                kind: "LocalArgument",
                name: "reel_ids_arr"
            },
            o = [{
                kind: "Variable",
                name: "media_id",
                variableName: "media_id"
            }, {
                kind: "Variable",
                name: "reel_ids_arr",
                variableName: "reel_ids_arr"
            }],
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
                name: "reel_type",
                storageKey: null
            },
            l = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_height",
                storageKey: null
            },
            s = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "original_width",
                storageKey: null
            },
            u = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "url",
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
                name: "width",
                storageKey: null
            },
            m = {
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
                    selections: [u, c, d],
                    storageKey: null
                }],
                storageKey: null
            },
            p = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "media_type",
                storageKey: null
            },
            _ = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "pk",
                storageKey: null
            },
            f = {
                alias: null,
                args: null,
                concreteType: "XDTUnviewableAuthorInfo",
                kind: "LinkedField",
                name: "unviewable_authors_infos",
                plural: !0,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "author_ids",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "display_title_text",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "display_description_text",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "gating_type",
                    storageKey: null
                }],
                storageKey: null
            },
            g = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "title",
                storageKey: null
            },
            h = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "interop_messaging_user_fbid",
                storageKey: null
            },
            y = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "name",
                storageKey: null
            },
            C = {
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
                }, y, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "src",
                    storageKey: null
                }],
                storageKey: null
            },
            b = [{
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
            v = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "text",
                storageKey: null
            },
            S = [{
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
            }, C, {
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
            }, {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "secondary_text_color",
                plural: !1,
                selections: b,
                storageKey: null
            }, v, {
                alias: null,
                args: null,
                concreteType: "XDTTextColorSpec",
                kind: "LinkedField",
                name: "text_color",
                plural: !1,
                selections: b,
                storageKey: null
            }],
            R = {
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
                    selections: S,
                    storageKey: null
                }, {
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
                }, {
                    alias: null,
                    args: null,
                    concreteType: "XDTButtonSpec",
                    kind: "LinkedField",
                    name: "buttons",
                    plural: !0,
                    selections: S,
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "description",
                    storageKey: null
                }, C, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "misinformation_type",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "overlay_applied_timestamp",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "overlay_layout",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "overlay_type",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "session_id",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "sub_category",
                    storageKey: null
                }, g],
                storageKey: null
            },
            L = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "background_color",
                storageKey: null
            },
            E = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "x",
                storageKey: null
            },
            k = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "y",
                storageKey: null
            },
            I = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "rotation",
                storageKey: null
            },
            T = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "username",
                storageKey: null
            },
            D = [u],
            x = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "product_type",
                storageKey: null
            },
            $ = [E, k, d, c, I, a],
            P = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "link",
                storageKey: null
            },
            N = [L],
            M = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "profile_pic_url",
                storageKey: null
            },
            w = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "can_reshare",
                storageKey: null
            },
            A = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "__typename",
                storageKey: null
            },
            F = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "user_id",
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: [e, t, r],
                kind: "Fragment",
                metadata: null,
                name: "PolarisStoriesV3ReelPageStandaloneQuery",
                selections: [{
                    alias: null,
                    args: o,
                    concreteType: "XDTReelsMedia",
                    kind: "LinkedField",
                    name: "xdt_api__v1__feed__reels_media",
                    plural: !1,
                    selections: [{
                        kind: "RequiredField",
                        field: {
                            alias: null,
                            args: null,
                            concreteType: "XDTReelDict",
                            kind: "LinkedField",
                            name: "reels_media",
                            plural: !0,
                            selections: [a, i, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaDict",
                                kind: "LinkedField",
                                name: "items",
                                plural: !0,
                                selections: [a, l, s, m, p],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "user",
                                plural: !1,
                                selections: [_, a],
                                storageKey: null
                            }, {
                                args: null,
                                kind: "FragmentSpread",
                                name: "PolarisStoriesV3DeleteMediaContextProvider_reel"
                            }, {
                                args: null,
                                kind: "FragmentSpread",
                                name: "PolarisStoriesV3ReelStandalone_reel"
                            }, {
                                args: null,
                                kind: "FragmentSpread",
                                name: "usePolarisStoriesV3RedirectOnEmptyReelEffect_reel"
                            }],
                            storageKey: null
                        },
                        action: "THROW"
                    }, f],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: "XDTViewer",
                    kind: "LinkedField",
                    name: "xdt_viewer",
                    plural: !1,
                    selections: [{
                        args: null,
                        kind: "FragmentSpread",
                        name: "PolarisStoriesV3DeleteMediaContextProvider_viewer"
                    }, {
                        args: null,
                        kind: "FragmentSpread",
                        name: "PolarisStoriesV3ReelStandalone_viewer"
                    }],
                    storageKey: null
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: [r, t, e],
                kind: "Operation",
                name: "PolarisStoriesV3ReelPageStandaloneQuery",
                selections: [{
                    alias: null,
                    args: o,
                    concreteType: "XDTReelsMedia",
                    kind: "LinkedField",
                    name: "xdt_api__v1__feed__reels_media",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTReelDict",
                        kind: "LinkedField",
                        name: "reels_media",
                        plural: !0,
                        selections: [a, i, {
                            alias: null,
                            args: null,
                            concreteType: "XDTMediaDict",
                            kind: "LinkedField",
                            name: "items",
                            plural: !0,
                            selections: [a, l, s, m, p, _, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "has_audio",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTStoryMusicStickerTappableObject",
                                kind: "LinkedField",
                                name: "story_music_stickers",
                                plural: !0,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTFlattenedMusicInfo",
                                    kind: "LinkedField",
                                    name: "music_asset_info",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "should_mute_audio",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "should_mute_audio_reason",
                                        storageKey: null
                                    }, g, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "display_artist",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "user",
                                plural: !1,
                                selections: [_, a, h],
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
                                selections: [_, R, a, l, s],
                                storageKey: null
                            }, R, {
                                alias: null,
                                args: null,
                                concreteType: "XDTCommentDict",
                                kind: "LinkedField",
                                name: "caption",
                                plural: !1,
                                selections: [v, L, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "background_color_alpha",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "text_color",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "text_size",
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "accessibility_caption",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "code",
                                storageKey: null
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
                                name: "taken_at",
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
                                }, u],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTMediaVCRTappableObject",
                                kind: "LinkedField",
                                name: "visual_comment_reply_sticker_info",
                                plural: !0,
                                selections: [E, k, d, c, I, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaVCRTappableData",
                                    kind: "LinkedField",
                                    name: "vcr_sticker",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "original_comment_id",
                                        storageKey: null
                                    }, {
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "original_media_code",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTStoryBloksStickerDict",
                                kind: "LinkedField",
                                name: "story_bloks_stickers",
                                plural: !0,
                                selections: [E, k, d, c, I, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTBloksStickerDataDict",
                                    kind: "LinkedField",
                                    name: "bloks_sticker",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        concreteType: "XDTBloksStickerNativeProps",
                                        kind: "LinkedField",
                                        name: "sticker_data",
                                        plural: !1,
                                        selections: [{
                                            alias: null,
                                            args: null,
                                            concreteType: "XDTBloksStickerNativePropsIGMention",
                                            kind: "LinkedField",
                                            name: "ig_mention",
                                            plural: !1,
                                            selections: [{
                                                alias: null,
                                                args: null,
                                                kind: "ScalarField",
                                                name: "full_name",
                                                storageKey: null
                                            }, T],
                                            storageKey: null
                                        }],
                                        storageKey: null
                                    }, a],
                                    storageKey: null
                                }, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTStoryLinkTappableObject",
                                kind: "LinkedField",
                                name: "story_link_stickers",
                                plural: !0,
                                selections: [E, k, d, c, I, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTStoryLinkInfoDict",
                                    kind: "LinkedField",
                                    name: "story_link",
                                    plural: !1,
                                    selections: D,
                                    storageKey: null
                                }, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTStoryHashtagTappableObject",
                                kind: "LinkedField",
                                name: "story_hashtags",
                                plural: !0,
                                selections: [E, k, d, c, I, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTStoryHashtagDict",
                                    kind: "LinkedField",
                                    name: "hashtag",
                                    plural: !1,
                                    selections: [y, a],
                                    storageKey: null
                                }, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTStoryLocationTappableObject",
                                kind: "LinkedField",
                                name: "story_locations",
                                plural: !0,
                                selections: [E, k, d, c, I, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTLocationDict",
                                    kind: "LinkedField",
                                    name: "location",
                                    plural: !1,
                                    selections: [_],
                                    storageKey: null
                                }, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTStoryBloksTappableObject",
                                kind: "LinkedField",
                                name: "story_bloks_tappables",
                                plural: !0,
                                selections: [E, k, d, c, I, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTStoryBloksTappableStickerDict",
                                    kind: "LinkedField",
                                    name: "bloks_tappable_sticker",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "bloks_parameters",
                                        storageKey: null
                                    }, a],
                                    storageKey: null
                                }, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTStoryFeedMediaTappableObject",
                                kind: "LinkedField",
                                name: "story_feed_media",
                                plural: !0,
                                selections: [E, k, d, c, I, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "media_code",
                                    storageKey: null
                                }, a, x],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTTextPostShareToIgStoryStickerTappableObject",
                                kind: "LinkedField",
                                name: "text_post_share_to_ig_story_stickers",
                                plural: !0,
                                selections: [E, k, d, c, I, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTTextPostShareToIgStoryStickerDict",
                                    kind: "LinkedField",
                                    name: "text_post_share_to_ig_story_sticker",
                                    plural: !1,
                                    selections: [{
                                        alias: null,
                                        args: null,
                                        kind: "ScalarField",
                                        name: "attribution_url",
                                        storageKey: null
                                    }],
                                    storageKey: null
                                }, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTStoryCountdownTappableObject",
                                kind: "LinkedField",
                                name: "story_countdowns",
                                plural: !0,
                                selections: $,
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTStoryQuestionTappableObject",
                                kind: "LinkedField",
                                name: "story_questions",
                                plural: !0,
                                selections: $,
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTStorySliderTappableObject",
                                kind: "LinkedField",
                                name: "story_sliders",
                                plural: !0,
                                selections: $,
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
                            }, P, {
                                alias: null,
                                args: null,
                                concreteType: "XDTReelMediaBackground",
                                kind: "LinkedField",
                                name: "reel_media_background",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaBackgroundColor",
                                    kind: "LinkedField",
                                    name: "top",
                                    plural: !1,
                                    selections: N,
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    concreteType: "XDTMediaBackgroundColor",
                                    kind: "LinkedField",
                                    name: "bottom",
                                    plural: !1,
                                    selections: N,
                                    storageKey: null
                                }],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "video_duration",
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
                                kind: "ScalarField",
                                name: "expiring_at",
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
                                    selections: [T, _, a],
                                    storageKey: null
                                }],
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
                            }, x, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "reshared_story_media_author",
                                plural: !1,
                                selections: [M, T, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTStoryAppAttributionDict",
                                kind: "LinkedField",
                                name: "story_app_attribution",
                                plural: !1,
                                selections: [{
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "app_action_text",
                                    storageKey: null
                                }, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "app_icon_url",
                                    storageKey: null
                                }, y, {
                                    alias: null,
                                    args: null,
                                    kind: "ScalarField",
                                    name: "content_url",
                                    storageKey: null
                                }, P, a],
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "has_translation",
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
                                name: "can_see_insights_as_brand",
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
                                name: "audience",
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
                                name: "viewer_count",
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTUserDict",
                                kind: "LinkedField",
                                name: "viewers",
                                plural: !0,
                                selections: [M, a],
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
                                name: "can_reply",
                                storageKey: null
                            }, w, A],
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            concreteType: "XDTUserDict",
                            kind: "LinkedField",
                            name: "user",
                            plural: !1,
                            selections: [_, a, T, A, {
                                condition: "is_highlight",
                                kind: "Condition",
                                passingValue: !1,
                                selections: [{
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
                                    }],
                                    storageKey: null
                                }]
                            }, h, F, M, {
                                alias: null,
                                args: null,
                                kind: "ScalarField",
                                name: "is_verified",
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
                                name: "is_private",
                                storageKey: null
                            }],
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
                            concreteType: "XDTReelCoverMediaClientDict",
                            kind: "LinkedField",
                            name: "cover_media",
                            plural: !1,
                            selections: [{
                                alias: null,
                                args: null,
                                concreteType: "XDTReelCoverMediaImageVersionClientDict",
                                kind: "LinkedField",
                                name: "cropped_image_version",
                                plural: !1,
                                selections: D,
                                storageKey: null
                            }, {
                                alias: null,
                                args: null,
                                concreteType: "XDTReelCoverMediaImageVersionClientDict",
                                kind: "LinkedField",
                                name: "full_image_version",
                                plural: !1,
                                selections: D,
                                storageKey: null
                            }],
                            storageKey: null
                        }, g, w, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "latest_reel_media",
                            storageKey: null
                        }, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "muted",
                            storageKey: null
                        }],
                        storageKey: null
                    }, f],
                    storageKey: null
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
                        selections: [a, _, F, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "can_see_organic_insights",
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: n("PolarisStoriesV3ReelPageStandaloneQuery_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__feed__reels_media", "xdt_viewer"]
                },
                name: "PolarisStoriesV3ReelPageStandaloneQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)