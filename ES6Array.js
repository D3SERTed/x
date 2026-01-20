__d("ES6Array", [], function(e, t, n, r, o, a) {
    "use strict";
    e = {
        from: function(t) {
            if (t == null) throw new TypeError("Object is null or undefined");
            var e = arguments[1],
                n = arguments[2],
                r = this,
                o = Object(t),
                a = typeof Symbol == "function" && navigator.userAgent.indexOf("Trident/7.0") === -1 && typeof Symbol == "function" && typeof Symbol == "function" ? Symbol.iterator : "@@iterator",
                i = typeof e == "function",
                l = typeof o[a] == "function",
                s = 0,
                u, c;
            if (l) {
                u = typeof r == "function" ? new r : [];
                for (var d = o[a](), m; !(m = d.next()).done;) c = m.value, i && (c = e.call(n, c, s)), u[s] = c, s += 1;
                return u.length = s, u
            }
            var p = o.length;
            for ((isNaN(p) || p < 0) && (p = 0), u = typeof r == "function" ? new r(p) : new Array(p); s < p;) c = o[s], i && (c = e.call(n, c, s)), u[s] = c, s += 1;
            return u.length = s, u
        }
    }, t = e, a.default = t
}, 66)