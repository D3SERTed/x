__d("merge-2.1.1", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {},
        l = {
            exports: e
        };

    function s() {
        Object.defineProperty(e, "__esModule", {
            value: !0
        }), e.isPlainObject = e.clone = e.recursive = e.merge = e.main = void 0, l.exports = e = t, e.default = t;

        function t() {
            for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
            return n.apply(void 0, e)
        }
        e.main = t, t.clone = o, t.isPlainObject = a, t.recursive = r;

        function n() {
            for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
            return s(e[0] === !0, !1, e)
        }
        e.merge = n;

        function r() {
            for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
            return s(e[0] === !0, !0, e)
        }
        e.recursive = r;

        function o(e) {
            if (Array.isArray(e)) {
                for (var t = [], n = 0; n < e.length; ++n) t.push(o(e[n]));
                return t
            } else if (a(e)) {
                var t = {};
                for (var n in e) t[n] = o(e[n]);
                return t
            } else return e
        }
        e.clone = o;

        function a(e) {
            return e && typeof e == "object" && !Array.isArray(e)
        }
        e.isPlainObject = a;

        function i(e, t) {
            if (!a(e)) return t;
            for (var n in t) n === "__proto__" || n === "constructor" || n === "prototype" || (e[n] = a(e[n]) && a(t[n]) ? i(e[n], t[n]) : t[n]);
            return e
        }

        function s(e, t, n) {
            var r;
            (e || !a(r = n.shift())) && (r = {});
            for (var l = 0; l < n.length; ++l) {
                var s = n[l];
                if (a(s)) {
                    for (var u in s)
                        if (!(u === "__proto__" || u === "constructor" || u === "prototype")) {
                            var c = e ? o(s[u]) : s[u];
                            r[u] = t ? i(r[u], c) : c
                        }
                }
            }
            return r
        }
    }
    var u = !1;

    function c() {
        return u || (u = !0, s()), l.exports
    }

    function d(e) {
        switch (e) {
            case void 0:
                return c()
        }
    }
    a.exports = d
}), null)