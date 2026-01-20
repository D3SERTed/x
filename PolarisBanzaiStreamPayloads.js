__d("PolarisBanzaiStreamPayloads", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {},
        l = {
            addPayload: function(n, r) {
                e[n] = r
            },
            removePayload: function(n) {
                delete e[n]
            },
            unload: function(n) {
                Object.keys(e).forEach(function(t) {
                    var r = e[t];
                    n(r.route, r.payload)
                })
            }
        },
        s = l;
    i.default = s
}), 66)