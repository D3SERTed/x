__d("InstagramODSImpl", ["InstagramODSObserver", "ODS"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = "instagram",
        u = {
            addListener: function(t) {
                r("InstagramODSObserver").addListener("event", t)
            },
            incr: function(n, a) {
                a === void 0 && (a = 1), (e || (e = o("ODS"))).bumpEntityKey(5588, s, n, a), r("InstagramODSObserver").emit("event", {
                    count: a,
                    key: n
                })
            },
            incr_CAREFUL_WHEN_USE_DYNAMIC_KEY: function(t, n) {
                u.incr(t, n)
            }
        },
        c = u;
    l.default = c
}), 98)