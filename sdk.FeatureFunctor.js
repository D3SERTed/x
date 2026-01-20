__d("sdk.FeatureFunctor", [], function(i, t, n, r, o, a) {
    function e(e, t, n) {
        return e.features && t in e.features ? (e = e.features[t], typeof e == "object" && typeof e.rate == "number" ? e.rate && Math.random() * 100 <= e.rate ? e.value || !0 : e.value ? null : !1 : e) : n
    }

    function i(t) {
        return function() {
            for (var n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
            if (r.length < 2) throw new Error("Default value is required");
            var a = r[0],
                i = r[1];
            return e(t, a, i)
        }
    }
    a.create = i
}, 66)