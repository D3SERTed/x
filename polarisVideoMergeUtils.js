__d("polarisVideoMergeUtils", ["gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "/api/v1/media/configure_to_clips/";

    function s(e) {
        if (e.type !== "video") return !1;
        var t = e.video;
        return !!t
    }

    function u(e, t) {
        return t !== 1 ? !1 : s(e)
    }

    function c() {
        return r("gkx")("32990")
    }
    l.CONFIGURE_TO_CLIPS_ENDPOINT = e, l.isMediaEligibleForVideoMerge = s, l.isMediaEligibleForReels = u, l.isUserEligibleForOAReuseToggle = c
}), 98)