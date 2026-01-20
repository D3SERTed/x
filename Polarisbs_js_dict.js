__d("Polarisbs_js_dict", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = function(t, n) {
        return delete t[n], 0
    };

    function l(e) {
        for (var t = Object.keys(e), n = t.length, r = new Array(n), o = 0, a = n - 1 | 0; o <= a; ++o) {
            var i = t[o];
            r[o] = [i, e[i]]
        }
        return r
    }

    function s(e) {
        for (var t = Object.keys(e), n = t.length, r = new Array(n), o = 0, a = n - 1 | 0; o <= a; ++o) r[o] = e[t[o]];
        return r
    }

    function u(e) {
        for (var t = {}, n = e;;) {
            var r = n;
            if (r) {
                var o = r[0];
                t[o[0]] = o[1], n = r[1];
                continue
            } else return t
        }
    }

    function c(e) {
        for (var t = {}, n = e.length, r = 0, o = n - 1 | 0; r <= o; ++r) {
            var a = e[r];
            t[a[0]] = a[1]
        }
        return t
    }

    function d(e, t) {
        for (var n = {}, r = Object.keys(t), o = r.length, a = 0, i = o - 1 | 0; a <= i; ++a) {
            var l = r[a];
            n[l] = e(t[l])
        }
        return n
    }
    i.unsafeDeleteKey = e, i.entries = l, i.values = s, i.fromList = u, i.fromArray = c, i.map = d
}), null)