__d("bezier-easing-2.0.3", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {},
        l = {
            exports: e
        };

    function s() {
        var e = 4,
            t = .001,
            n = 1e-7,
            r = 10,
            o = 11,
            a = 1 / (o - 1),
            i = typeof Float32Array == "function";

        function s(e, t) {
            return 1 - 3 * t + 3 * e
        }

        function u(e, t) {
            return 3 * t - 6 * e
        }

        function c(e) {
            return 3 * e
        }

        function d(e, t, n) {
            return ((s(t, n) * e + u(t, n)) * e + c(t)) * e
        }

        function m(e, t, n) {
            return 3 * s(t, n) * e * e + 2 * u(t, n) * e + c(t)
        }

        function p(e, t, o, a, i) {
            var l, s, u = 0;
            do s = t + (o - t) / 2, l = d(s, a, i) - e, l > 0 ? o = s : t = s; while (Math.abs(l) > n && ++u < r);
            return s
        }

        function _(t, n, r, o) {
            for (var a = 0; a < e; ++a) {
                var i = m(n, r, o);
                if (i === 0) return n;
                var l = d(n, r, o) - t;
                n -= l / i
            }
            return n
        }
        l.exports = function(n, r, l, s) {
            if (!(0 <= n && n <= 1 && 0 <= l && l <= 1)) throw new Error("bezier x values must be in [0, 1] range");
            var e = i ? new Float32Array(o) : new Array(o);
            if (n !== r || l !== s)
                for (var u = 0; u < o; ++u) e[u] = d(u * a, n, l);

            function c(r) {
                for (var i = 0, s = 1, u = o - 1; s !== u && e[s] <= r; ++s) i += a;
                --s;
                var c = (r - e[s]) / (e[s + 1] - e[s]),
                    d = i + c * a,
                    f = m(d, n, l);
                return f >= t ? _(r, d, n, l) : f === 0 ? d : p(r, i, i + a, n, l)
            }
            return function(t) {
                return n === r && l === s ? t : t === 0 ? 0 : t === 1 ? 1 : d(c(t), r, s)
            }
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