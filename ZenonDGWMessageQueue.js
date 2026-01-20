__d("ZenonDGWMessageQueue", ["Promise", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = (function() {
        function t() {
            this.$1 = new Map
        }
        var r = t.prototype;
        return r.enqueue = function(t) {
            this.$1.has(t.messageId) || this.$1.set(t.messageId, t)
        }, r.dequeue = function(t) {
            this.$1.delete(t)
        }, r.sendAllWith = (function() {
            var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
                this.$2(), yield(e || (e = n("Promise"))).allSettled(this.$1.values().map((function() {
                    var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                        e.succeeded = yield t.send(e.data, e.timeoutInMs)
                    });
                    return function(t) {
                        return e.apply(this, arguments)
                    }
                })()))
            });

            function r(e) {
                return t.apply(this, arguments)
            }
            return r
        })(), r.$2 = function() {
            var e = this,
                t = Array.from(this.$1.values()).filter(function(t) {
                    return !e.$3(t)
                }).map(function(e) {
                    return e.messageId
                });
            t.forEach(function(t) {
                return e.$1.delete(t)
            })
        }, r.$3 = function(t) {
            var e = Date.now(),
                n = t.expiryTime,
                r = n != null && e > n;
            return !r && !t.succeeded
        }, t
    })();
    i.default = l
}), 66)