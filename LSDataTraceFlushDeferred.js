__d("LSDataTraceFlushDeferred", ["MetaConfig", "Promise", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("requireDeferred")("LSDataTraceFlush").__setRef("LSDataTraceFlushDeferred");

    function u(t) {
        return r("MetaConfig")._("62") ? s.load().then(function(e) {
            return e.flushExpiredDataTraces(t)
        }) : (e || (e = n("Promise"))).resolve(function() {})
    }
    l.watchForExpiredTraces = u
}), 98)