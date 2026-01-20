__d("ES5StringPrototype", [], function(e, t, n, r, o, a) {
    e = {
        startsWith: function(t) {
            var e = String(this);
            if (this == null) throw new TypeError("String.prototype.startsWith called on null or undefined");
            var n = arguments.length > 1 ? Number(arguments[1]) : 0;
            isNaN(n) && (n = 0);
            var r = Math.min(Math.max(n, 0), e.length);
            return e.indexOf(String(t), n) == r
        },
        endsWith: function(t) {
            var e = String(this);
            if (this == null) throw new TypeError("String.prototype.endsWith called on null or undefined");
            var n = e.length,
                r = String(t),
                o = arguments.length > 1 ? Number(arguments[1]) : n;
            isNaN(o) && (o = 0);
            var a = Math.min(Math.max(o, 0), n),
                i = a - r.length;
            return i < 0 ? !1 : e.lastIndexOf(r, i) == i
        },
        includes: function(t) {
            if (this == null) throw new TypeError("String.prototype.contains called on null or undefined");
            var e = String(this),
                n = arguments.length > 1 ? Number(arguments[1]) : 0;
            return isNaN(n) && (n = 0), e.indexOf(String(t), n) != -1
        },
        repeat: function(t) {
            if (this == null) throw new TypeError("String.prototype.repeat called on null or undefined");
            var e = String(this);
            if (t = t ? Number(t) : 0, isNaN(t) && (t = 0), t < 0 || t === 1 / 0) throw RangeError();
            if (t === 1) return e;
            if (t === 0) return "";
            for (var n = ""; t;) t & 1 && (n += e), (t >>= 1) && (e += e);
            return n
        }
    }, t = e, a.default = t
}, 66)