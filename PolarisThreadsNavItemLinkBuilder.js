__d("PolarisThreadsNavItemLinkBuilder", ["BarcelonaCrossMetaCampaignTokens", "BarcelonaLinkBuilder", "PolarisUA", "THXBarcelonaFeedControllerRouteBuilder"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("PolarisUA").isMobile() ? r("BarcelonaCrossMetaCampaignTokens").ig_mobile_nav : r("BarcelonaCrossMetaCampaignTokens").ig_desktop_nav;
        return o("BarcelonaLinkBuilder").getAbsoluteBarcelonaURL(r("THXBarcelonaFeedControllerRouteBuilder").buildUri({
            xmt: e != null ? e : void 0
        }).toString()).toString()
    }
    l.buildThreadsFeedURL = e
}), 98)