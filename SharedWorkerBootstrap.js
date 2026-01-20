__d("SharedWorkerBootstrap", ["CurrentSharedWorker", "CurrentSharedWorkerAdapter"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        u(function() {
            return n.call(null, e)
        })
    }

    function s(e) {
        u(function() {
            return e
        })
    }

    function u(e) {
        o("CurrentSharedWorker").onInitComplete(function() {
            var t = e();
            if (typeof t == "function" || t !== null) try {
                t(new(o("CurrentSharedWorkerAdapter")).CurrentSharedWorkerAdapter)
            } catch (e) {}
        })
    }
    l.start = e, l.startServerJS = s
}), 98)