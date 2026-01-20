__d("Miny", [], function(e, t, n, r, o, a) {
    var i = "Miny1",
        l = "wxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_".split("");
    e = {
        encode: function(t) {
            if (/^$|[~\\]|__proto__/.test(t)) return t;
            t = (t = t.match(/\w+|\W+/g)) != null ? t : [];
            var e, n = Object.create(null);
            for (e = 0; e < t.length; e++) n[t[e]] = (n[t[e]] || 0) + 1;
            var r = Object.keys(n);
            for (r.sort(function(e, t) {
                    return parseInt(n[t], 10) - parseInt(n[e], 10)
                }), e = 0; e < r.length; e++) {
                var o = (e - e % 32) / 32;
                n[r[e]] = o ? o.toString(32) + l[e % 32] : l[e % 32]
            }
            for (o = "", e = 0; e < t.length; e++) o += n[t[e]];
            return r.unshift(i, r.length), r.push(o), r.join("~")
        }
    }, t = e, a.default = t
}, 66)