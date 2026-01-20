__d("WAWasmModuleCache", ["WAPromiseManagement", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = t.fetch,
        s = new Map,
        u = o("WAPromiseManagement").cacheWhilePending(function(e) {
            return e
        }, (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                var t = s.get(e);
                if (t != null) return t;
                var n = yield c(e);
                return s.set(e, n), n
            });
            return function(t) {
                return e.apply(this, arguments)
            }
        })());

    function c(e) {
        return d.apply(this, arguments)
    }

    function d() {
        return d = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
            var n = e(t);
            if (typeof WebAssembly.compileStreaming == "function") return WebAssembly.compileStreaming(n);
            var r = yield n;
            return WebAssembly.compile(yield r.arrayBuffer())
        }), d.apply(this, arguments)
    }
    l.loadWasmModule = u
}), 98)