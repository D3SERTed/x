__d("Polarisbs_curry", ["Polarisbs_caml_array", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("xigRequireInterop")(n("Polarisbs_caml_array"));

    function s(t, n) {
        for (;;) {
            var r = n,
                o = t,
                a = o.length,
                i = a === 0 ? 1 : a,
                l = r.length,
                u = i - l | 0;
            if (u === 0) return o.apply(null, r);
            if (u < 0) {
                n = e.caml_array_sub(r, i, -u | 0), t = o.apply(null, e.caml_array_sub(r, 0, i));
                continue
            } else return (function(e, t) {
                return function(n) {
                    return s(e, t.concat([n]))
                }
            })(o, r)
        }
    }

    function u(e, t, n) {
        if (n > 7 || n < 0) return s(e, [t]);
        switch (n) {
            case 0:
            case 1:
                return e(t);
            case 2:
                return function(n) {
                    return e(t, n)
                };
            case 3:
                return function(n, r) {
                    return e(t, n, r)
                };
            case 4:
                return function(n, r, o) {
                    return e(t, n, r, o)
                };
            case 5:
                return function(n, r, o, a) {
                    return e(t, n, r, o, a)
                };
            case 6:
                return function(n, r, o, a, i) {
                    return e(t, n, r, o, a, i)
                };
            case 7:
                return function(n, r, o, a, i, l) {
                    return e(t, n, r, o, a, i, l)
                }
        }
    }

    function c(e, t) {
        var n = e.length;
        return n === 1 ? e(t) : u(e, t, n)
    }

    function d(e) {
        var t = e.length;
        return t === 1 ? e : function(t) {
            return c(e, t)
        }
    }

    function m(e, t, n, r) {
        if (r > 7 || r < 0) return s(e, [t, n]);
        switch (r) {
            case 0:
            case 1:
                return s(e(t), [n]);
            case 2:
                return e(t, n);
            case 3:
                return function(r) {
                    return e(t, n, r)
                };
            case 4:
                return function(r, o) {
                    return e(t, n, r, o)
                };
            case 5:
                return function(r, o, a) {
                    return e(t, n, r, o, a)
                };
            case 6:
                return function(r, o, a, i) {
                    return e(t, n, r, o, a, i)
                };
            case 7:
                return function(r, o, a, i, l) {
                    return e(t, n, r, o, a, i, l)
                }
        }
    }

    function p(e, t, n) {
        var r = e.length;
        return r === 2 ? e(t, n) : m(e, t, n, r)
    }

    function _(e) {
        var t = e.length;
        return t === 2 ? e : function(t, n) {
            return p(e, t, n)
        }
    }

    function f(e, t, n, r, o) {
        var a = 0;
        if (o > 7 || o < 0) return s(e, [t, n, r]);
        switch (o) {
            case 0:
            case 1:
                a = 1;
                break;
            case 2:
                return s(e(t, n), [r]);
            case 3:
                return e(t, n, r);
            case 4:
                return function(o) {
                    return e(t, n, r, o)
                };
            case 5:
                return function(o, a) {
                    return e(t, n, r, o, a)
                };
            case 6:
                return function(o, a, i) {
                    return e(t, n, r, o, a, i)
                };
            case 7:
                return function(o, a, i, l) {
                    return e(t, n, r, o, a, i, l)
                }
        }
        if (a === 1) return s(e(t), [n, r])
    }

    function g(e, t, n, r) {
        var o = e.length;
        return o === 3 ? e(t, n, r) : f(e, t, n, r, o)
    }

    function h(e) {
        var t = e.length;
        return t === 3 ? e : function(t, n, r) {
            return g(e, t, n, r)
        }
    }

    function y(e, t, n, r, o, a) {
        var i = 0;
        if (a > 7 || a < 0) return s(e, [t, n, r, o]);
        switch (a) {
            case 0:
            case 1:
                i = 1;
                break;
            case 2:
                return s(e(t, n), [r, o]);
            case 3:
                return s(e(t, n, r), [o]);
            case 4:
                return e(t, n, r, o);
            case 5:
                return function(a) {
                    return e(t, n, r, o, a)
                };
            case 6:
                return function(a, i) {
                    return e(t, n, r, o, a, i)
                };
            case 7:
                return function(a, i, l) {
                    return e(t, n, r, o, a, i, l)
                }
        }
        if (i === 1) return s(e(t), [n, r, o])
    }

    function C(e, t, n, r, o) {
        var a = e.length;
        return a === 4 ? e(t, n, r, o) : y(e, t, n, r, o, a)
    }

    function b(e) {
        var t = e.length;
        return t === 4 ? e : function(t, n, r, o) {
            return C(e, t, n, r, o)
        }
    }

    function v(e, t, n, r, o, a, i) {
        var l = 0;
        if (i > 7 || i < 0) return s(e, [t, n, r, o, a]);
        switch (i) {
            case 0:
            case 1:
                l = 1;
                break;
            case 2:
                return s(e(t, n), [r, o, a]);
            case 3:
                return s(e(t, n, r), [o, a]);
            case 4:
                return s(e(t, n, r, o), [a]);
            case 5:
                return e(t, n, r, o, a);
            case 6:
                return function(i) {
                    return e(t, n, r, o, a, i)
                };
            case 7:
                return function(i, l) {
                    return e(t, n, r, o, a, i, l)
                }
        }
        if (l === 1) return s(e(t), [n, r, o, a])
    }

    function S(e, t, n, r, o, a) {
        var i = e.length;
        return i === 5 ? e(t, n, r, o, a) : v(e, t, n, r, o, a, i)
    }

    function R(e) {
        var t = e.length;
        return t === 5 ? e : function(t, n, r, o, a) {
            return S(e, t, n, r, o, a)
        }
    }

    function L(e, t, n, r, o, a, i, l) {
        var u = 0;
        if (l > 7 || l < 0) return s(e, [t, n, r, o, a, i]);
        switch (l) {
            case 0:
            case 1:
                u = 1;
                break;
            case 2:
                return s(e(t, n), [r, o, a, i]);
            case 3:
                return s(e(t, n, r), [o, a, i]);
            case 4:
                return s(e(t, n, r, o), [a, i]);
            case 5:
                return s(e(t, n, r, o, a), [i]);
            case 6:
                return e(t, n, r, o, a, i);
            case 7:
                return function(l) {
                    return e(t, n, r, o, a, i, l)
                }
        }
        if (u === 1) return s(e(t), [n, r, o, a, i])
    }

    function E(e, t, n, r, o, a, i) {
        var l = e.length;
        return l === 6 ? e(t, n, r, o, a, i) : L(e, t, n, r, o, a, i, l)
    }

    function k(e) {
        var t = e.length;
        return t === 6 ? e : function(t, n, r, o, a, i) {
            return E(e, t, n, r, o, a, i)
        }
    }

    function I(e, t, n, r, o, a, i, l, u) {
        var c = 0;
        if (u > 7 || u < 0) return s(e, [t, n, r, o, a, i, l]);
        switch (u) {
            case 0:
            case 1:
                c = 1;
                break;
            case 2:
                return s(e(t, n), [r, o, a, i, l]);
            case 3:
                return s(e(t, n, r), [o, a, i, l]);
            case 4:
                return s(e(t, n, r, o), [a, i, l]);
            case 5:
                return s(e(t, n, r, o, a), [i, l]);
            case 6:
                return s(e(t, n, r, o, a, i), [l]);
            case 7:
                return e(t, n, r, o, a, i, l)
        }
        if (c === 1) return s(e(t), [n, r, o, a, i, l])
    }

    function T(e, t, n, r, o, a, i, l) {
        var s = e.length;
        return s === 7 ? e(t, n, r, o, a, i, l) : I(e, t, n, r, o, a, i, l, s)
    }

    function D(e) {
        var t = e.length;
        return t === 7 ? e : function(t, n, r, o, a, i, l) {
            return T(e, t, n, r, o, a, i, l)
        }
    }

    function x(e, t, n, r, o, a, i, l, u, c) {
        var d = 0;
        if (c > 7 || c < 0) return s(e, [t, n, r, o, a, i, l, u]);
        switch (c) {
            case 0:
            case 1:
                d = 1;
                break;
            case 2:
                return s(e(t, n), [r, o, a, i, l, u]);
            case 3:
                return s(e(t, n, r), [o, a, i, l, u]);
            case 4:
                return s(e(t, n, r, o), [a, i, l, u]);
            case 5:
                return s(e(t, n, r, o, a), [i, l, u]);
            case 6:
                return s(e(t, n, r, o, a, i), [l, u]);
            case 7:
                return s(e(t, n, r, o, a, i, l), [u])
        }
        if (d === 1) return s(e(t), [n, r, o, a, i, l, u])
    }

    function $(e, t, n, r, o, a, i, l, s) {
        var u = e.length;
        return u === 8 ? e(t, n, r, o, a, i, l, s) : x(e, t, n, r, o, a, i, l, s, u)
    }

    function P(e) {
        var t = e.length;
        return t === 8 ? e : function(t, n, r, o, a, i, l, s) {
            return $(e, t, n, r, o, a, i, l, s)
        }
    }
    l.app = s, l.curry_1 = u, l._1 = c, l.__1 = d, l.curry_2 = m, l._2 = p, l.__2 = _, l.curry_3 = f, l._3 = g, l.__3 = h, l.curry_4 = y, l._4 = C, l.__4 = b, l.curry_5 = v, l._5 = S, l.__5 = R, l.curry_6 = L, l._6 = E, l.__6 = k, l.curry_7 = I, l._7 = T, l.__7 = D, l.curry_8 = x, l._8 = $, l.__8 = P
}), 34)