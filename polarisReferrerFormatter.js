__d("polarisReferrerFormatter", ["URIRFC3986", "isStringNullOrEmpty"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = /https?:\/\/(.*?)(\/.*)?$/,
        u = "--sanitized--";

    function c(e) {
        var t = r("isStringNullOrEmpty")(e) ? null : s.exec(e);
        return t && t.length > 0 ? t[1] : ""
    }

    function d(t) {
        if (t == null) return t;
        var n = (e || (e = o("URIRFC3986"))).parse(t);
        if (n == null || n.query == null && n.fragment == null) return t;
        var r = [
                [/(password=)(?:.*?)(?=#|&|%23|%26|$)/g, "$1" + u],
                [/(access_?token=)(?:.*?)(?=#|&|%23|%26|$)/g, "$1" + u]
            ],
            a = t;
        return r.forEach(function(e) {
            var t = e[0],
                n = e[1];
            return a = a.replace(t, n)
        }), a
    }

    function m(e) {
        if (e == null) return e;
        var t = e;
        return t.replace(/(\/direct\/t\/)\d+/g, "$1" + u)
    }

    function p(e) {
        if (e == null) return e;
        var t = e;
        return t.includes("direct_v2") ? t.replace(/\/\d+/g, "/" + u) : t
    }

    function _(e) {
        return p(m(d(e)))
    }

    function f(e) {
        return p(m(e))
    }
    l.getReferrerDomain = c, l.sanitizeReferrer = _, l.sanitizeErrorStack = f
}), 98)