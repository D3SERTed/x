__d("PolarisEventLoop", ["PolarisBatchDOM", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
            function e(e, t) {
                this.canceled = !1, this.$1 = e, this.nativeId = t
            }
            var t = e.prototype;
            return t.runOnFlush = function() {
                var e = this;
                o("PolarisBatchDOM").mutate(function() {
                    e.canceled || e.$1()
                })
            }, e
        })(),
        u = (function() {
            function t() {
                this.counter = 1, this.subscriptions = new Map
            }
            var r = t.prototype;
            return r.setTimeout = function(t, n) {
                return this.$1(window.setTimeout, t, n)
            }, r.setInterval = function(t, n) {
                return this.$1(window.setInterval, t, n)
            }, r.$1 = function(t, n, r) {
                var e = t(function() {
                        return o.runOnFlush()
                    }, r),
                    o = new s(n, e),
                    a = this.counter++;
                return this.subscriptions.set(a, o), a
            }, r.clearTimeout = function(t) {
                if (t != null) {
                    var e = this.subscriptions.get(t);
                    e != null && (e.canceled = !0, window.clearTimeout(e.nativeId)), this.subscriptions.delete(t)
                }
            }, r.clearInterval = function(t) {
                this.clearTimeout(t)
            }, r.wait = function(r) {
                var t = this;
                return new(e || (e = n("Promise")))(function(e) {
                    t.setTimeout(e, r)
                })
            }, t
        })(),
        c = new u,
        d = c;
    l.default = d
}), 98)