__d("MWPlatformTaskSystem", ["LSPlatformRequestScheduler", "MWPlatformTaskUtils", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e(e, t) {
            var n = this;
            this.$1 = e, this.$2 = t, this.$3 = new(r("LSPlatformRequestScheduler")), this.$4 = o("MWPlatformTaskUtils").checkQueuesWhenPendingTaskTableUpdates(e, function(t) {
                var r = t.queueName,
                    o = t.transportKey;
                return n.$6(e, r, o, !1)
            }), this.$5 = o("MWPlatformTaskUtils").checkQueuesWhenPendingFireForgetTaskTableUpdates(e, function(t) {
                var r = t.queueName,
                    o = t.transportKey;
                return n.$6(e, r, o, !0)
            }), this.$7()
        }
        var t = e.prototype;
        return t.$6 = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, r) {
                yield this.$2.decideWhatToDoWithTask(e, t, n, r)
            });

            function t(t, n, r, o) {
                return e.apply(this, arguments)
            }
            return t
        })(), t.$7 = function() {
            var e = this;
            o("MWPlatformTaskUtils").checkAllPendingTasksForWork(this.$1, function(t) {
                var n = t.queueName;
                return e.$6(e.$1, n)
            })
        }, t.cleanup = function() {
            this.$4.forEach(function(e) {
                return e()
            }), this.$5.forEach(function(e) {
                return e()
            }), this.$2.cleanup()
        }, e
    })();
    l.default = e
}), 98)