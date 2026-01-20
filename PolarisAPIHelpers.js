__d("PolarisAPIHelpers", ["filterObject", "polarisConfigureUrlForIgsrvAPI", "qs"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return Object.keys(t).reduce(function(e, n) {
            return e.replace("{" + n + "}", encodeURIComponent(String(t[n])))
        }, e)
    }

    function s(e, t) {
        var n = r("filterObject")(t, function(e) {
            return e != null
        });
        return e + o("qs").stringify(n, {
            addQueryPrefix: !0,
            arrayFormat: "repeat"
        })
    }

    function u(t, n, o) {
        return r("polarisConfigureUrlForIgsrvAPI")(s(e(t, n != null ? n : {}), o != null ? o : {}))
    }

    function c(e) {
        return r("filterObject")(e, function(e) {
            return e != null
        })
    }
    l.setPathParameters = e, l.appendQueryParameters = s, l.buildAPIUrl = u, l.buildAPIBody = c
}), 98)