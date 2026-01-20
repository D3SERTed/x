__d("polarisGetSidecarChildFromMediaDict", ["PolarisMediaModel", "PolarisUpcomingEventTypes", "nullthrows", "polarisGetPostFromMediaDict", "polarisGetTaggedUsersFromUserTagInfosDict", "polarisNormalizeMediaDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, a) {
        var i, l, s = new(r("PolarisMediaModel"))(o("polarisNormalizeMediaDicts").extractMediaDict(e));
        return {
            accessibilityCaption: e.accessibility_caption,
            carouselParentId: e.carousel_parent_id != null ? r("nullthrows")(e.carousel_parent_id.split("_")[0]) : void 0,
            dashInfo: {
                is_dash_eligible: !!e.is_dash_eligible,
                number_of_qualities: e.number_of_qualities,
                video_dash_manifest: e.video_dash_manifest
            },
            dimensions: s.getDimensions(),
            displayResources: o("polarisGetPostFromMediaDict").getDisplayResources(s.getImageCandidates()),
            floating_context_items: e.floating_context_items,
            id: s.getPostId(),
            inventorySource: a != null ? a : void 0,
            isVideo: s.isVideo(),
            mediaOverlayInfo: o("polarisGetPostFromMediaDict").getMediaOverlayInfoFromMediaOverlayPayloadSchema(e.media_overlay_info),
            mediaPreview: e.preview,
            owner: {
                id: n != null ? n : ""
            },
            sensitivityFrictionInfo: null,
            sharingFrictionInfo: o("polarisGetPostFromMediaDict").getSharingFrictionInfoFromSharingFrictionInfoAPISchema(e.sharing_friction_info),
            src: o("polarisGetPostFromMediaDict").getPostSrc(s.getImageCandidates()),
            trackingToken: t,
            upcomingEvent: e.upcoming_event && o("PolarisUpcomingEventTypes").getUpcomingEventFromUpcomingEventDict(e.upcoming_event),
            usertags: e.usertag_infos_dict ? r("polarisGetTaggedUsersFromUserTagInfosDict")(e.usertag_infos_dict) : void 0,
            videoResources: (i = o("polarisGetPostFromMediaDict").getVideoResources(e)) != null ? i : [],
            videoUrl: (l = e.video_versions) == null || (l = l[0]) == null ? void 0 : l.url
        }
    }
    l.default = e
}), 98)