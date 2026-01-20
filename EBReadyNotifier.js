__d("EBReadyNotifier", ["WAResolvable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new(o("WAResolvable")).Resolvable;

    function s() {
        e.resolve()
    }

    function u() {
        e.resolveWasCalled() && (e = new(o("WAResolvable")).Resolvable)
    }

    function c() {
        return e.promise
    }
    l.markEBReady = s, l.resetEBReady = u, l.waitForEBReady = c
}), 98)