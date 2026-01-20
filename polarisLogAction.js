__d("polarisLogAction", ["promiseDone", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("PolarisLogger").__setRef("polarisLogAction");

    function s(t, n, o) {
        r("promiseDone")(e.load().then(function(e) {
            e.logAction(t, n, o)
        }))
    }
    l.default = s
}), 98)