__d("usePolarisResetLocale", ["CometRouteURL", "InstagramODS", "PolarisCookies", "PolarisLocales", "PolarisNavigationUtils", "URI", "polarisInitServiceWorker", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 3456e7;

    function u(t) {
        var n = o("react-compiler-runtime").c(3),
            a = o("CometRouteURL").useRouteURL(),
            i;
        return n[0] !== a || n[1] !== t ? (i = function(i) {
            var n;
            o("polarisInitServiceWorker").unregister();
            var l = new(e || (e = r("URI")))(a),
                u = l.getQueryData(),
                d = Object.fromEntries(Object.entries(u).map(c)),
                m = new URLSearchParams(d),
                p = i;
            r("InstagramODS").incr_CAREFUL_WHEN_USE_DYNAMIC_KEY("web.reset_locale." + p), p === "pt" ? p = "pt-pt" : p === "es" && (p = "es-es"), m.delete("hl"), m.delete("locale"), o("PolarisCookies").setCookie(o("PolarisCookies").PolarisKnownCookies.LANGUAGE_CODE, null);
            var _ = ((n = r("PolarisLocales").supported_locales[p]) == null ? void 0 : n.is_test) === !0;
            _ ? m.append("locale", p) : t === !0 ? m.append("hl", p) : (o("PolarisCookies").setCookie(o("PolarisCookies").PolarisKnownCookies.LANGUAGE_CODE, p, {
                maxage: s
            }), (p === "pt-pt" || p === "es-es") && m.append("hl", p)), l.setQueryString(m.toString()), o("PolarisNavigationUtils").openURLWithFullPageReload(l.toString(), {
                replace: !0
            })
        }, n[0] = a, n[1] = t, n[2] = i) : i = n[2], i
    }

    function c(e) {
        var t = e[0],
            n = e[1];
        return [t, n === null ? "" : n]
    }
    l.default = u
}), 98)