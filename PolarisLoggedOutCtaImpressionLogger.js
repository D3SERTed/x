__d("PolarisLoggedOutCtaImpressionLogger", ["FBLogger", "InstagramSEOCrawlBot", "PolarisIgLiteCarbonUpsellsUtils", "PolarisLogger", "cr:8817", "getInstalledRelatedApps"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, a, i) {
        a === void 0 && (a = {}), r("getInstalledRelatedApps")().then(function(l) {
            if (n("cr:8817") && !r("InstagramSEOCrawlBot").is_allowlisted_crawl_bot) {
                var s = o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible() ? "instagram_lite" : "instagram";
                n("cr:8817").log(function() {
                    var n, r;
                    return babelHelpers.extends({}, o("PolarisLogger").getAnonymousExtra({
                        cta_trigger: i,
                        cta_type: e,
                        is_dismissible: (n = a.isDismissible) != null ? n : !1,
                        module: t,
                        target_app: (r = a.target_app) != null ? r : s
                    }), l)
                })
            }
        }).catch(function(e) {
            r("FBLogger")("ig_web").catching(e)
        })
    }
    l.logLoggedOutCtaImpressionEvent = e
}), 98)