__d("Polarisbs_caml_array", ["Polarisbs_caml_builtin_exceptions", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("xigRequireInterop")(n("Polarisbs_caml_builtin_exceptions"));

    function s(e, t, n) {
        for (var r = new Array(n), o = 0, a = t; o < n;) r[o] = e[a], o = o + 1 | 0, a = a + 1 | 0;
        return r
    }

    function u(e, t) {
        for (;;) {
            var n = t,
                r = e;
            if (n) {
                t = n[1], e = n[0].length + r | 0;
                continue
            } else return r
        }
    }

    function c(e, t, n) {
        for (;;) {
            var r = n,
                o = t;
            if (r) {
                for (var a = r[0], i = a.length, l = o, s = 0; s < i;) e[l] = a[s], l = l + 1 | 0, s = s + 1 | 0;
                n = r[1], t = l;
                continue
            } else return 0
        }
    }

    function d(e) {
        var t = u(0, e),
            n = new Array(t);
        return c(n, 0, e), n
    }

    function m(t, n, r) {
        if (n < 0 || n >= t.length) throw [e.invalid_argument, "index out of bounds"];
        return t[n] = r, 0
    }

    function p(t, n) {
        if (n < 0 || n >= t.length) throw [e.invalid_argument, "index out of bounds"];
        return t[n]
    }

    function _(e, t) {
        for (var n = new Array(e), r = 0, o = e - 1 | 0; r <= o; ++r) n[r] = t;
        return n
    }

    function f(e) {
        for (var t = new Array(e), n = 0, r = e - 1 | 0; n <= r; ++n) t[n] = 0;
        return t
    }

    function g(e, t, n, r, o) {
        if (r <= t) {
            for (var a = 0, i = o - 1 | 0; a <= i; ++a) n[a + r | 0] = e[a + t | 0];
            return 0
        } else {
            for (var l = o - 1 | 0; l >= 0; --l) n[l + r | 0] = e[l + t | 0];
            return 0
        }
    }

    function h(e) {
        return e.slice(0)
    }
    l.caml_array_dup = h, l.caml_array_sub = s, l.caml_array_concat = d, l.caml_make_vect = _, l.caml_make_float_vect = f, l.caml_array_blit = g, l.caml_array_get = p, l.caml_array_set = m
}), 34)