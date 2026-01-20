__d("runOnce", [], function(e, t, n, r, o, a) {
    function e(e) {
        var t = !1,
            n;
        return function() {
            return t || (t = !0, n = e()), n
        }
    }
    a.default = e
}, 66)