__d("polarisGetPostFromMediaDict", ["PolarisClipsConstants", "PolarisMediaHelpers", "PolarisMediaModel", "PolarisMediaTypes", "PolarisVideoResource", "filterObject", "polarisGetLocationFromLocationDict", "polarisGetSidecarChildFromMediaDict", "polarisGetSponsorItemsFromSponsorTagsDict", "polarisGetTaggedUsersFromUserTagInfosDict", "polarisGetTappableObjectsFromMediaDict", "polarisGetUserFromUserDict", "polarisMisinformationTypeUtils", "polarisNormalizeMediaDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["preview_url"];

    function s(e) {
        var t, n;
        return {
            icon_glyph: e == null ? void 0 : e.icon_glyph,
            icon_type: (t = e == null ? void 0 : e.icon_type) != null ? t : 0,
            name: (n = e == null ? void 0 : e.name) != null ? n : "",
            src: e == null ? void 0 : e.src
        }
    }

    function u(e) {
        var t, n, r, o, a, i;
        return {
            action: (t = e == null ? void 0 : e.action) != null ? t : 0,
            action_url: e == null ? void 0 : e.action_url,
            button_type: (n = e == null ? void 0 : e.button_type) != null ? n : 0,
            has_chevron: e == null ? void 0 : e.has_chevron,
            icon: s(e == null ? void 0 : e.icon),
            is_text_centered: e == null ? void 0 : e.is_text_centered,
            secondary_text: e == null ? void 0 : e.secondary_text,
            text: e == null ? void 0 : e.text,
            text_color: {
                dark: (r = e == null || (o = e.text_color) == null ? void 0 : o.dark) != null ? r : "",
                light: (a = e == null || (i = e.text_color) == null ? void 0 : i.light) != null ? a : ""
            }
        }
    }

    function c(e) {
        var t, n, r, a, i, l, s, c, d;
        return {
            banner: u(e == null ? void 0 : e.banner),
            bloks_data: e == null ? void 0 : e.bloks_data,
            buttons: [].concat((t = e == null ? void 0 : e.buttons) != null ? t : []).map(u),
            description: e == null ? void 0 : e.description,
            icon: {
                icon_glyph: e == null || (n = e.icon) == null ? void 0 : n.icon_glyph,
                icon_type: (r = e == null || (a = e.icon) == null ? void 0 : a.icon_type) != null ? r : 0,
                name: (i = e == null || (l = e.icon) == null ? void 0 : l.name) != null ? i : "",
                src: e == null || (s = e.icon) == null ? void 0 : s.src
            },
            misinformation_type: o("polarisMisinformationTypeUtils").getMisinformationType(e == null ? void 0 : e.misinformation_type),
            overlay_layout: (c = e == null ? void 0 : e.overlay_layout) != null ? c : 0,
            overlay_type: (d = e == null ? void 0 : e.overlay_type) != null ? d : "",
            title: e == null ? void 0 : e.title
        }
    }

    function d(e) {
        var t;
        return e != null ? {
            bloksAppUrl: e.bloks_app_url,
            shouldHaveSharingFriction: (t = e.should_have_sharing_friction) != null ? t : !1
        } : null
    }

    function m(e) {
        var t;
        return e != null ? {
            id: e.id,
            name: (t = e.name) != null ? t : "",
            profile_pic_url: e.profile_pic_url
        } : null
    }

    function p(t) {
        var n, r, o = t.preview_url,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return babelHelpers.extends({}, a, {
            id: (n = a.id) != null ? n : "",
            name: (r = a.name) != null ? r : ""
        })
    }

    function _(e) {
        var t, n = e.sprite_height,
            r = e.sprite_urls,
            o = e.sprite_width;
        if (!(n == null || o == null || r == null || !Array.isArray(r))) return [{
            configHeight: n,
            configWidth: o,
            src: (t = r[0]) != null ? t : ""
        }]
    }
    var f = {
        besties: "MediaAudience.BESTIES",
        fan_club: "MediaAudience.FAN_CLUB"
    };

    function g(e) {
        var t;
        if (e.audience != null) return (t = f[e.audience]) != null ? t : e.audience
    }

    function h(e) {
        var t = null;
        return e.story_cta && e.story_cta[0].links && (t = e.story_cta[0].links[0].webUri), t
    }

    function y(e) {
        if (e.story_music_stickers == null) return null;
        var t = null;
        return e.story_music_stickers.forEach(function(e) {
            var n;
            (n = e.music_asset_info) != null && n.should_mute_audio && (t = {
                should_mute_audio: e.music_asset_info.should_mute_audio,
                should_mute_audio_reason: e.music_asset_info.should_mute_audio_reason
            })
        }), t
    }

    function C(e) {
        return o("PolarisMediaHelpers").getImageSrcSet(e).filter(function(e) {
            return e.configWidth !== e.configHeight
        })
    }

    function b(e) {
        var t;
        return (t = o("PolarisMediaHelpers").getImageSrcSet(e)[0]) == null ? void 0 : t.src
    }

    function v(e, t, n, a) {
        if (e == null) return [];
        var i = o("polarisNormalizeMediaDicts").normalizeMediaDicts([].concat(e)).entities.mediaDicts;
        return Object.values(i).map(function(o) {
            var i = babelHelpers.extends({}, o, {
                original_height: e[0].original_height,
                original_width: e[0].original_width
            });
            return r("polarisGetSidecarChildFromMediaDict")(i, t, n, a)
        })
    }

    function S(e) {
        return e ? e.audio_type === o("PolarisClipsConstants").ORIGINAL_MUSIC_CANONICAL_TYPE ? L(e.original_sound_info) : R(e.music_info) : null
    }

    function R(e) {
        var t, n, r, o, a, i = e == null || (t = e.music_asset_info) == null ? void 0 : t.display_artist,
            l = e == null || (n = e.music_asset_info) == null ? void 0 : n.title,
            s = e == null || (r = e.music_consumption_info) == null ? void 0 : r.should_mute_audio,
            u = e == null || (o = e.music_consumption_info) == null ? void 0 : o.should_mute_audio_reason,
            c = e == null || (a = e.music_asset_info) == null ? void 0 : a.audio_cluster_id;
        return i != null && l != null && u != null && c != null ? {
            artist_name: i,
            audio_id: c,
            should_mute_audio: s || !1,
            should_mute_audio_reason: u,
            song_name: l,
            uses_original_audio: !1
        } : null
    }

    function L(e) {
        var t, n, r = e == null || (t = e.ig_artist) == null ? void 0 : t.username,
            o = e == null ? void 0 : e.original_audio_title,
            a = e == null ? void 0 : e.should_mute_audio,
            i = e == null || (n = e.consumption_info) == null ? void 0 : n.should_mute_audio_reason,
            l = e == null ? void 0 : e.audio_asset_id;
        return r != null && o != null && i != null && l != null ? {
            artist_name: r,
            audio_id: l,
            should_mute_audio: a || !1,
            should_mute_audio_reason: i,
            song_name: o,
            uses_original_audio: !0
        } : null
    }

    function E(e) {
        var t;
        return e == null || (t = e.video_versions) == null ? void 0 : t.map(function(e) {
            var t, n, r;
            return {
                configHeight: (t = e == null ? void 0 : e.height) != null ? t : 0,
                configWidth: (n = e == null ? void 0 : e.width) != null ? n : 0,
                mimeType: null,
                profile: o("PolarisVideoResource").PROFILE_MAIN,
                src: (r = e == null ? void 0 : e.url) != null ? r : "",
                type: o("PolarisMediaTypes").MediaVersionType.cast(e == null ? void 0 : e.type)
            }
        })
    }

    function k(e, t, n) {
        var a, i, l, s, u, f, R, L, k, I, T, D, x, $, P, N, M, w, A, F, O, B, W, q, U, V, H, G, z, j, K, Q, X, Y, J = new(r("PolarisMediaModel"))(o("polarisNormalizeMediaDicts").extractMediaDict(e)),
            Z = J.isVideo(),
            ee = e.can_reshare === !0 || e.can_viewer_reshare === !0,
            te = (a = e.can_reshare) != null ? a : !0,
            ne = S(e.clips_metadata),
            re = J.getPostId(),
            oe = (i = n == null ? void 0 : n[re]) != null ? i : re,
            ae = {
                accessibilityCaption: e.accessibility_caption,
                attribution: (l = e.attribution) == null ? void 0 : l.name,
                audience: g(e),
                boostedStatus: e.boosted_status,
                boostUnavailableIdentifier: e.boost_unavailable_identifier,
                boostUnavailableReason: e.boost_unavailable_reason,
                canSeeInsightsAsBrand: e.can_see_insights_as_brand,
                canViewerRepost: e.enable_media_notes_production,
                caption: (s = e.caption) == null ? void 0 : s.text,
                captionBackgroundColor: (u = e.caption) == null ? void 0 : u.background_color,
                captionBackgroundColorAlpha: (f = e.caption) == null ? void 0 : f.background_color_alpha,
                captionCommentId: (R = e.caption) == null ? void 0 : R.pk,
                captionCreatedAt: (L = e.caption) == null ? void 0 : L.created_at,
                captionHasTranslation: (k = e.caption) == null ? void 0 : k.has_translation,
                captionIsEdited: e.caption_is_edited,
                captionTextColor: (I = e.caption) == null ? void 0 : I.text_color,
                captionTextSize: (T = e.caption) == null ? void 0 : T.text_size,
                clipsAttributionInfo: e == null ? void 0 : e.clips_attribution_info,
                clipsMetadata: e == null ? void 0 : e.clips_metadata,
                clipsMusicAttributionInfo: ne,
                coauthorProducers: e.coauthor_producers && e.coauthor_producers.map(function(e) {
                    return r("polarisGetUserFromUserDict")(e)
                }),
                code: e.code,
                commentingDisabledForViewer: e.commenting_disabled_for_viewer,
                commentsDisabled: e.comments_disabled || !1,
                dashInfo: {
                    is_dash_eligible: e.is_dash_eligible === 1,
                    number_of_qualities: e.number_of_qualities,
                    video_dash_manifest: e.video_dash_manifest
                },
                dimensions: J.getDimensions(),
                displayResources: C(J.getImageCandidates()),
                expiringAt: e.expiring_at,
                explore: J.explore,
                fbCommentCount: (D = e.fb_comment_count) != null ? D : void 0,
                fbLikeCount: (x = e.fb_like_count) != null ? x : void 0,
                feedDemotionControl: e.feed_demotion_control,
                feedRecsDemotionControl: e.feed_recs_demotion_control,
                felixProfileGridCrop: Z ? ($ = J.media_cropping_info) == null ? void 0 : $.square_crop : void 0,
                firstFrameSrc: (P = e.image_versions2) == null || (P = P.additional_candidates) == null || (P = P.first_frame) == null ? void 0 : P.url,
                floating_context_items: e.floating_context_items,
                followHashtagInfo: m(e.follow_hashtag_info),
                group: e.group != null ? r("polarisGetUserFromUserDict")(e.group) : null,
                hasAudio: (N = e.has_audio) != null ? N : ne != null,
                hasRankedComments: !0,
                highlightReelIds: e.highlight_reel_ids,
                id: oe,
                igMediaSharingDisabled: e.ig_media_sharing_disabled,
                inventorySource: e.inventory_source,
                invitedCoauthorProducers: (M = e.invited_coauthor_producers && ((w = e.invited_coauthor_producers) == null ? void 0 : w.map(function(e) {
                    return r("polarisGetUserFromUserDict")(e)
                }))) != null ? M : [],
                isAffiliate: ((A = e.affiliate_info) == null ? void 0 : A.disclosure_tag) != null,
                isFeedbackAggregated: (F = (O = e.crosspost_metadata) == null ? void 0 : O.is_feedback_aggregated) != null ? F : void 0,
                isFeedFeedbackAggregated: (B = (W = e.crosspost_metadata) == null ? void 0 : W.is_feed_feedback_aggregated) != null ? B : void 0,
                isPaidPartnership: e.is_paid_partnership === !0,
                isSeen: e.is_seen === !0,
                isSharedFromBasel: (q = e.is_shared_from_basel) != null ? q : void 0,
                isSharedToFb: (U = (V = e.clips_metadata) == null ? void 0 : V.is_shared_to_fb) != null ? U : void 0,
                isSidecar: e.carousel_media_count != null && e.carousel_media_count > 0,
                isSponsored: !1,
                isVideo: Z,
                likeAndViewCountsDisabled: e.like_and_view_counts_disabled,
                likedByViewer: e.has_liked,
                likers: e.likers && e.likers.map(function(e) {
                    return r("polarisGetUserFromUserDict")(e)
                }),
                location: e.location != null ? r("polarisGetLocationFromLocationDict")(e.location) : void 0,
                mainFeedCarouselStartingMediaId: e.main_feed_carousel_starting_media_id,
                mediaAttributionData: e == null || (H = e.media_attributions_data) == null ? void 0 : H[0],
                mediaOverlayInfo: c(e.media_overlay_info),
                mediaPreview: e.preview,
                mutingInfo: y(e),
                numComments: e.comment_count,
                numLikes: e.like_count,
                numPreviewLikes: e.like_count,
                overlayImageSrc: e.overlay_image_versions && e.overlay_image_versions[0].src,
                owner: e.owner != null ? r("polarisGetUserFromUserDict")(e.owner) : {
                    id: (G = e.user) != null ? G : ""
                },
                ownerId: e.user,
                postedAt: e.taken_at,
                previewCommentIds: [].concat((z = e.preview_comments) != null ? z : []),
                productType: e.product_type,
                relatedMedia: [],
                resharedStoryMediaAuthor: e.reshared_story_media_author,
                savedByViewer: e.has_viewer_saved,
                savedByViewerToCollection: e.saved_collection_ids ? e.saved_collection_ids.length > 0 : !1,
                sensitivityFrictionInfo: null,
                sharingFrictionInfo: d(e.sharing_friction_info),
                sidecarChildren: v(e.carousel_media, e.organic_tracking_token, e.user, e.inventory_source),
                sponsors: e.sponsor_tags ? r("polarisGetSponsorItemsFromSponsorTagsDict")(e.sponsor_tags) : void 0,
                src: b(J.getImageCandidates()),
                storyAppAttribution: e.story_app_attribution ? p(e.story_app_attribution) : void 0,
                storyCtaUrl: h(e),
                storySliders: e.story_sliders,
                storySliderVoterInfos: e.story_slider_voter_infos,
                storyViewCount: e.viewer_count,
                storyViewers: [],
                tappableObjects: r("polarisGetTappableObjectsFromMediaDict")(e),
                thumbnailResources: e.thumbnails ? _(e.thumbnails) : void 0,
                thumbnailSrc: b(J.getImageCandidates()),
                title: e.title,
                topLikers: [].concat((j = e.top_likers) != null ? j : []),
                trackingToken: e.organic_tracking_token,
                usertags: e.usertag_infos_dict ? r("polarisGetTaggedUsersFromUserTagInfosDict")(e.usertag_infos_dict) : void 0,
                videoDuration: e.video_duration,
                videoPlays: (K = e.play_count) != null ? K : 0,
                videoResources: (Q = E(e)) != null ? Q : [],
                videoSubtitlesConfidence: e == null ? void 0 : e.video_subtitles_confidence,
                videoSubtitlesEnabled: e == null ? void 0 : e.video_subtitles_enabled,
                videoSubtitlesIsAutoGenerated: e == null ? void 0 : e.video_subtitles_is_auto_generated,
                videoSubtitlesUri: e == null ? void 0 : e.video_subtitles_uri,
                videoUrl: e == null || (X = e.video_versions) == null || (X = X[0]) == null ? void 0 : X.url,
                videoViews: (Y = e.view_count) != null ? Y : 0,
                viewerCanReshare: t === !0 ? te : ee,
                viewerInPhotoOfYou: e.photo_of_you,
                viewStateItemType: e.view_state_item_type,
                wearableAttributionInfo: e.wearable_attribution_info
            };
        return r("filterObject")(ae, function(e) {
            return e !== void 0
        })
    }

    function I(e) {
        if (e == null) return null;
        var t = e.pk;
        if (t == null) return null;
        var n = o("polarisNormalizeMediaDicts").normalizeMediaDicts([e]).entities.mediaDicts;
        return n[t] == null ? null : k(n[t])
    }
    l.getMediaOverlayInfoFromMediaOverlayPayloadSchema = c, l.getSharingFrictionInfoFromSharingFrictionInfoAPISchema = d, l.getDisplayResources = C, l.getPostSrc = b, l.getVideoResources = E, l.getPostFromMediaDict = k, l.getPostFromNonNormalizedMediaDict = I
}), 98)