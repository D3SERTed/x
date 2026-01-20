__d("jquery-param-0.1.2", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {},
        l = {
            exports: e
        },
        s;

    function u() {
        (function(e) {
            var t = function(e) {
                var t = function(e, t, n) {
                        n = typeof n == "function" ? n() : n === null || n === void 0 ? "" : n, e[e.length] = encodeURIComponent(t) + "=" + encodeURIComponent(n)
                    },
                    n = function(e, r, o) {
                        var a, i, l;
                        if (Object.prototype.toString.call(r) === "[object Array]")
                            for (a = 0, i = r.length; a < i; a++) n(e + "[" + (typeof r[a] == "object" ? a : "") + "]", r[a], o);
                        else if (r && r.toString() === "[object Object]")
                            for (l in r) r.hasOwnProperty(l) && n(e ? e + "[" + l + "]" : l, r[l], o, t);
                        else if (e) t(o, e, r);
                        else
                            for (l in r) t(o, l, r[l]);
                        return o
                    };
                return n("", e, []).join("&").replace(/%20/g, "+")
            };
            typeof l == "object" && typeof l.exports == "object" ? l.exports = t : typeof s == "function" && s.amd ? s([], function() {
                return t
            }) : e.param = t
        })(this)
    }
    var c = !1;

    function d() {
        return c || (c = !0, u()), l.exports
    }

    function m(e) {
        switch (e) {
            case void 0:
                return d()
        }
    }
    a.exports = m
}), null)