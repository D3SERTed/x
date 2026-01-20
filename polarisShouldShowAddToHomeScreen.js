__d("polarisShouldShowAddToHomeScreen", ["PolarisConfig", "PolarisCookies", "PolarisDismissEntry", "PolarisUA", "polarisInitServiceWorker"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return o("PolarisUA").isMobile() && o("polarisInitServiceWorker").getSupportedFeatures().serviceWorker && !o("PolarisDismissEntry").isDismissed(o("PolarisDismissEntry").ADD_TO_HOMESCREEN_TYPE) && !o("PolarisConfig").isProgressiveWebApp() && !o("PolarisCookies").needsToConfirmCookies() && !o("PolarisConfig").shouldUsePrivacyFlowTrigger()
    }
    l.default = e
}), 98)