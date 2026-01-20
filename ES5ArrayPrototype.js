__d("ES5ArrayPrototype", [], function(e, t, n, r, o, a) {
    e = {
        indexOf: function(t, n) {
            n = n;
            var e = this.length;
            for (n |= 0, n < 0 && (n += e); n < e; n++)
                if (n in this && this[n] === t) return n;
            return -1
        }
    }, t = e, a.default = t
}, 66)