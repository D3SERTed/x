__d("validateSharedWorkerReference", ["ConstUriUtils", "isRelativeURL", "isSameOrigin", "memoize"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("memoize")(function() {
        return o("ConstUriUtils").getUri(window.location.href)
    });

    function s(t) {
        var n = e(),
            a = o("ConstUriUtils").getUri(t),
            i = n != null && a != null ? r("isSameOrigin")(a, n) : !1;
        return i || r("isRelativeURL")(t)
    }

    function u(e) {
        if (e == null || typeof e != "object") return null;
        var t = e.rev,
            n = e.spin_time,
            r = e.url,
            o = e.version,
            a = e.rsrcBundleUrl,
            i = e.sandboxOnlyChecksum;
        return typeof t != "number" || typeof n != "number" || o != null && o !== 1 && o !== 2 || !Number.isInteger(t) || !Number.isInteger(n) || typeof r != "string" || !s(r) || a != null && typeof a != "string" || i != null && typeof i != "string" ? null : {
            rev: t,
            spin_time: n,
            url: r,
            version: o != null ? o : 1,
            rsrcBundleUrl: a,
            sandboxOnlyChecksum: i
        }
    }
    l.default = u
}), 98)