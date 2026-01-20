__d("PolarisLoggerUtils", ["PolarisExternalShareSession", "PolarisGetOriginalReferrer", "polarisReferrerFormatter"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return parseFloat((e / 1e3).toFixed(2))
    }

    function s(e) {
        var t = window.location.protocol + "//" + window.location.host;
        return e && e.indexOf(t) === 0 ? e.substr(t.length) : e
    }

    function u(e) {
        var t;
        return s((t = o("polarisReferrerFormatter").sanitizeReferrer(e)) != null ? t : "")
    }

    function c(e) {
        if (e == null || e === "") return null;
        var t = u(e);
        return t !== "" ? t : null
    }

    function d(e, t) {
        return e + "_" + t
    }

    function m(e, t) {
        var n = e,
            r = o("PolarisGetOriginalReferrer").getOriginalReferrer(),
            a = t != null && new RegExp(/(\?|&|;)igsh(id)?=([^&;]+)/).test(t.toLowerCase());
        return (a || o("PolarisExternalShareSession").isExternalShareSession()) && (a && o("PolarisExternalShareSession").setCurrentSessionAsExternalShare(), n != null && o("PolarisGetOriginalReferrer").isFoAReferrer(n) && (n = null), r != null && o("PolarisGetOriginalReferrer").isFoAReferrer(r) && (r = null)), {
            original_referrer: c(r),
            original_referrer_domain: o("polarisReferrerFormatter").getReferrerDomain(r),
            referrer: c(n),
            referrer_domain: o("polarisReferrerFormatter").getReferrerDomain(n),
            referrer_url: n,
            url: c(t)
        }
    }

    function p(e) {
        var t = babelHelpers.extends({}, e);
        return delete t.thread_id, delete t.threadId, delete t.directThreadId, t
    }
    l.msToLogSeconds = e, l.trimUrl = s, l.trimAndSanitizeUrl = u, l.getSanitizedUrlOrNull = c, l.getFormattedMediaID = d, l.getReferrerLoggingData = m, l.stripExtraData = p
}), 98)