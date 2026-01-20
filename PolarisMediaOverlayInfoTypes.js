__d("PolarisMediaOverlayInfoTypes", ["isStringNullOrEmpty"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            BOTTOM_BANNER: 0,
            BOTTOM_BANNER_BLOKS: 3,
            GEOBLOCK: 4,
            MEDIA_COVER: 1,
            MEDIA_COVER_WITH_BOTTOM_BANNER: 2
        },
        s = {
            BANNER: 0,
            BOTTOM_BUTTON: 2,
            CENTER_BUTTON: 3,
            COMMUNITY_NOTE: 4,
            POST_REVEAL_BANNER_CTA: 1
        },
        u = {
            CANCEL: 5,
            CLEAR_MEDIA_COVER: 2,
            DELETE: 4,
            ENTER_CLIPS_VIEWER: 7,
            NO_OP: 1,
            OPEN_BLOKS_APP: 3,
            OPEN_EXTERNAL_URL: 0,
            OPEN_FACT_CHECK_SHEET: 1e3,
            SHARE_ANYWAY: 6
        },
        c = {
            GLYPH: 0
        },
        d = {
            CLOCK_DOTTED: 7,
            DOCUMENT_MAGNIFYING_GLASS: 5,
            EYE_OFF: 1,
            INFO: 0,
            KEY: 6,
            NEWS_OFF: 2,
            PRIVATE: 4,
            WARNING: 3
        },
        m = {
            MISINFORMATION: "MISINFORMATION",
            NEWSWORTHY_CONTENT_BOTTOM_BANNER: "NEWSWORTHY_CONTENT_BOTTOM_BANNER",
            SENSITIVITY: "SENSITIVITY"
        };

    function p(e) {
        var t = e.media_overlay_info,
            n = t || {},
            o = n.bloks_data,
            a = r("isStringNullOrEmpty")(o) ? null : JSON.parse(o);
        return t != null ? babelHelpers.extends({}, t, {
            bloks_data: a
        }) : null
    }
    l.MEDIA_OVERLAY_LAYOUTS = e, l.MEDIA_OVERLAY_BUTTON_TYPES = s, l.MEDIA_OVERLAY_BUTTON_ACTIONS = u, l.MEDIA_OVERLAY_ICON_TYPES = c, l.MEDIA_OVERLAY_ICON_GLYPHS = d, l.MEDIA_OVERLAY_TYPES = m, l.getMediaOverlayInfoFromGraphMediaInterface = p
}), 98)