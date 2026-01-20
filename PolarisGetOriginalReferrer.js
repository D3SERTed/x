__d("PolarisGetOriginalReferrer", ["PolarisWebStorage", "URI", "getErrorSafe", "isStringNullOrEmpty", "polarisReferrerFormatter"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = "original_referrer";

    function u() {
        var t = new(e || (e = r("URI")))(document.referrer);
        if (t.getPath().indexOf("/embed/") >= 0) {
            var n = t.getQueryData(),
                o = n.rd,
                a = n.rp || "";
            if (o) return "" + o + a
        }
        return null
    }

    function c(e, t) {
        return e.indexOf(t, e.length - t.length) !== -1
    }

    function d() {
        var e = r("PolarisWebStorage").getSessionStorage();
        if (!e) return null;
        var t, n;
        try {
            n = e.getItem(s);
            var a = o("polarisReferrerFormatter").getReferrerDomain(document.referrer),
                i = c(a, ".instagram.com");
            i ? t = u() || document.referrer : t = document.referrer
        } catch (e) {
            var l = r("getErrorSafe")(e);
            t = "error_" + l.message
        }
        var d = o("polarisReferrerFormatter").getReferrerDomain(t),
            m = r("isStringNullOrEmpty")(d) || c(d, ".instagram.com") || n === t;
        return m && n != null ? n : (t != null && t !== n && r("PolarisWebStorage").setItemGuarded(e, s, t), t)
    }

    function m(e) {
        return new RegExp(/^.*meta.com|facebook|instagram|whatsapp|threads|l.messenger.com|www.messenger.com|fblite|iglite|ig_lite|ig_iab|igweb|instagramweb|www.oculus.com|l.workplace.com|www.workplace.com|fb.workplace.com.*$/).test(e.toLowerCase())
    }
    l.getOriginalReferrer = d, l.isFoAReferrer = m
}), 98)