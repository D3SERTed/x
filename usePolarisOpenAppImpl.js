__d("usePolarisOpenAppImpl", ["PolarisIgLiteCarbonUpsellsUtils", "PolarisOpenInApp", "react", "react-compiler-runtime", "useCurrentRoute", "usePolarisGetDeepLink"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(3),
            t = r("usePolarisGetDeepLink")(),
            n = r("useCurrentRoute")(),
            a;
        return e[0] !== t || e[1] !== (n == null ? void 0 : n.url) ? (a = function(r, a, i) {
            var e, l, s = t(a != null ? a : n != null && (e = n.url) != null && e.includes("igsh=") || n != null && (l = n.url) != null && l.includes("igshid=") ? n == null ? void 0 : n.url : null),
                u = s.android,
                c = s.ios,
                d = s.originalPath,
                m = o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible();
            o("PolarisOpenInApp").openInApp(babelHelpers.extends({
                androidAppLink: u,
                iOSAppLink: c,
                isInstagramLiteCarbon: m,
                originalPath: d,
                skipOpenAppDeeplinkAttempt: i
            }, r))
        }, e[0] = t, e[1] = n == null ? void 0 : n.url, e[2] = a) : a = e[2], n == null || n.url, a
    }
    l.default = u
}), 98)