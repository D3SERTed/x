__d("PolarisAppStoreLauncher.react", ["InstagramODS", "PolarisUA", "URI", "polarisGetInstallAppHref", "react", "react-compiler-runtime", "usePolarisDynamicIpadUpsell"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (s || (s = o("react"))).useEffect,
        c = "launch_app_store",
        d = "instagram_carbon",
        m = "utm_campaign",
        p = "utm_medium";

    function _(e) {
        var t = o("PolarisUA").isMobile() || e,
            n = new URLSearchParams(location.search);
        if (!t || !n.get(c)) return null;
        var a = new URL(location.href),
            i = n.get(d) === "true";
        if (a.searchParams.delete(c), a.searchParams.delete(d), history.replaceState({}, document.title, a.toString()), i) {
            r("InstagramODS").incr("web.logging.preload_ods.iglite_open_app_store"), r("InstagramODS").incr("web.logging.preload_ods.polaris_iglite_open_app_store");
            var l = n.get(m),
                s = n.get(p);
            return o("polarisGetInstallAppHref").getInstallIGLiteCarbonAppHref(l != null && l !== "" ? l : "instagramlitecarbon", s != null ? s : "")
        }
        return o("polarisGetInstallAppHref").getInstallAppHref()
    }

    function f() {
        var t = o("react-compiler-runtime").c(3),
            n = o("usePolarisDynamicIpadUpsell").usePolarNewIpadUpsellExperience(),
            a, i;
        return t[0] !== n ? (a = function() {
            var t = _(n);
            t != null && (e || (e = r("URI"))).goURIOnWindow(t)
        }, i = [n], t[0] = n, t[1] = a, t[2] = i) : (a = t[1], i = t[2]), u(a, i), null
    }
    l.default = f
}), 98)