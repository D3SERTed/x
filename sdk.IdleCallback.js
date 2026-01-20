__d("sdk.IdleCallback", ["IdleCallbackImplementation", "sdk.feature"], function(e, t, n, r, o, a, i) {
    "use strict";
    e = (function() {
        function e(e, t, r) {
            r === void 0 && (r = n("sdk.feature")("idle_callback_wait_time_ms", 2e3)), this.$1 = r, this.$3 = t, this.$2 = e
        }
        var t = e.prototype;
        return t.start = function() {
            var e = this;
            if (this.$1 === 0 || isNaN(this.$1) || this.$2 === 0 || isNaN(this.$2)) return this.$3(), null;
            var t = Date.now(),
                n = this.isBrowserCompatible() ? window.requestIdleCallback : r("IdleCallbackImplementation").requestIdleCallback,
                o = 0,
                a = 0,
                i = function r(i) {
                    if (o > e.$1) {
                        e.$3();
                        return
                    }
                    var l = Date.now();
                    if (l - t > e.$2) {
                        e.$3();
                        return
                    }
                    l = i.timeRemaining(), o += l >= 49 && a >= 49 ? l : 0, a = l, n(r)
                };
            return n(i)
        }, t.isBrowserCompatible = function() {
            return typeof window == "undefined" ? !1 : typeof window.requestIdleCallback == "function"
        }, e
    })(), i.default = e
}, 98)