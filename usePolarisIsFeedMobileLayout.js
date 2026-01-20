__d("usePolarisIsFeedMobileLayout", ["IGDSThemeConstantsHelpers", "PolarisFeedPageConstants", "PolarisUA", "useMatchViewport"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = o("IGDSThemeConstantsHelpers").getNumericValue("revamp-feed-card-dense-padding");

    function s() {
        var t = r("useMatchViewport")("max", "width", o("PolarisFeedPageConstants").FAMILIAR_FEED_WIDTH + e);
        return o("PolarisUA").isMobile() ? !0 : t
    }
    l.SMALL_SCREEN_CARD_PADDING = e, l.usePolarisIsFeedMobileLayout = s
}), 98)