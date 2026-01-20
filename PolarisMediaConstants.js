__d("PolarisMediaConstants", ["FBLogger", "justknobx", "keyMirror"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "UNSUPPORTED_MEDIA_TYPE",
        s = 2.5,
        u = 60.5;

    function c() {
        return p() ? 3 / 4 * .99 : 4 / 5 * .99
    }
    var d = 1.91 * 1.01;

    function m() {
        return p() ? 3 / 4 : 4 / 5
    }

    function p() {
        return r("justknobx")._("4990")
    }
    var _ = 9 / 16,
        f = r("keyMirror")({
            center_crop: null
        }),
        g = {
            ALBUM: 3,
            ANIMATED_MEDIA: 12,
            AUDIO: 11,
            BROADCAST: 7,
            BUNDLE: 5,
            CAROUSEL_V2: 8,
            COLLECTION: 10,
            IMAGE: 1,
            MAP: 6,
            STATIC_STICKER: 13,
            VIDEO: 2,
            WEBVIEW: 4
        };

    function h(t) {
        switch (t) {
            case 1:
                return "GraphImage";
            case 2:
                return "GraphVideo";
            case 8:
                return "GraphSidecar";
            default:
                return r("FBLogger")("ig_web").mustfix("unexpected post media type: %s", t), e
        }
    }
    var y = {
            ALBUM: "album",
            DRAFT: "draft",
            FEED: "default",
            IGTV: "igtv",
            IGTV_DRAFT: "igtv_draft",
            IGTV_WITH_FEED: "igtv_with_feed",
            LIVE_REACTION: "live_reaction",
            NAMETAG_SELFIE: "nametag_selfie",
            PROFILE: "profile",
            PROFILE_PIC: "profile_pic",
            REEL: "reel"
        },
        C = {
            CLOSE_FRIENDS: 5,
            DEFAULT: 0,
            DEPRECATED_BESTIES: 2,
            FAN_CLUB: 4,
            ONLY_ME: 1,
            REHEARSAL: 3
        },
        b = {
            AD: 2,
            NETEGO: 3,
            ORGANIC: 1,
            STATIC_MODEL: 4,
            UNDEFINED: 0
        };
    l.FEED_MINIMUM_VIDEO_DURATION = s, l.FEED_MAXIMUM_VIDEO_DURATION = u, l.imageAspectRatioMin = c, l.IMAGE_ASPECT_RATIO_MAX = d, l.videoAspectRatioMin = m, l.VIDEO_ASPECT_RATIO_DOVETAIL_MIN = _, l.VIDEOTRANSFORM = f, l.MediaTypes = g, l.mapMediaTypeToGraphType = h, l.MediaPublishMode = y, l.MediaVisibility = C, l.UnitItemType = b
}), 98)