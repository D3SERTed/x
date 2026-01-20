__d("polarisAdMediaItemSchema", ["getPolarisPostIdFromNativeId", "normalizr", "polarisNormalizeMediaDicts"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "#0095f6",
        s = new(o("normalizr")).schema.Entity("adMediaItems", {
            normalizedMediaItem: o("polarisNormalizeMediaDicts").mediaDictSchema
        }, {
            idAttribute: function(t) {
                return t.media_id || ""
            },
            processStrategy: function(t) {
                return babelHelpers.extends({}, t, {
                    normalizedMediaItem: u(t)
                })
            }
        });

    function u(e) {
        var t = e.items.length > 1;
        if (!t && e.items[0] != null) return e.items[0];
        var n = (e.media_id || "") + "_ad_carousel";
        return babelHelpers.extends({}, e.items[0], {
            carousel_media: e.items,
            carousel_media_count: e.items.length,
            pk: n
        })
    }

    function c(e) {
        var t = null,
            n = e.story_cta;
        if (n != null && n[0] != null) {
            var r = n[0].links;
            r != null && r[0] != null && (t = r[0].webUri), (t == null || t === "") && e.link != null && (t = e.link)
        } else e.link != null && (t = e.link);
        return t
    }

    function d(t) {
        var n = new Map,
            o = new Map;
        for (var a of t.items) {
            var i = c(a),
                l = a.id,
                s = a.link_text,
                u = a.reel_media_background;
            if (l != null && s != null) {
                var d = r("getPolarisPostIdFromNativeId")(l);
                if (i != null) {
                    var m;
                    n.set(d, {
                        ctaDominantColor: (m = a.dominant_color) != null ? m : e,
                        ctaLinkText: s,
                        ctaLinkUrl: i
                    })
                }
            }
            if (l != null && u != null) {
                var p = r("getPolarisPostIdFromNativeId")(l);
                o.set(p, u)
            }
        }
        return {
            ad_id: t.ad_id,
            ad_title: t.ad_title,
            ctaItems: n,
            display_fb_page_name: t.display_fb_page_name,
            ig_transparency_and_control_disclaimer_data: t.ig_transparency_and_control_disclaimer_data,
            interactionTimestamp: t.interaction_timestamp,
            isLuxuryVerticalAd: t.is_luxury_vertical_ad,
            isSensitiveVerticalAd: t.is_sensitive_vertical_ad,
            label: t.label,
            reelMediaBackgrounds: o,
            tracking_token: t.tracking_token,
            view_state_item_type: t.view_state_item_type
        }
    }
    l.adMediaItemSchema = s, l.getMediaDictFromAdMediaItem = u, l.getCtaLinkUrl = c, l.transformAdMediaItem = d
}), 98)