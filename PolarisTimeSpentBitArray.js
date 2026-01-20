__d("PolarisTimeSpentBitArray", ["pageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 2,
        s = e * 32,
        u, c, d, m, p, _, f, g, h;

    function y() {
        var e = u;
        if (e != null) {
            var t = Date.now();
            t > p && (f = Math.min(s, Math.ceil(t / 1e3 - m)));
            var n = R();
            n && e(n)
        }
        S()
    }

    function C() {
        b(), c = window.setTimeout(y, d * 1e3)
    }

    function b() {
        c && (window.clearTimeout(c), c = null)
    }

    function v(t) {
        m = t, p = m * 1e3, _ = [1];
        for (var n = 1; n < e; n++) _.push(0);
        f = 1, g += 1, h += 1, d = s, C()
    }

    function S() {
        b(), _ = null
    }

    function R() {
        return _ ? {
            start_time: m,
            tos_array: _.slice(0),
            tos_cum: g,
            tos_id: r("pageID"),
            tos_len: f,
            tos_seq: h
        } : null
    }

    function L(e) {
        e >= p && e - p < 1e3 || E(Math.floor(e / 1e3))
    }

    function E(e) {
        var t = e - m;
        (t < 0 || t >= s) && y(), _ ? (_[t >> 5] |= 1 << (t & 31), f = t + 1, g += 1, p = e * 1e3) : v(e)
    }

    function k(e, t) {
        g = 0, h = -1, u = e, t || (t = Date.now()), v(Math.floor(t / 1e3)), window.addEventListener("beforeunload", y), window.addEventListener("blur", y)
    }
    l.ship = y, l.updateArray = L, l.initTimeSpentBitArray = k
}), 98)