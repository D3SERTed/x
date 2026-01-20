__d("DGWRequestStreamDeferredClient", ["Promise", "nullthrows", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
            function t() {
                this.$1 = null
            }
            var o = t.prototype;
            return o.createStream = function(t, n, o, a, i) {
                return this.$2(), r("nullthrows")(this.$1).then(function(e) {
                    return e.createStream(t, n, o, a, i)
                })
            }, o.$2 = function() {
                this.$1 == null && (this.$1 = new(e || (e = n("Promise")))(function(e) {
                    r("requireDeferred")("DGWRequestStreamClient").__setRef("DGWRequestStreamDeferredClient").onReady(function(t) {
                        e(new t)
                    })
                }))
            }, t
        })(),
        u = new s;
    l.default = u
}), 98)