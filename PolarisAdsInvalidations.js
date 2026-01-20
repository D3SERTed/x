__d("PolarisAdsInvalidations", ["$InternalEnum", "PolarisAdsInvalidationsLogger", "PolarisAdsUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = .79,
        s = 1.93,
        u = .5725,
        c = n("$InternalEnum")({
            DUPLICATE_AD_RECEIVED: "duplicate_ad_received",
            INSTAGRAM_MEDIA_WAS_HIDDEN: "INSTAGRAM_MEDIA_WAS_HIDDEN",
            MISSING_RENDERING_COLOR: "missing_rendering_color",
            INVALID_MEDIA_ASPECT_RATIO: "invalid_media_aspect_ratio",
            MEDIA_CONTAINS_INVALID_DATA: "IG_FAILED_LOADING_AD_MEDIA",
            INVALID_INJECTED_STORY_ADS_API: "INVALID_INJECTED_STORY_ADS_API",
            HIGHEST_POSITION_VIOLATION: "highest_position_violation",
            MIN_GAP_NOT_MEET: "min_gap_not_meet",
            BRAND_SAFETY_DID_NOT_MEET: "brand_safety_did_not_meet"
        }),
        d = n("$InternalEnum")({
            DUPLICATE_AD_IN_POOL: "duplicate_ad_in_pool",
            DUPLICATE_AD_SEEN: "duplicate_ad_seen",
            DUPLICATE_AD_SEEN_RELAY: "duplicate_ad_seen_relay",
            DUPLICATE_AD_INSERTED: "duplicate_ad_inserted",
            DUPLICATE_AD_IN_TRAY: "duplicate_ad_in_tray",
            AD_IN_HIDDEN_ADS_LIST: "ad_in_hidden_ads_list",
            MISSING_RENDERING_COLOR: "missing_rendering_color",
            INVALID_MEDIA_ASPECT_RATIO: "invalid_media_aspect_ratio",
            INVALID_MEDIA_TEXT_SIZE: "invalid_media_text_size",
            EMPTY_MEDIADICT_INJECTED_STORY_ADS_API: "empty_mediadict_injected_story_ads_api",
            HIGHEST_POSITION_VIOLATION: "highest_position_violation",
            MIN_GAP_NOT_MEET: "min_gap_not_meet",
            BRAND_SAFETY_DID_NOT_MEET: "BRAND_SAFETY_DID_NOT_MEET"
        }),
        m = new Map([
            [d.DUPLICATE_AD_IN_POOL, c.DUPLICATE_AD_RECEIVED],
            [d.DUPLICATE_AD_INSERTED, c.DUPLICATE_AD_RECEIVED],
            [d.DUPLICATE_AD_SEEN, c.DUPLICATE_AD_RECEIVED],
            [d.DUPLICATE_AD_IN_TRAY, c.DUPLICATE_AD_RECEIVED],
            [d.AD_IN_HIDDEN_ADS_LIST, c.INSTAGRAM_MEDIA_WAS_HIDDEN],
            [d.MISSING_RENDERING_COLOR, c.MISSING_RENDERING_COLOR],
            [d.INVALID_MEDIA_ASPECT_RATIO, c.INVALID_MEDIA_ASPECT_RATIO],
            [d.INVALID_MEDIA_TEXT_SIZE, c.MEDIA_CONTAINS_INVALID_DATA],
            [d.EMPTY_MEDIADICT_INJECTED_STORY_ADS_API, c.INVALID_INJECTED_STORY_ADS_API],
            [d.HIGHEST_POSITION_VIOLATION, c.HIGHEST_POSITION_VIOLATION],
            [d.MIN_GAP_NOT_MEET, c.MIN_GAP_NOT_MEET],
            [d.BRAND_SAFETY_DID_NOT_MEET, c.BRAND_SAFETY_DID_NOT_MEET]
        ]);

    function p(e, t, n, r, a, i) {
        return e.has(n) ? (o("PolarisAdsInvalidationsLogger").logStoryAdInvalidation(d.AD_IN_HIDDEN_ADS_LIST, n, r, a, i), !1) : t.has(n) ? (o("PolarisAdsInvalidationsLogger").logStoryAdInvalidation(d.DUPLICATE_AD_IN_POOL, n, r, a, i), !1) : !0
    }

    function _(e, t, n, r, a, i) {
        return e.has(n) ? (o("PolarisAdsInvalidationsLogger").logStoryAdInvalidation(d.DUPLICATE_AD_INSERTED, n, r, a, i), !1) : t.has(n) ? (o("PolarisAdsInvalidationsLogger").logStoryAdInvalidation(d.DUPLICATE_AD_SEEN, n, r, a, i), !1) : !0
    }

    function f(e, t, n, r, a, i, l) {
        return t.has(e) ? (o("PolarisAdsInvalidationsLogger").logStoryAdInvalidation(d.DUPLICATE_AD_INSERTED, e, a, i, l), !1) : n.has(e) ? (o("PolarisAdsInvalidationsLogger").logStoryAdInvalidation(d.DUPLICATE_AD_SEEN, e, a, i, l), !1) : r.has(e) ? (o("PolarisAdsInvalidationsLogger").logStoryAdInvalidation(d.DUPLICATE_AD_IN_TRAY, e, a, i, l), !1) : !0
    }

    function g(e, t, n, r, a) {
        var i = o("PolarisAdsUtils").getAspectRatio(e.originalWidth, e.originalHeight);
        if (i != null && i > u) {
            if (!h(e)) return o("PolarisAdsInvalidationsLogger").logStoryAdInvalidation(d.MISSING_RENDERING_COLOR, t, n, r, a), !1;
            if (!y(e)) return o("PolarisAdsInvalidationsLogger").logStoryAdInvalidation(d.INVALID_MEDIA_ASPECT_RATIO, t, n, r, a), !1;
            if (!C(e)) return o("PolarisAdsInvalidationsLogger").logStoryAdInvalidation(d.INVALID_MEDIA_TEXT_SIZE, t, n, r, a), !1
        }
        return !0
    }

    function h(e) {
        var t, n;
        return o("PolarisAdsUtils").hasReelMediaBackground((t = e.reelMediaBackground) == null ? void 0 : t.bottomBackgroundColor, (n = e.reelMediaBackground) == null ? void 0 : n.topBackgroundColor) && (e.storyAdHeadline == null || o("PolarisAdsUtils").hasBackgroundAndTextColors(e.storyAdHeadline.backgroundColor, e.storyAdHeadline.textColor)) && (e.caption == null || o("PolarisAdsUtils").hasBackgroundAndTextColors(e.caption.backgroundColor, e.caption.textColor))
    }

    function y(t) {
        var n = t.originalHeight,
            r = t.originalWidth,
            a = o("PolarisAdsUtils").getAspectRatio(r, n);
        return !(a == null || a < e || a > s)
    }

    function C(e) {
        return !(e.caption != null && e.caption.textSize == null || e.storyAdHeadline != null && e.storyAdHeadline.textSize == null)
    }
    l.AdInvalidationSubReasons = d, l.adInvalidationsMap = m, l.processInvalidationsOnAdLoad = p, l.processInjectedAndSeenInvalidationsOnAdLoad = _, l.processInvalidationsOnAdInsertion = f, l.processAdditionalInvalidationsOnAdLoad = g
}), 98)