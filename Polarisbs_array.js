__d("Polarisbs_array", ["Polarisbs_caml_array", "Polarisbs_caml_builtin_exceptions", "Polarisbs_caml_exceptions", "Polarisbs_curry", "Polarisbs_js_exn", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e = r("xigRequireInterop"))(n("Polarisbs_curry")),
        u = e(n("Polarisbs_js_exn")),
        c = e(n("Polarisbs_caml_array")),
        d = e(n("Polarisbs_caml_exceptions")),
        m = e(n("Polarisbs_caml_builtin_exceptions"));

    function p(e, t) {
        if (e === 0) return [];
        if (e < 0) throw [m.invalid_argument, "Array.init"];
        for (var n = c.caml_make_vect(e, s._1(t, 0)), r = 1, o = e - 1 | 0; r <= o; ++r) n[r] = s._1(t, r);
        return n
    }

    function _(e, t, n) {
        for (var r = c.caml_make_vect(e, []), o = 0, a = e - 1 | 0; o <= a; ++o) r[o] = c.caml_make_vect(t, n);
        return r
    }

    function f(e) {
        var t = e.length;
        return t === 0 ? [] : c.caml_array_sub(e, 0, t)
    }

    function g(e, t) {
        var n = e.length;
        return n === 0 ? f(t) : t.length === 0 ? c.caml_array_sub(e, 0, n) : e.concat(t)
    }

    function h(e, t, n) {
        if (n < 0 || t > (e.length - n | 0)) throw [m.invalid_argument, "Array.sub"];
        return c.caml_array_sub(e, t, n)
    }

    function y(e, t, n, r) {
        if (t < 0 || n < 0 || t > (e.length - n | 0)) throw [m.invalid_argument, "Array.fill"];
        for (var o = t, a = (t + n | 0) - 1 | 0; o <= a; ++o) e[o] = r;
        return 0
    }

    function C(e, t, n, r, o) {
        if (o < 0 || t < 0 || t > (e.length - o | 0) || r < 0 || r > (n.length - o | 0)) throw [m.invalid_argument, "Array.blit"];
        return c.caml_array_blit(e, t, n, r, o)
    }

    function b(e, t) {
        for (var n = 0, r = t.length - 1 | 0; n <= r; ++n) s._1(e, t[n]);
        return 0
    }

    function v(e, t) {
        var n = t.length;
        if (n === 0) return [];
        for (var r = c.caml_make_vect(n, s._1(e, t[0])), o = 1, a = n - 1 | 0; o <= a; ++o) r[o] = s._1(e, t[o]);
        return r
    }

    function S(e, t) {
        for (var n = 0, r = t.length - 1 | 0; n <= r; ++n) s._2(e, n, t[n]);
        return 0
    }

    function R(e, t) {
        var n = t.length;
        if (n === 0) return [];
        for (var r = c.caml_make_vect(n, s._2(e, 0, t[0])), o = 1, a = n - 1 | 0; o <= a; ++o) r[o] = s._2(e, o, t[o]);
        return r
    }

    function L(e) {
        for (var t = e.length - 1 | 0, n = 0;;) {
            var r = n,
                o = t;
            if (o < 0) return r;
            n = [e[o], r], t = o - 1 | 0
        }
    }

    function E(e, t) {
        for (;;) {
            var n = t,
                r = e;
            if (n) {
                t = n[1], e = r + 1 | 0;
                continue
            } else return r
        }
    }

    function k(e) {
        if (e)
            for (var t = c.caml_make_vect(E(0, e), e[0]), n = 1, r = e[1];;) {
                var o = r,
                    a = n;
                if (o) {
                    t[a] = o[0], r = o[1], n = a + 1 | 0;
                    continue
                } else return t
            } else return []
    }

    function I(e, t, n) {
        for (var r = t, o = 0, a = n.length - 1 | 0; o <= a; ++o) r = s._2(e, r, n[o]);
        return r
    }

    function T(e, t, n) {
        for (var r = n, o = t.length - 1 | 0; o >= 0; --o) r = s._2(e, t[o], r);
        return r
    }
    var D = d.create("Array.Bottom");

    function x(e, t) {
        for (var n = function(r, o) {
                var n = ((o + o | 0) + o | 0) + 1 | 0,
                    a = n;
                if ((n + 2 | 0) < r) return s._2(e, c.caml_array_get(t, n), c.caml_array_get(t, n + 1 | 0)) < 0 && (a = n + 1 | 0), s._2(e, c.caml_array_get(t, a), c.caml_array_get(t, n + 2 | 0)) < 0 && (a = n + 2 | 0), a;
                if ((n + 1 | 0) < r && s._2(e, c.caml_array_get(t, n), c.caml_array_get(t, n + 1 | 0)) < 0) return n + 1 | 0;
                if (n < r) return n;
                throw [D, o]
            }, r = function(o, a, i) {
                try {
                    for (var r = o, l = a, d = i;;) {
                        var m = l,
                            p = n(r, m);
                        if (s._2(e, c.caml_array_get(t, p), d) > 0) {
                            c.caml_array_set(t, m, c.caml_array_get(t, p)), l = p;
                            continue
                        } else return c.caml_array_set(t, m, d)
                    }
                } catch (e) {
                    var _ = u.internalToOCamlException(e);
                    if (_[0] === D) return c.caml_array_set(t, _[1], i);
                    throw _
                }
            }, o = function(r, o) {
                try {
                    for (var e = r, a = o;;) {
                        var i = a,
                            l = n(e, i);
                        c.caml_array_set(t, i, c.caml_array_get(t, l)), a = l
                    }
                } catch (e) {
                    var s = u.internalToOCamlException(e);
                    if (s[0] === D) return s[1];
                    throw s
                }
            }, a = function(r, o) {
                for (;;) {
                    var n = r,
                        a = (n - 1 | 0) / 3 | 0;
                    if (n === a) throw [m.assert_failure, ["array.ml", 173, 4]];
                    if (s._2(e, c.caml_array_get(t, a), o) < 0)
                        if (c.caml_array_set(t, n, c.caml_array_get(t, a)), a > 0) {
                            r = a;
                            continue
                        } else return c.caml_array_set(t, 0, o);
                    else return c.caml_array_set(t, n, o)
                }
            }, i = t.length, l = ((i + 1 | 0) / 3 | 0) - 1 | 0; l >= 0; --l) r(i, l, c.caml_array_get(t, l));
        for (var d = i - 1 | 0; d >= 2; --d) {
            var p = c.caml_array_get(t, d);
            c.caml_array_set(t, d, c.caml_array_get(t, 0)), a(o(d, 0), p)
        }
        if (i > 1) {
            var _ = c.caml_array_get(t, 1);
            return c.caml_array_set(t, 1, c.caml_array_get(t, 0)), c.caml_array_set(t, 0, _)
        } else return 0
    }

    function $(e, t) {
        var n = function(r, o, a, i, l, u, d) {
                for (var n = r + o | 0, m = i + l | 0, p = r, _ = c.caml_array_get(t, r), f = i, g = c.caml_array_get(a, i), h = d;;) {
                    var y = h,
                        b = g,
                        v = f,
                        S = _,
                        R = p;
                    if (s._2(e, S, b) <= 0) {
                        c.caml_array_set(u, y, S);
                        var L = R + 1 | 0;
                        if (L < n) {
                            h = y + 1 | 0, _ = c.caml_array_get(t, L), p = L;
                            continue
                        } else return C(a, v, u, y + 1 | 0, m - v | 0)
                    } else {
                        c.caml_array_set(u, y, b);
                        var E = v + 1 | 0;
                        if (E < m) {
                            h = y + 1 | 0, g = c.caml_array_get(a, E), f = E;
                            continue
                        } else return C(t, R, u, y + 1 | 0, n - R | 0)
                    }
                }
            },
            r = function(r, o, a, i) {
                for (var n = 0, l = i - 1 | 0; n <= l; ++n) {
                    for (var u = c.caml_array_get(t, r + n | 0), d = (a + n | 0) - 1 | 0; d >= a && s._2(e, c.caml_array_get(o, d), u) > 0;) c.caml_array_set(o, d + 1 | 0, c.caml_array_get(o, d)), d = d - 1 | 0;
                    c.caml_array_set(o, d + 1 | 0, u)
                }
                return 0
            },
            o = function(a, i, l, s) {
                if (s <= 5) return r(a, i, l, s);
                var e = s / 2 | 0,
                    u = s - e | 0;
                return o(a + e | 0, i, l + e | 0, u), o(a, t, a + u | 0, e), n(a + u | 0, e, i, l + e | 0, u, i, l)
            },
            a = t.length;
        if (a <= 5) return r(0, t, 0, a);
        var i = a / 2 | 0,
            l = a - i | 0,
            u = c.caml_make_vect(l, c.caml_array_get(t, 0));
        return o(i, u, 0, l), o(0, t, l, i), n(l, i, u, 0, l, t, 0)
    }
    var P = _,
        N = c.caml_array_concat,
        M = $;
    l.init = p, l.make_matrix = _, l.create_matrix = P, l.append = g, l.concat = N, l.sub = h, l.copy = f, l.fill = y, l.blit = C, l.to_list = L, l.of_list = k, l.iter = b, l.map = v, l.iteri = S, l.mapi = R, l.fold_left = I, l.fold_right = T, l.sort = x, l.stable_sort = $, l.fast_sort = M
}), 34)