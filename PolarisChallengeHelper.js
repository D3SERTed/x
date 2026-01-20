__d("PolarisChallengeHelper", ["PolarisConfigConstants", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = window.location.hostname;
        if (e.endsWith(".threads.com") || e.endsWith(".threads.net")) return o("PolarisUA").isDesktop() ? o("PolarisConfigConstants").barcelonaDesktopWebAppId : o("PolarisConfigConstants").barcelonaMobileWebAppId
    }
    l.maybeGetThreadsAppId = e
}), 98)