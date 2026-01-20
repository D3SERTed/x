__d("dotAccess", [], function(e, t, n, r, o, a) {
    function e(e, t, n) {
        t = t.split(".");
        do {
            var r = t.shift();
            e = e[r] || n && (e[r] = {})
        } while (t.length && e);
        return e
    }
    a.default = e
}, 66)