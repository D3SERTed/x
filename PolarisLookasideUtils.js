__d("PolarisLookasideUtils", ["InstagramSEOCrawlBot", "XCrawlerIGProfilePictureControllerRouteBuilder", "XCrawlerIGShortcodePictureControllerRouteBuilder", "XCrawlerIGShortcodeVideoControllerRouteBuilder"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "lookaside.fbsbx.com",
        s = "lookaside.instagram.com";

    function u(t) {
        var n, r;
        return (n = (r = t.setDomain(e)) == null || (r = r.setProtocol("https")) == null ? void 0 : r.toString()) != null ? n : ""
    }

    function c(e) {
        return u(r("XCrawlerIGProfilePictureControllerRouteBuilder").buildUri({
            username: e
        }))
    }

    function d(e, t) {
        return t === void 0 && (t = 0), u(r("XCrawlerIGShortcodePictureControllerRouteBuilder").buildUri({
            position: t,
            shortcode: e
        }))
    }

    function m(e, t) {
        return t === void 0 && (t = 0), u(r("XCrawlerIGShortcodeVideoControllerRouteBuilder").buildUri({
            position: t,
            shortcode: e
        }))
    }

    function p(e, t, n) {
        n === void 0 && (n = 0);
        var o = r("InstagramSEOCrawlBot").use_lookaside_for_post_media && r("InstagramSEOCrawlBot").should_use_lookaside_url_for_reels_html;
        return o ? r("InstagramSEOCrawlBot").use_lookaside_www_for_post_media && e != null ? m(e, n) : t != null && t.includes(s) && t != null ? t + "&get_thumbnail=0" : null : null
    }

    function _(e, t, n) {
        n === void 0 && (n = 0);
        var o = r("InstagramSEOCrawlBot").use_lookaside_for_post_media;
        return o ? r("InstagramSEOCrawlBot").use_lookaside_www_for_post_media && e != null ? d(e, n) : t != null && t.includes(s) && t != null ? t : null : null
    }

    function f(t) {
        return t != null && (t.includes(e) || t.includes(s))
    }

    function g(e) {
        return "https://" + s + "/seo/google_widget/crawler/?media_id=" + e
    }
    l.getProfilePictureURL = c, l.getPictureURL = d, l.getVideoURL = m, l.getLookasideSrcForVideo = p, l.getLookasideSrcForPicture = _, l.isLookasideURL = f, l.getLookasideMediaURL = g
}), 98)