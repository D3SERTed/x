__d("polarisGetSidecarChildFromGraphMediaInterface", ["PolarisMediaOverlayInfoTypes", "PolarisUpcomingEventTypes", "nullthrows", "polarisGetImageResourceFromGraphImageResource", "polarisGetSensitivityFrictionInfoFromGraphMediaSensitivityFrictionInfo", "polarisGetSharingFrictionInfoFromGraphMediaSharingFrictionInfo", "polarisGetTaggedUserFromGraphTaggedUser", "polarisGetUserFromGraphUser"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.media_preview
    }

    function s(t, n, a, i) {
        var l;
        return {
            accessibilityCaption: t.accessibility_caption === void 0 ? void 0 : t.accessibility_caption,
            dashInfo: t.dash_info === void 0 ? void 0 : t.dash_info,
            dimensions: babelHelpers.extends({}, r("nullthrows")((l = i.dimensions) != null ? l : t.dimensions)),
            displayResources: t.display_resources && t.display_resources.map(function(e) {
                return r("polarisGetImageResourceFromGraphImageResource")(e)
            }),
            id: r("nullthrows")(t.id),
            isVideo: r("nullthrows")(t.is_video),
            mediaOverlayInfo: o("PolarisMediaOverlayInfoTypes").getMediaOverlayInfoFromGraphMediaInterface(t),
            mediaPreview: e(t),
            owner: n && r("polarisGetUserFromGraphUser")(n),
            sensitivityFrictionInfo: t.sensitivity_friction_info && r("polarisGetSensitivityFrictionInfoFromGraphMediaSensitivityFrictionInfo")(t.sensitivity_friction_info),
            sharingFrictionInfo: r("polarisGetSharingFrictionInfoFromGraphMediaSharingFrictionInfo")(t.sharing_friction_info),
            src: r("nullthrows")(t.display_url),
            trackingToken: t.tracking_token,
            upcomingEvent: a && o("PolarisUpcomingEventTypes").getUpcomingEventFromUpcomingEventDict(a),
            usertags: t.edge_media_to_tagged_user && t.edge_media_to_tagged_user.edges.map(function(e) {
                return r("polarisGetTaggedUserFromGraphTaggedUser")(e.node)
            }),
            videoUrl: t.video_url != null ? t.video_url : void 0
        }
    }
    l.default = s
}), 98)