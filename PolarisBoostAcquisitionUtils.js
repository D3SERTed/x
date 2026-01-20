__d("PolarisBoostAcquisitionUtils", ["PolarisBoostGatingUtils", "PolarisBoostUtils", "PolarisUA", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        o("PolarisBoostUtils").handleAdToolsButtonClickWithLogging(r("uuidv4")(), e)
    }

    function s(e, t) {
        return e ? !0 : t != null && o("PolarisBoostGatingUtils").isEligibleForPartnershipAdsBoostExperiment()
    }

    function u(e, t, n) {
        return o("PolarisUA").isDesktop() && e && s(t, n)
    }

    function c(e, t, n) {
        return o("PolarisUA").isDesktop() && e && o("PolarisBoostGatingUtils").isEligibleFor2025H1BoostWebBundleOrIsInPretestUniverse(null, "profile_self_view", "ig_aem_boost_button_overlay_over_reels_grid") && s(t, n)
    }
    l.navigateToProfessionalDashboard = e, l.isEligibleForBoostButtonOverlay = u, l.isEligibleForBoostButtonOverlayOnReelsGrid = c
}), 98)