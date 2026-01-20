__d("PolarisLinkshimURI", ["PolarisInstapi", "URI", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = ["l.facebook.com", "l.instagram.com"],
        u = ["help.instagram.com", "www.facebook.com", "business.facebook.com"];

    function c(t) {
        var n;
        try {
            n = new(e || (e = r("URI")))(t)
        } catch (e) {
            return !1
        }
        var o = n.getDomain(),
            a = n.getProtocol().toLowerCase();
        return a != null && !a.startsWith("http") ? !0 : s.includes(o) && !!n.getQueryData().u || u.includes(o)
    }

    function d(e, t, n) {
        n === void 0 && (n = ""), c(e) && t(e), r("promiseDone")(o("PolarisInstapi").apiPost("/api/v1/web/linkshim/link/", {
            body: {
                cs: n,
                u: e
            }
        }).then(function(e) {
            t(e.data.uri)
        }))
    }
    l.shouldSkipLinkShim = c, l.asyncGet = d
}), 98)