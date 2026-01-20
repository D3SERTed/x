__d("PolarisNavigationHelpers", ["IGDSThemeConstantsHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e = o("IGDSThemeConstantsHelpers")).getNumericValue("nav-wide-screen-min"),
        u = e.getNumericValue("nav-medium-screen-min"),
        c = e.getNumericValue("nav-narrow-screen-min"),
        d = e.getNumericValue("nav-medium-screen-min"),
        m = e.getNumericValue("nav-wide-screen-min"),
        p = e.getNumericValue("nav-bottom-screen-max"),
        _ = 253,
        f = u + 175,
        g = e.getNumericValue("nav-narrow-width"),
        h = e.getNumericValue("nav-medium-width"),
        y = e.getNumericValue("nav-wide-width"),
        C = function(t) {
            return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
        },
        b = 350,
        v = 600,
        S = 200;

    function R() {
        var e, t, n = (e = (t = document.documentElement) == null ? void 0 : t.clientWidth) != null ? e : 0,
            r = o("IGDSThemeConstantsHelpers").getNumericValue("nav-wide-screen-min"),
            a = o("IGDSThemeConstantsHelpers").getNumericValue("nav-medium-screen-min"),
            i = o("IGDSThemeConstantsHelpers").getNumericValue("nav-narrow-screen-min"),
            l = 0;
        return n >= r ? l = o("IGDSThemeConstantsHelpers").getNumericValue("nav-wide-width") : n >= a && n < r ? l = o("IGDSThemeConstantsHelpers").getNumericValue("nav-medium-width") : n >= i && n < a && (l = o("IGDSThemeConstantsHelpers").getNumericValue("nav-narrow-width")), l
    }
    l.EXTRA_WIDE_NAV_MIN_WIDTH = s, l.SHOW_LABELS_MIN_WIDTH = u, l.SIDE_NAV_MIN_WIDTH = c, l.MEDIUM_NAV_MIN_WIDTH = d, l.WIDE_NAV_MIN_WIDTH = m, l.BOTTOM_STYLING_MAX_WIDTH = p, l.TOOLTIP_MAX_WIDTH = _, l.SHOW_SIDEBAR_THRESHOLD = f, l.NARROW_NAV_WIDTH = g, l.MEDIUM_NAV_WIDTH = h, l.WIDE_NAV_WIDTH = y, l.easeInOutFn = C, l.SLIDE_ANIMATION_DURATION = b, l.FADE_ANIMATION_DURATION = v, l.NAV_LABEL_FADE_DURATION = S, l.getNavBarDesktopWidth = R
}), 98)