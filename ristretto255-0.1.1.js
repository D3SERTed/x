__d("ristretto255-0.1.1", ["tweetnacl-1.0.3"], (function(t, n, r, o, a, i, l) {
    var e = r("tweetnacl-1.0.3")();
    Uint8Array.prototype.slice || Object.defineProperty(Uint8Array.prototype, "slice", {
        value: function(t, n) {
            return new Uint8Array(Array.prototype.slice.call(this, t, n))
        }
    });
    var s = {},
        u = e.lowlevel,
        c = u.gf([1]);

    function d() {
        return [u.gf(), u.gf(), u.gf(), u.gf()]
    }
    var m = new Uint8Array([226, 242, 174, 10, 106, 188, 78, 113, 168, 132, 169, 97, 197, 0, 81, 95, 88, 227, 11, 106, 165, 130, 221, 141, 182, 166, 89, 69, 224, 141, 45, 118]),
        p = new Float64Array([235, 211, 245, 92, 26, 99, 18, 88, 214, 156, 247, 162, 222, 249, 222, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16]);

    function _(e, t, n) {
        for (var r = new Float64Array(64), o = 0; o < 32; o++)
            for (var a = 0; a < 32; a++) r[o + a] += t[o] * n[a];
        u.modL(e, r)
    }

    function f(e, t) {
        _(e, t, t)
    }

    function g(e, t) {
        for (var n = 0; n < 32; n++) e[n] = t[n];
        for (var r = 251; r >= 0; r--) f(e, e), (p[r >> 3] >> (r & 7) & 1) !== 0 && _(e, e, t)
    }
    var h = u.gf([41136, 18958, 6951, 50414, 58488, 44335, 6150, 12099, 55207, 15867, 153, 11085, 57099, 20417, 9344, 11139]),
        y = u.gf([11803, 18811, 63136, 32407, 21693, 7032, 36364, 44957, 53757, 12789, 64713, 3900, 18604, 11139, 12735, 14185]),
        C = u.gf([16618, 32861, 64938, 39368, 29374, 23105, 5655, 40239, 55360, 65025, 31633, 5826, 64674, 53167, 35077, 30828]),
        b = u.gf([49526, 37983, 2497, 57980, 13583, 52574, 41272, 11393, 57316, 48752, 43997, 39316, 57559, 45747, 29352, 656]),
        v = u.gf([19744, 17645, 23210, 12717, 6553, 45086, 18988, 53918, 20203, 21147, 54063, 19676, 8769, 63084, 45946, 22888]);

    function S(e) {
        var t = new Uint8Array(32);
        u.pack25519(t, e);
        for (var n = 1, r = 0; r < 32; r++) n &= t[r] === 0;
        return n
    }

    function R(e, t, n) {
        for (var r, o = -n, a = 0; a < 16; a++) r = e[a] ^ t[a], r &= o, e[a] ^= r
    }

    function L(e) {
        var t = new Uint8Array(32);
        return u.pack25519(t, e), t[0] & 1
    }

    function E(e, t) {
        u.Z(e, u.gf(), t)
    }

    function k(e, t, n) {
        var r = u.gf();
        E(r, t), u.set25519(e, t), R(e, r, n)
    }

    function I(e, t) {
        k(e, t, L(t))
    }

    function T(e, t, n) {
        var r = u.gf(),
            o = u.gf(),
            a = u.gf(),
            i = u.gf(),
            l = u.gf(),
            s = u.gf();
        u.S(r, n), u.M(r, r, n), u.S(e, r), u.M(e, e, n), u.M(e, e, t), u.pow2523(e, e), u.M(e, e, r), u.M(e, e, t), u.S(o, e), u.M(o, o, n), u.Z(a, o, t), u.A(i, o, t), u.M(l, t, h), u.A(l, o, l);
        var c = S(a),
            d = S(i),
            m = S(l);
        return u.M(s, e, h), R(e, s, d | m), I(e, e), c | d
    }

    function D(e) {
        var t = u.gf(),
            n = u.gf(),
            r = u.gf(),
            o = u.gf(),
            a = u.gf(),
            i = u.gf(),
            l = u.gf(),
            s = u.gf(),
            d = u.gf(),
            m = u.gf(),
            p = u.gf(),
            _ = u.gf(),
            f = u.gf(),
            g = u.gf(),
            y = u.gf(),
            b = u.gf(),
            v = u.gf(),
            S = 0,
            E = new Uint8Array(32);
        return u.A(m, e[2], e[1]), u.Z(v, e[2], e[1]), u.M(m, m, v), u.M(p, e[0], e[1]), u.S(_, p), u.M(_, m, _), T(a, c, _), u.M(t, a, m), u.M(n, a, p), u.M(b, t, n), u.M(b, b, e[3]), u.M(i, e[0], h), u.M(l, e[1], h), u.M(o, t, C), u.M(d, e[3], b), S = L(d), f = u.gf(e[0]), g = u.gf(e[1]), r = u.gf(n), R(f, l, S), R(g, i, S), R(r, o, S), u.M(y, f, b), k(g, g, L(y)), u.Z(s, e[2], g), u.M(s, r, s), I(s, s), u.pack25519(E, s), E
    }

    function x(e) {
        for (var t = e[31] & 127 ^ 127, n = 30; n > 0; n--) t |= e[n] ^ 255;
        t = (t | 0) - 1 >> 8;
        var r = 236 - (e[0] | 0) >> 8;
        return 1 - ((t & r | e[0]) & 1 | (e[31] & 255) >> 7)
    }

    function $(e, t) {
        var n = u.gf(),
            r = u.gf(),
            o = u.gf(),
            a = u.gf(),
            i = u.gf(),
            l = u.gf(),
            s = u.gf(),
            d = u.gf(),
            m = u.gf(),
            p = u.gf();
        if (x(t) === 0) return -1;
        u.unpack25519(o, t), u.S(a, o), u.set25519(i, c), u.Z(i, i, a), u.S(s, i), u.set25519(l, c), u.A(l, l, a), u.S(d, l), u.M(m, u.D, s), E(m, m), u.Z(m, m, d), u.M(p, m, d), u.set25519(r, c);
        var _ = T(n, r, p);
        return u.M(e[0], n, l), u.M(e[1], n, e[0]), u.M(e[1], e[1], m), u.M(e[0], e[0], o), u.A(e[0], e[0], e[0]), I(e[0], e[0]), u.M(e[1], i, e[1]), u.set25519(e[2], c), u.M(e[3], e[0], e[1]), -(1 - _ | L(e[3]) | S(e[1]))
    }

    function P(e, t) {
        var n = u.gf(),
            r = u.gf(),
            o = u.gf(),
            a = u.gf(),
            i = u.gf(),
            l = u.gf(),
            s = u.gf(),
            d = u.gf(),
            m = u.gf(),
            p = u.gf(),
            _ = u.gf(),
            f = u.gf(),
            g = u.gf(),
            C = u.gf();
        u.set25519(o, c), u.S(a, t), u.M(a, h, a), u.A(m, a, o), u.M(m, m, b), u.set25519(n, c), E(n, n), u.A(i, a, u.D), u.M(p, a, u.D), u.Z(p, n, p), u.M(p, p, i);
        var S = 1 - T(l, m, p);
        u.M(s, l, t), I(s, s), E(s, s), R(l, s, S), R(n, a, S), u.Z(r, a, o), u.M(r, r, n), u.M(r, r, v), u.Z(r, r, p), u.A(_, l, l), u.M(_, _, p), u.M(f, r, y), u.S(d, l), u.Z(g, o, d), u.A(C, o, d), u.M(e[0], _, C), u.M(e[1], g, f), u.M(e[2], f, C), u.M(e[3], _, g)
    }

    function N(e) {
        var t = u.gf(),
            n = u.gf(),
            r = d(),
            o = d();
        return u.unpack25519(t, e.slice(0, 32)), u.unpack25519(n, e.slice(32, 64)), P(r, t), P(o, n), u.add(r, o), r
    }

    function M(e) {
        var t = d();
        return u.scalarbase(t, e), D(t)
    }

    function w(e, t) {
        var n = d(),
            r = d();
        if ($(n, t) !== 0) throw new Error("Invalid argument");
        return u.scalarmult(r, n, e), D(r)
    }

    function A(e) {
        var t = d();
        return $(t, e) !== -1
    }

    function F(e, t) {
        var n = d(),
            r = d();
        if ($(n, e) === -1) throw new Error("Invalid argument");
        if ($(r, t) === -1) throw new Error("Invalid argument");
        return [n, r]
    }

    function O(e, t) {
        var n = F(e, t),
            r = n[0],
            o = n[1];
        return u.add(r, o), D(r)
    }

    function B(e, t) {
        var n = u.gf();
        E(n, t[3]);
        var r = u.gf();
        E(r, t[0]);
        var o = [r, t[1], t[2], n];
        u.add(e, o)
    }

    function W(e, t) {
        var n = F(e, t),
            r = n[0],
            o = n[1];
        return B(r, o), D(r)
    }

    function q() {
        var t = e.randomBytes(64);
        return N(t)
    }

    function U(e) {
        return D(N(e))
    }

    function V() {
        return D(q())
    }

    function H() {
        var t = new Uint8Array(32),
            n = 0;
        do {
            t = e.randomBytes(32), t[31] &= 31;
            var r = 32,
                o = 1;
            do r--, n |= t[r] - u.L[r] >> 8 & o, o &= (t[r] ^ u.L[r]) - 1 >> 8; while (r !== 0)
        } while (n === 0);
        return t
    }

    function G(e) {
        var t = new Uint8Array(32);
        return g(t, e), t
    }

    function z(e) {
        for (var t = new Float64Array(64), n = 0; n < 32; n++) t[n] = -e[n];
        var r = new Uint8Array(32);
        return u.modL(r, t), r
    }

    function j(e, t) {
        for (var n = new Float64Array(64), r = 0; r < 32; r++) n[r] = e[r] + t[r];
        var o = new Uint8Array(32);
        return u.modL(o, n), o
    }

    function K(e, t) {
        return j(e, z(t))
    }

    function Q(e, t) {
        var n = new Uint8Array(32);
        return _(n, e, t), n
    }
    s.scalarMultBase = M, s.scalarMult = w, s.isValid = A, s.add = O, s.sub = W, s.fromHash = U, s.getRandom = V, s.basePoint = m, s.scalar = {}, s.scalar.getRandom = H, s.scalar.invert = G, s.scalar.negate = z, s.scalar.add = j, s.scalar.sub = K, s.scalar.mul = Q, s.unsafe = {}, s.unsafe.point = {}, s.unsafe.point.toBytes = D, s.unsafe.point.fromBytes = $, s.unsafe.point.fromHash = N, s.unsafe.point.sub = B, s.unsafe.point.add = u.add, s.unsafe.point.scalarMultBase = u.scalarbase, s.unsafe.point.scalarMult = u.scalarmult, s.unsafe.point.getRandom = q, s.unsafe.point.alloc = d, s.unsafe.constants = {}, s.unsafe.constants.LSub2 = p, s.unsafe.constants.sqrtm1 = h, s.unsafe.constants.sqrtadm1 = y, s.unsafe.constants.invsqrtamd = C, s.unsafe.constants.onemsqd = b, s.unsafe.constants.sqdmone = v, i.exports = s
}), 34)