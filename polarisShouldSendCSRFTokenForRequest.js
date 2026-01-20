__d("polarisShouldSendCSRFTokenForRequest", ["isIGAPIUrl"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = /^(HEAD|OPTIONS|TRACE)$/;
        return !t.test(e)
    }

    function s(e) {
        var t = /^(\/\/|http:|https:).*/;
        if (!t.test(e)) return !0;
        if (!document || !document.location || !document.location.host || !document.location.protocol) return !1;
        var n = window.location.host,
            r = window.location.protocol,
            o = "//" + n,
            a = r + o;
        return e === a || e.slice(0, a.length + 1) === a + "/" || e === o || e.slice(0, o.length + 1) === o + "/"
    }

    function u(t, n, o) {
        return o === void 0 && (o = !1), (o || e(t)) && (s(n) || r("isIGAPIUrl")(n))
    }
    l.default = u
}), 98)