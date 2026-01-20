__d("CurrentSharedWorkerAdapter", ["CurrentSharedWorker", "FBLogger"], (function(t, n, r, o, a, i, l) {
    var e = (function() {
        function e() {}
        var t = e.prototype;
        return t.addEventListener = function(t, n, a) {
            switch (t) {
                case "message":
                    o("CurrentSharedWorker").setMessageHandler(function(e) {
                        return n({
                            data: e
                        })
                    });
                    break;
                case "error":
                    break;
                default:
                    r("FBLogger")("worker").mustfix("Unexpected message type %", t)
            }
        }, t.removeEventListener = function(t, n, a) {
            switch (t) {
                case "message":
                    o("CurrentSharedWorker").setMessageHandler(null);
                    break;
                case "error":
                    break;
                default:
                    r("FBLogger")("worker").mustfix("Unexpected message type %", t)
            }
        }, t.postMessage = function(t, n) {
            o("CurrentSharedWorker").postMessage(t, n)
        }, t.close = function() {}, e
    })();
    l.CurrentSharedWorkerAdapter = e
}), 98)