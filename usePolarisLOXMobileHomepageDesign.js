__d("usePolarisLOXMobileHomepageDesign", ["react-compiler-runtime", "usePolarisRouteConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("react-compiler-runtime").c(4),
            t = r("usePolarisRouteConfig")(),
            n = t.homepageDesignVariant,
            a = n === "mweb_branding",
            i = n !== void 0 && n !== "default",
            l = n === "mweb_starter_pack",
            s;
        return e[0] !== a || e[1] !== i || e[2] !== l ? (s = {
            isBrandingDesign: a,
            isLOXMobileHomepageDesign: i,
            isStarterPackDesign: l
        }, e[0] = a, e[1] = i, e[2] = l, e[3] = s) : s = e[3], s
    }
    l.default = e
}), 98)