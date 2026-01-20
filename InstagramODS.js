__d("InstagramODS", ["promiseDone", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("InstagramODSImpl").__setRef("InstagramODS"),
        s = {
            addListener: function(n) {
                r("promiseDone")(e.load().then(function(e) {
                    e.addListener(n)
                }))
            },
            incr: function(n, o) {
                r("promiseDone")(e.load().then(function(e) {
                    e.incr(n, o)
                }))
            },
            incr_CAREFUL_WHEN_USE_DYNAMIC_KEY: function(n, o) {
                r("promiseDone")(e.load().then(function(e) {
                    e.incr_CAREFUL_WHEN_USE_DYNAMIC_KEY(n, o)
                }))
            }
        };
    l.default = s
}), 98)