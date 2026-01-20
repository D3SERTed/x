__d("polarisGetMappedReelTypeFromReelDict", ["FBLogger", "PolarisReelTypes"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
        ads_reel: (e = o("PolarisReelTypes")).UNSUPPORTED_REEL_TYPE,
        ar_effect_preview: e.UNSUPPORTED_REEL_TYPE,
        archive_day_media_reel: e.ARCHIVE_REEL_TYPE,
        archive_day_reel: e.ARCHIVE_REEL_TYPE,
        archive_friend_reel: e.UNSUPPORTED_REEL_TYPE,
        archive_map_reel: e.UNSUPPORTED_REEL_TYPE,
        archive_shop_reel: e.UNSUPPORTED_REEL_TYPE,
        axe_reel: e.UNSUPPORTED_REEL_TYPE,
        bloks: e.UNSUPPORTED_REEL_TYPE,
        election_reel: e.UNSUPPORTED_REEL_TYPE,
        end_of_year: e.UNSUPPORTED_REEL_TYPE,
        fan_club_story: e.UNSUPPORTED_REEL_TYPE,
        group_reel: e.UNSUPPORTED_REEL_TYPE,
        highlight_reel: "GraphHighlightReel",
        highlight_rewind_reel: e.UNSUPPORTED_REEL_TYPE,
        mas_reel: e.UNSUPPORTED_REEL_TYPE,
        netego_reel: e.UNSUPPORTED_REEL_TYPE,
        nux_reel: e.UNSUPPORTED_REEL_TYPE,
        private_story: e.UNSUPPORTED_REEL_TYPE,
        prompt_sticker_reel: e.UNSUPPORTED_REEL_TYPE,
        shopping_auto_highlight_reel: e.UNSUPPORTED_REEL_TYPE,
        shopping_pdp_reel: e.UNSUPPORTED_REEL_TYPE,
        shopping_smart_reel: e.UNSUPPORTED_REEL_TYPE,
        smart_reel: e.UNSUPPORTED_REEL_TYPE,
        story_event_reel: e.UNSUPPORTED_REEL_TYPE,
        superlative_reel: e.UNSUPPORTED_REEL_TYPE,
        thread_reel: e.UNSUPPORTED_REEL_TYPE,
        user_reel: "GraphReel"
    };

    function u(e) {
        var t;
        return e.reel_type != null && s[e.reel_type] != null ? s[e.reel_type] : (r("FBLogger")("ig_web").warn("Unknown reel type: %s", (t = e.reel_type) != null ? t : "undefined"), o("PolarisReelTypes").UNSUPPORTED_REEL_TYPE)
    }
    l.default = u
}), 98)