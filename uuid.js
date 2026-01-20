__d("uuid", [], function(t, n, r, o, a, i) {
    "use strict";

    function t() {
        var t;
        return t = (t = e) == null || (t = t.crypto) == null ? void 0 : t.randomUUID, typeof t == "function" ? e.crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e) {
            var t = Math.random() * 16 | 0;
            return e = e === "x" ? t : t & 3 | 8, e.toString(16)
        })
    }
    i.default = t
}, 66)