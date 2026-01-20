__d("PolarisSizing", ["IGDSThemeConfig", "IGDSThemeConstantsHelpers", "PolarisDesktopStoriesGalleryConstants", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
            footer: (e = o("IGDSThemeConstantsHelpers")).getNumericValue("footer-width-wide"),
            narrow: e.getNumericValue("site-width-narrow"),
            wide: e.getNumericValue("site-width-wide")
        },
        u = 614,
        c = 470,
        d = e.getNumericValue("small-screen-min"),
        m = e.getNumericValue("small-screen-max"),
        p = e.getNumericValue("medium-screen-min"),
        _ = p;

    function f(e) {
        return e.height / e.width * 100
    }

    function g(e) {
        var t = parseInt(r("IGDSThemeConfig").light.photo, 10);
        return e.height > e.width && (t = Math.ceil(e.width * parseInt(r("IGDSThemeConfig").light.photo, 10) / e.height)), t + o("IGDSThemeConstantsHelpers").getNumericValue("media-info")
    }

    function h(e) {
        return !!(e && e.height && e.width && e.height > e.width)
    }

    function y(e) {
        return o("PolarisUA").isMobile() ? e > _ : e > d
    }

    function C(e) {
        var t = e * o("PolarisDesktopStoriesGalleryConstants").STORY_VIEWER_LARGE_HEIGHT_PCT,
            n = o("PolarisDesktopStoriesGalleryConstants").STORY_VIEWER_ASPECT_RATIO_W_H * t;
        return {
            height: t,
            width: n
        }
    }
    var b = 125;
    l.SITE_WIDTHS = s, l.FEED_WIDTH_WIDE = u, l.FEED_WIDTH_WIDE_DENSE = c, l.SMALL_SCREEN_CUTOFF = d, l.SMALL_SCREEN_MAX = m, l.LANDSCAPE_SMALL_SCREEN_CUTOFF = p, l.MEDIUM_SCREEN_MIN = _, l.getHeightPercent = f, l.getPageWidthForPostDimensions = g, l.needsCustomMaxPageWidth = h, l.shouldSpawnModals = y, l.getViewerDimensionsFromHeightV2 = C, l.CAPPED_HEIGHT_PERCENT = b
}), 98)