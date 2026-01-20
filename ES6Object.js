__d("ES6Object", [], function(e, t, n, r, o, a) {
    var i = {}.hasOwnProperty;
    e = {
        assign: function(t) {
            if (t == null) throw new TypeError("Object.assign target cannot be null or undefined");
            t = Object(t);
            for (var e = 0; e < (arguments.length <= 1 ? 0 : arguments.length - 1); e++) {
                var n = e + 1 < 1 || arguments.length <= e + 1 ? void 0 : arguments[e + 1];
                if (n != null) {
                    n = Object(n);
                    for (var r in n) i.call(n, r) && (t[r] = n[r])
                }
            }
            return t
        },
        is: function(t, n) {
            return t === n ? t !== 0 || 1 / t === 1 / n : t !== t && n !== n
        }
    }, t = e, a.default = t
}, 66)