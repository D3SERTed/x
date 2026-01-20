__d("areEqual", [], (function(t, n, r, o, a, i) {
    var e = [],
        l = [];

    function s(t, n) {
        var r = e.length ? e.pop() : [],
            o = l.length ? l.pop() : [],
            a = u(t, n, r, o);
        return r.length = 0, o.length = 0, e.push(r), l.push(o), a
    }

    function u(e, t, n, r) {
        if (e === t) return e !== 0 || 1 / e == 1 / t;
        if (e == null || t == null || typeof e != "object" || typeof t != "object") return !1;
        var o = Object.prototype.toString,
            a = o.call(e);
        if (a != o.call(t)) return !1;
        switch (a) {
            case "[object String]":
                return e == String(t);
            case "[object Number]":
                return isNaN(e) || isNaN(t) ? !1 : e == Number(t);
            case "[object Date]":
            case "[object Boolean]":
                return +e == +t;
            case "[object RegExp]":
                return e.source == t.source && e.global == t.global && e.multiline == t.multiline && e.ignoreCase == t.ignoreCase
        }
        for (var i = n.length; i--;)
            if (n[i] == e) return r[i] == t;
        n.push(e), r.push(t);
        try {
            var l = 0;
            if (a === "[object Array]") {
                if (l = e.length, l !== t.length) return !1;
                for (; l--;)
                    if (!u(e[l], t[l], n, r)) return !1
            } else if (e instanceof Set) {
                if (e.size !== t.size) return !1;
                var s = Array.from(t.values());
                for (var c of e) {
                    for (var d = !1, m = 0; m < s.length; m++) {
                        var p = s[m];
                        if (u(c, p, n, r)) {
                            d = !0, s.splice(m, 1);
                            break
                        }
                    }
                    if (d === !1) return !1
                }
                return !0
            } else if (e instanceof Map) {
                if (e.size !== t.size) return !1;
                var _ = Array.from(t);
                for (var f of e) {
                    for (var g = !1, h = 0; h < _.length; h++) {
                        var y = _[h];
                        if (u(f, y, n, r)) {
                            g = !0, _.splice(h, 1);
                            break
                        }
                    }
                    if (g === !1) return !1
                }
                return !0
            } else {
                if (e.constructor !== t.constructor) return !1;
                if (Object.prototype.hasOwnProperty.call(e, "valueOf") && Object.prototype.hasOwnProperty.call(t, "valueOf")) return e.valueOf() == t.valueOf();
                var C = Object.keys(e);
                if (C.length != Object.keys(t).length) return !1;
                for (var b = 0; b < C.length; b++)
                    if (C[b] !== "_owner" && (!Object.prototype.hasOwnProperty.call(t, C[b]) || !u(e[C[b]], t[C[b]], n, r))) return !1
            }
            return !0
        } finally {
            n.pop(), r.pop()
        }
    }
    i.default = s
}), 66)