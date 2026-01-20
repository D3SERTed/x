__d("oz-player/networks/OzStreamingTaskStateManager", ["Promise", "oz-player/networks/OzStreamingTask", "oz-player/networks/OzStreamingTaskQueueProvider", "oz-player/networks/getOzBandwidthEstimatorPipeThroughReporter", "oz-player/shims/OzSubscriptionsHandler"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
        function t(e) {
            var t = this;
            this.$3 = new(r("oz-player/shims/OzSubscriptionsHandler")), this.$4 = 0, this.$9 = !1, this.$10 = null;
            var n = e.mimeType,
                a = e.priorityCalculator,
                i = e.loggerProvider,
                l = e.setCustomFetchStreamLoggingAttributes,
                s = e.config,
                u = e.bandwidthEstimator;
            this.$5 = n, this.$1 = a, this.$6 = o("oz-player/networks/OzStreamingTaskQueueProvider").getQueue(this.$5), this.$7 = i, this.$8 = s, this.$11 = u != null ? u : null, this.$10 = l, this.$3.addSubscriptions(this.$1.addListener("state_changed", function(e, n) {
                t.$12(e, n), t.$2 && t.$6.updatePriority(t.$2, t.$4)
            }))
        }
        var a = t.prototype;
        return a.$13 = function() {
            var e = [];
            return e.push(r("oz-player/networks/getOzBandwidthEstimatorPipeThroughReporter")(this.$5, this.$11)), e
        }, a.startStreamDeferred = function(t) {
            var e = t.debugName,
                n = t.segments,
                r = t.networkManager,
                o = t.segmentsLoggerProvider,
                a = t.mediaStreamType,
                i = t.dataAppendedCallback,
                l = t.dataAppendedErrorCallback,
                s = this.$14(o),
                u = this.$13(),
                c;
            n.length > 0 ? c = r.createPausableStream({
                debugName: e,
                segments: n,
                pipeThroughRangeStreamProviders: u,
                loggerProvider: o,
                mediaStreamType: a,
                dataAppendedCallback: i,
                dataAppendedErrorCallback: l
            }) : c = null, this.$9 = !0;
            var d = s.addStreamDeferred(c, o);
            return {
                genStream: d.genStream,
                cancel: d.cancel,
                getStatusChangePromise: this.$15(d.getStatusChangePromise)
            }
        }, a.$14 = function(t) {
            var e = this.$2;
            return this.$12(this.$1.compute(), "start_stream"), !e || e.isCancelled() ? (e = this.$2 = new(r("oz-player/networks/OzStreamingTask"))(this.$8, t, this.$10), this.$6.enqueue(e, this.$4)) : this.$6.updatePriority(e, this.$4), e
        }, a.$15 = function(r) {
            var t = this;
            return function() {
                return r().then(function(e) {
                    return t.$16(), e
                }).catch(function(r) {
                    return t.$16(), (e || (e = n("Promise"))).reject(r)
                })
            }
        }, a.finishTaskIfNoOngoingStream = function() {
            this.$9 || this.$17()
        }, a.destroy = function() {
            this.$3.release();
            var e = this.$2;
            this.$2 = null, e && this.$6.remove(e)
        }, a.$16 = function() {
            this.$9 = !1, this.$12(this.$1.compute(), "end_stream"), this.$4 < o("oz-player/networks/OzStreamingTaskQueueProvider").OZ_QUEUE_MAX_PRIORITY && this.$17()
        }, a.$17 = function() {
            this.$2 && (this.$2.finish(), this.$2 = null)
        }, a.$12 = function(t, n) {
            t !== this.$4 && (this.$4 = t, this.$7 && this.$7.getOperationLogger("priority_changed").setPriorityFloat(this.$4).setInitiator(n).log())
        }, t
    })();
    l.default = s
}), 98)