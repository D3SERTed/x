__d("DGWPinger", ["DGWLoggingContext"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e(e, t, n) {
            this.$1 = e, this.$4 = t, this.$5 = n, this.$3 = !1
        }
        var t = e.prototype;
        return t.$6 = function() {
            var e = this;
            if (this.$3) {
                var t;
                (t = o("DGWLoggingContext")).DGWLoggingContext.bumpODSKey(t.DGWLoggingComponent.PINGER, "timeout_fired.reset"), this.$3 = !1, this.$4(), t.DGWLoggingContext.bumpODSKey(t.DGWLoggingComponent.PINGER, "timeout.newtimeout"), this.$2 = window.setTimeout(function() {
                    e.$6()
                }, this.$1)
            } else o("DGWLoggingContext").DGWLoggingContext.bumpODSKey(o("DGWLoggingContext").DGWLoggingComponent.PINGER, "timeout_fired.disconnect"), this.$5()
        }, t.reset = function() {
            var e = this;
            this.$3 = !0, this.$2 && (o("DGWLoggingContext").DGWLoggingContext.bumpODSKey(o("DGWLoggingContext").DGWLoggingComponent.PINGER, "reset"), window.clearTimeout(this.$2), this.$2 = null), this.$1 > 0 && (o("DGWLoggingContext").DGWLoggingContext.bumpODSKey(o("DGWLoggingContext").DGWLoggingComponent.PINGER, "reset.newtimeout"), this.$2 = window.setTimeout(function() {
                e.$6()
            }, this.$1))
        }, t.cancel = function() {
            this.$2 && (o("DGWLoggingContext").DGWLoggingContext.bumpODSKey(o("DGWLoggingContext").DGWLoggingComponent.PINGER, "canceled"), window.clearTimeout(this.$2), this.$2 = null)
        }, e
    })();
    l.DGWPinger = e
}), 98)