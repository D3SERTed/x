__d("PolarisCreationV2State", ["$InternalEnum", "keyMirror"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            LANDSCAPE: "LANDSCAPE_16_9",
            ORIGINAL: "ORIGINAL",
            PORTRAIT: "PORTRAIT_4_5",
            PORTRAIT_DOVETAIL: "PORTRAIT_9_16",
            SQUARE: "SQUARE_1_1"
        },
        s = r("keyMirror")({
            none: null,
            off: null,
            on: null
        }),
        u = n("$InternalEnum")({
            Caption: "caption",
            IsSingleVideoPost: "is_single_video_post"
        }),
        c = n("$InternalEnum")({
            Feed: "feed",
            Reels: "reels"
        });
    l.CropTypes = e, l.AUDIO_STATUS = s, l.ThreadsCrosspostingIneligibileReason = u, l.FacebookCrosspostingShareToSurfaceType = c
}), 98)