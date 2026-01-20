__d("PolarisAdsUtils", ["InstagramODS"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "1";

    function s(e, t) {
        return e === null || e === "" || t === null || t === "" ? !1 : (e === void 0 && r("InstagramODS").incr("web.ads.story.media_background.bottom_background_color.undefined"), t === void 0 && r("InstagramODS").incr("web.ads.story..media_background.top_background_color.undefined"), !0)
    }

    function u(e, t) {
        return e === null || e === "" || t === null || t === "" ? !1 : (e === void 0 && r("InstagramODS").incr("web.ads.story.background_and_text.background_color.undefined"), t === void 0 && r("InstagramODS").incr("web.ads.story.background_and_text.text_color.undefined"), !0)
    }

    function c(e, t) {
        if (!(t == null || e == null) && t > 0 && e > 0) return e * 1 / t
    }
    l.MEDIA_TYPE_IMAGE = e, l.hasReelMediaBackground = s, l.hasBackgroundAndTextColors = u, l.getAspectRatio = c
}), 98)