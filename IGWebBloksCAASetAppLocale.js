__d("IGWebBloksCAASetAppLocale", ["PolarisCookies"], (function(t, n, r, o, a, i, l) {
    var e = 3456e7;

    function s(t, n) {
        o("PolarisCookies").setCookie(o("PolarisCookies").PolarisKnownCookies.LANGUAGE_CODE, n, {
            maxage: e
        }), window.location.reload()
    }
    l.default = s
}), 98)