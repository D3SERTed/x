__d("flattenObject", [], function(e, t, n, r, o, a) {
    "use strict";

    function e(e) {
        var t = {};
        for (var n in e)
            if (Object.prototype.hasOwnProperty.call(e, n)) {
                var r = e[n];
                if (r == null) continue;
                typeof r == "string" ? t[n] = r : t[n] = c("JSON", "stringify", !1, r)
            } return t
    }
    a.default = e
}, 66)