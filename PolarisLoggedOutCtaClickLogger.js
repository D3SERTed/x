__d("PolarisLoggedOutCtaClickLogger", ["FBLogger", "PolarisIgLiteCarbonUpsellsUtils", "PolarisLogger", "cr:8736", "getInstalledRelatedApps", "polarisStarterPackClickCheck"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, a, i, l) {
        i === void 0 && (i = {}), n("cr:8736") && r("getInstalledRelatedApps")().then(function(s) {
            var u, c, d = e === "app_open" && o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible() ? "instagram_lite" : "instagram",
                m = babelHelpers.extends({}, s, o("PolarisLogger").getAnonymousExtra({
                    cta_action: e,
                    cta_trigger: l,
                    cta_type: t,
                    is_dismissible: (u = i.isDismissible) != null ? u : !1,
                    module: a,
                    target_app: (c = i.target_app) != null ? c : d
                }));
            if (e === "app_open" || l === "external_share_landing") {
                n("cr:8736").logCritical(function() {
                    return m
                });
                return
            }
            if (r("polarisStarterPackClickCheck")(e, l, t)) {
                n("cr:8736").logImmediately(function() {
                    return m
                });
                return
            }
            n("cr:8736").log(function() {
                return m
            })
        }).catch(function(e) {
            r("FBLogger")("ig_web").catching(e)
        })
    }
    l.logLoggedOutCtaClickEvent = e
}), 98)