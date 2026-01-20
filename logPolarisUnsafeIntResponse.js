__d("logPolarisUnsafeIntResponse", ["FBLogger", "isNumberLike", "isPlainObject"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.map(function(e) {
            return r("isNumberLike")(e) ? "#" : e
        }).join(".")
    }

    function s(t, n, o) {
        for (var a = [
                [
                    ["<root>"], o
                ]
            ], i = function() {
                var o = a.pop();
                if (o == null) return 0;
                var i = o[0],
                    l = o[1];
                if (l == null) return 0;
                Array.isArray(l) ? l.forEach(function(e, t) {
                    a.push([
                        [].concat(i, [String(t)]), e
                    ])
                }) : typeof l == "object" && r("isPlainObject")(l) ? Object.keys(l).forEach(function(e) {
                    a.push([
                        [].concat(i, [e]), l[e]
                    ])
                }) : typeof l == "number" && Number.isInteger(l) && !Number.isSafeInteger(l) && r("FBLogger")("ig_web", "unsafe_integer").warn("Unsafe integer from API [%s: %s] in path [%s]", t, n, e(i))
            }, l; a.length > 0;) l = i()
    }
    l.default = s
}), 98)