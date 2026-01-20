__d("polarisGetPostFromGraphMediaInterface", ["PolarisMediaConstants", "PolarisMediaOverlayInfoTypes", "PolarisUpcomingEventTypes", "filterObject", "nullthrows", "polarisGetImageResourceFromGraphImageResource", "polarisGetLocationFromGraphLocation", "polarisGetRelatedMediaFromGraphMediaInterface", "polarisGetRelatedVideoMediaFromGraphMediaInterface", "polarisGetSensitivityFrictionInfoFromGraphMediaSensitivityFrictionInfo", "polarisGetShareIdsFromGraphMediaShareableTracking", "polarisGetSharingFrictionInfoFromGraphMediaSharingFrictionInfo", "polarisGetSidecarChildFromGraphMediaInterface", "polarisGetSponsorFromGraphSponsorTag", "polarisGetTaggedUserFromGraphTaggedUser", "polarisGetUserFromGraphUser", "polarisGetVideoResourceFromGraphVideoResource", "polarisMediaOverlayInfoUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = e.owner;
        return !n || !t ? !1 : n.id === t.id
    }

    function s(e) {
        var t = e.owner;
        if (!t) return !1;
        var n = t.isPrivate,
            r = n === void 0 ? !1 : n;
        return r
    }

    function u(e) {
        var t = e.owner;
        if (!t) return !1;
        var n = t.isUnpublished,
            r = n === void 0 ? !1 : n;
        return r
    }

    function c(e) {
        var t = e.isEmbedsDisabled,
            n = t === void 0 ? !1 : t,
            r = e.isPrivate,
            o = r === void 0 ? !1 : r,
            a = e.isUnpublished,
            i = a === void 0 ? !1 : a;
        return !(n || o || i)
    }

    function d(e) {
        return (e.sidecarChildren || []).length > 0
    }

    function m(e, t) {
        var n = o("polarisMediaOverlayInfoUtils").getMediaOverlayType(e.mediaOverlayInfo);
        switch (t) {
            case o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_TYPES.MISINFORMATION:
                return o("polarisMediaOverlayInfoUtils").isMediaOverlayTypeMisinfo(n);
            case o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_TYPES.SENSITIVITY:
                return o("polarisMediaOverlayInfoUtils").isMediaOverlayTypeSensitiveContent(n);
            case o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_TYPES.NEWSWORTHY_CONTENT_BOTTOM_BANNER:
                return o("polarisMediaOverlayInfoUtils").isMediaOverlayTypeNewsworthyContent(n);
            default:
                return !1
        }
    }

    function p(e) {
        return m(e, o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_TYPES.MISINFORMATION)
    }

    function _(e) {
        return m(e, o("PolarisMediaOverlayInfoTypes").MEDIA_OVERLAY_TYPES.SENSITIVITY)
    }

    function f(e) {
        return o("polarisMediaOverlayInfoUtils").isMediaOverlayLayoutSupported(o("polarisMediaOverlayInfoUtils").getMediaOverlayLayout(e.mediaOverlayInfo))
    }

    function g(e) {
        var t = e.mediaOverlayInfo;
        return t != null && f(e) ? t : null
    }

    function h(e, t) {
        var n = g(e);
        return n != null ? o("polarisMediaOverlayInfoUtils").getMediaOverlayBottomBannerInfo(n, t) : null
    }

    function y(e, t) {
        return e != null ? o("polarisMediaOverlayInfoUtils").getMediaOverlayBottomBannerInfo(e, t) : null
    }

    function C(e, t) {
        return h(e, t)
    }

    function b(e, t) {
        return h(e, t)
    }

    function v(e) {
        var t = g(e);
        return t != null ? o("polarisMediaOverlayInfoUtils").getMediaOverlayMediaCoverInfo(t) : null
    }

    function S(e) {
        return v(e)
    }

    function R(e) {
        return v(e)
    }

    function L(e) {
        if (S(e) != null && e.mediaPreview != null && e.mediaPreview !== "") return e;
        if (e.isSidecar === !0) {
            var t = e.sidecarChildren,
                n = t && t.length > 0 ? t[0] : null;
            if (n != null && R(n) != null && n.mediaPreview != null && n.mediaPreview !== "") return n
        }
        return null
    }

    function E(e) {
        return e.isSidecar === !0 ? o("PolarisMediaConstants").MediaTypes.CAROUSEL_V2 : e.isVideo === !0 ? o("PolarisMediaConstants").MediaTypes.VIDEO : o("PolarisMediaConstants").MediaTypes.IMAGE
    }
    var k = "pre_upload",
        I = "encoding_in_progress",
        T = "segmented_upload_and_encoding_in_progress",
        D = "encoding_complete",
        x = "encoding_failed",
        $ = "published";

    function P(e) {
        return [k, I, T].includes(e.encodingStatus)
    }
    var N = "clips",
        M = "igtv",
        w = "story";

    function A(e) {
        return F(e.productType)
    }

    function F(e) {
        return e === N
    }

    function O(e) {
        return e.commentsDisabled != null ? e.commentsDisabled : !1
    }

    function B(e) {
        return e.likeAndViewCountsDisabled != null ? e.likeAndViewCountsDisabled === !1 : !1
    }

    function W(e) {
        return e.code
    }

    function q(e) {
        return e.edge_sidecar_to_children && e.edge_sidecar_to_children.edges.map(function(t) {
            return r("polarisGetSidecarChildFromGraphMediaInterface")(t.node, e.owner, e.upcoming_event, e)
        })
    }

    function U(e) {
        var t = q(e);
        if (t != null && t.length > 0) {
            var n, r = t[0];
            return (n = r.thumbnailResources) != null ? n : []
        }
        return []
    }

    function V(e) {
        var t = q(e);
        if (t != null && t.length > 0) {
            var n, r = t[0];
            return (n = r.src) != null ? n : ""
        }
        return ""
    }

    function H(e) {
        var t, n, a, i, l, s, u = {
            accessibilityCaption: e.accessibility_caption === void 0 ? void 0 : e.accessibility_caption,
            attribution: e.attribution === void 0 ? void 0 : e.attribution,
            audience: e.audience === void 0 ? void 0 : e.audience,
            canSeeInsightsAsBrand: e.can_see_insights_as_brand,
            caption: e.edge_media_to_caption && e.edge_media_to_caption.edges[0] && e.edge_media_to_caption.edges[0].node.text,
            captionCreatedAt: ((t = e.edge_media_to_caption) == null || (t = t.edges[0]) == null || (t = t.node) == null ? void 0 : t.created_at) != null ? parseInt(e.edge_media_to_caption.edges[0].node.created_at, 10) : null,
            captionIsEdited: e.caption_is_edited,
            clipsMusicAttributionInfo: e.__typename === "GraphVideo" ? e.clips_music_attribution_info : void 0,
            coauthorProducers: (e.coauthor_producers || []).map(function(e) {
                return r("polarisGetUserFromGraphUser")(e)
            }),
            code: e.shortcode,
            commenterCount: e.commenter_count,
            commentingDisabledForViewer: e.commenting_disabled_for_viewer,
            commentsDisabled: e.comments_disabled,
            dashInfo: e.dash_info === void 0 ? void 0 : e.dash_info,
            dimensions: e.dimensions && {
                height: e.dimensions.height,
                width: e.dimensions.width
            },
            displayResources: e.display_resources && e.display_resources.map(r("polarisGetImageResourceFromGraphImageResource")),
            encodingStatus: e.encoding_status != null && e.encoding_status !== "" ? e.encoding_status : void 0,
            expiringAt: e.expiring_at_timestamp != null && e.expiring_at_timestamp !== 0 ? e.expiring_at_timestamp : void 0,
            felixProfileGridCrop: e.__typename === "GraphVideo" ? e.felix_profile_grid_crop : void 0,
            felixUploadState: e.__typename === "GraphVideo" ? e.felix_upload_state : void 0,
            followHashtagInfo: e.follow_hashtag_info,
            hasAudio: e.__typename === "GraphVideo" || e.__typename === "GraphStoryVideo" ? !!e.has_audio : !0,
            hasRankedComments: !!(e != null && e.has_ranked_comments),
            hasUpcomingEvent: e.has_upcoming_event,
            id: r("nullthrows")(e.id),
            isAd: e.is_ad,
            isAffiliate: e.is_affiliate === !0,
            isPaidPartnership: e.is_paid_partnership === !0,
            isPublished: e.__typename === "GraphVideo" ? e.is_published : void 0,
            isSidecar: e.__typename === "GraphSidecar",
            isSponsored: !1,
            isVideo: e.__typename === "GraphVideo" || e.__typename === "GraphStoryVideo" || e.is_video,
            likeAndViewCountsDisabled: e.like_and_view_counts_disabled,
            likedByViewer: e.viewer_has_liked,
            likers: e.edge_media_preview_like && e.edge_media_preview_like.edges && e.edge_media_preview_like.edges.map(function(e) {
                return r("polarisGetUserFromGraphUser")(e.node)
            }),
            location: e.location && r("polarisGetLocationFromGraphLocation")(e.location),
            mediaOverlayInfo: o("PolarisMediaOverlayInfoTypes").getMediaOverlayInfoFromGraphMediaInterface(e),
            mediaPreview: e.media_preview,
            mutingInfo: e.__typename === "GraphStoryVideo" ? e.muting_info : void 0,
            numComments: e.edge_media_to_comment || e.edge_media_preview_comment ? r("nullthrows")(e.edge_media_to_comment || e.edge_media_preview_comment).count : 0,
            numLikes: e == null || (n = e.edge_liked_by) == null ? void 0 : n.count,
            numPreviewLikes: e == null || (a = e.edge_media_preview_like) == null ? void 0 : a.count,
            overlayImageSrc: e.overlay_image_resources && e.overlay_image_resources !== void 0 && e.overlay_image_resources.length > 0 ? e.overlay_image_resources[0].src : null,
            owner: e.owner && r("polarisGetUserFromGraphUser")(e.owner),
            pinnedForUsers: (e.pinned_for_users || []).map(function(e) {
                return r("polarisGetUserFromGraphUser")(e)
            }),
            postedAt: e.taken_at_timestamp,
            previewCommentIds: e.edge_media_preview_comment && e.edge_media_preview_comment.edges && e.edge_media_preview_comment.edges.map(function(e) {
                return e.node.id
            }),
            productType: e.__typename === "GraphVideo" ? e.product_type : void 0,
            profileGridThumbnailFittingStyle: e.profile_grid_thumbnail_fitting_style,
            relatedMedia: (e.edge_web_media_to_related_media && e.edge_web_media_to_related_media.edges || []).map(function(e) {
                return r("polarisGetRelatedMediaFromGraphMediaInterface")(e.node)
            }),
            relatedVideoMedia: (((i = e.owner) == null ? void 0 : i.edge_owner_to_timeline_video_media) && ((l = e.owner) == null ? void 0 : l.edge_owner_to_timeline_video_media.edges) || []).map(function(e) {
                return r("polarisGetRelatedVideoMediaFromGraphMediaInterface")(e.node)
            }),
            savedByViewer: e.viewer_has_saved,
            savedByViewerToCollection: e.viewer_has_saved_to_collection,
            sensitivityFrictionInfo: e.sensitivity_friction_info && r("polarisGetSensitivityFrictionInfoFromGraphMediaSensitivityFrictionInfo")(e.sensitivity_friction_info),
            shareIds: e.share_ids != null ? r("polarisGetShareIdsFromGraphMediaShareableTracking")(e.share_ids) : void 0,
            sharingFrictionInfo: r("polarisGetSharingFrictionInfoFromGraphMediaSharingFrictionInfo")(e.sharing_friction_info),
            sidecarChildren: (s = q(e)) != null ? s : [],
            sponsors: e.edge_media_to_sponsor_user && e.edge_media_to_sponsor_user.edges.map(function(e) {
                return r("polarisGetSponsorFromGraphSponsorTag")(e.node)
            }),
            src: e.display_url,
            storyAppAttribution: e.story_app_attribution === void 0 ? void 0 : e.story_app_attribution,
            storyCtaUrl: e.story_cta_url === void 0 ? void 0 : e.story_cta_url,
            storyViewCount: e.story_view_count === void 0 ? void 0 : e.story_view_count,
            storyViewers: e.edge_story_media_viewers === void 0 ? void 0 : e.edge_story_media_viewers.edges.map(function(e) {
                return {
                    hasLiked: !1,
                    user: r("polarisGetUserFromGraphUser")(e.node)
                }
            }),
            tallProfileGridCrop: e.tall_profile_grid_crop,
            thumbnailResources: e.__typename !== "GraphSidecar" ? e.thumbnail_resources && e.thumbnail_resources.map(r("polarisGetImageResourceFromGraphImageResource")) : U(e),
            thumbnailSrc: e.__typename !== "GraphSidecar" ? e.thumbnail_src : V(e),
            thumbnailTallSrc: e.thumbnail_tall_src,
            title: e.__typename === "GraphVideo" ? e.title : void 0,
            trackingToken: e.tracking_token,
            upcomingEvent: e.upcoming_event && o("PolarisUpcomingEventTypes").getUpcomingEventFromUpcomingEventDict(e.upcoming_event),
            usertags: e.edge_media_to_tagged_user && e.edge_media_to_tagged_user.edges.map(function(e) {
                return r("polarisGetTaggedUserFromGraphTaggedUser")(e.node)
            }),
            videoDuration: e.video_duration === void 0 ? void 0 : e.video_duration,
            videoPlays: e.video_play_count === void 0 ? void 0 : e.video_play_count,
            videoResources: e.video_resources === void 0 ? void 0 : e.video_resources.map(r("polarisGetVideoResourceFromGraphVideoResource")),
            videoUrl: e.video_url != null ? e.video_url : void 0,
            videoViews: e.video_view_count === void 0 ? void 0 : e.video_view_count,
            viewerCanReshare: e.viewer_can_reshare,
            viewerInPhotoOfYou: e.viewer_in_photo_of_you
        };
        return r("filterObject")(u, function(e) {
            return e !== void 0
        })
    }
    l.getPostOwnerIsViewer = e, l.getPostOwnerIsPrivate = s, l.getPostOwnerIsUnpublished = u, l.getUserIsEmbeddable = c, l.getPostIsSidecar = d, l.isSidecarItemMediaOverlayTypeMisinfo = p, l.isSidecarItemMediaOverlayTypeSensitiveContent = _, l.getMediaOverlayBottomBannerInfoFromOverlayInfo = y, l.getMediaOverlayBottomBannerInfoFromRootPost = C, l.getMediaOverlayBottomBannerInfoFromSidecarChild = b, l.getMediaOverlayMediaCoverInfoFromPostOrSidecarItem = v, l.getMediaOverlayMediaCoverInfoFromPost = S, l.getMediaOverlayMediaCoverInfoFromSidecarChild = R, l.getPostOrSidecarItemForSensitivityOverlay = L, l.getPostMediaType = E, l.POST_ENCODING_COMPLETE = D, l.POST_ENCODING_FAILED = x, l.POST_ENCODING_PUBLISHED = $, l.getEncodingStatusWillChange = P, l.PRODUCT_TYPE_CLIPS = N, l.PRODUCT_TYPE_IGTV = M, l.PRODUCT_TYPE_STORY = w, l.isClipsPost = A, l.isClipsProductType = F, l.isPostCommentingOff = O, l.isPostLikeViewCountVisible = B, l.getPostShortCode = W, l.getPostFromGraphMediaInterface = H
}), 98)