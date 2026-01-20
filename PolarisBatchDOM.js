__d("PolarisBatchDOM", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = [],
        l = [],
        s = !1;

    function u() {
        return e.length || l.length
    }

    function c() {
        s || (window.requestAnimationFrame(function() {
            return d()
        }), s = !0)
    }

    function d(t) {
        t === void 0 && (t = !1);
        var n = null;
        try {
            for (; u();) m(l), m(e)
        } catch (e) {
            n = e
        }
        if (s = !1, n != null) throw u() && !t && c(), n
    }

    function m(e) {
        for (; e.length !== 0;) e.shift()()
    }

    function p(t, n) {
        n === void 0 && (n = !1), e.push(t), n || c()
    }

    function _(e, t) {
        t === void 0 && (t = !1), l.push(e), t || c()
    }
    var f = d;
    i.measure = p, i.mutate = _, i._flush = f
}), 66)