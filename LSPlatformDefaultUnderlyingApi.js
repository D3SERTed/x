__d("LSPlatformDefaultUnderlyingApi", ["Promise", "emptyFunction"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        return r("emptyFunction")
    }

    function u() {
        return (e || (e = n("Promise"))).resolve()
    }
    var c = {
        cleanup: r("emptyFunction"),
        logEvent: function(t) {},
        onConnectionStatusChange: s,
        onReconnect: s,
        publish: u,
        subscribe: s
    };
    l.default = c
}), 98)