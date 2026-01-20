__d("LoadingStateTracker", ["IteratableElementWeakMap", "IteratableElementWeakSet", "VisibilityAPI", "VisualCompletionUtil", "WebAPIs", "performanceNow"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
        function t(e) {
            var t = this;
            this.$1 = new(r("IteratableElementWeakMap")), this.loadingStateObserver = null, this.$2 = [], this.pendingLoadingElements = new(r("IteratableElementWeakMap")), this.visibleLoadingElements = new(r("IteratableElementWeakSet")), this.$4 = 0, this.loadingStateObserverCallback = function(e) {
                Array.from(e).forEach(function(e) {
                    o("WebAPIs").intersectionObserverEntryIsVisible(e) ? (t.loadingElementAdded(e.target), t.$3.logLoadingElementStart(e.target, e.boundingClientRect, e.time), t.visibleLoadingElements.add(e.target), t.$3.addFirstMarkerPoint("loadingState_start", e.time), t.$3.addFirstMarkerPoint("firstPaint", e.time, {
                        mutationType: "loadingState"
                    })) : t.loadingElementRemoved(e.target)
                })
            }, this.$3 = e, o("WebAPIs").IntersectionObserver && (this.loadingStateObserver = new(o("WebAPIs")).IntersectionObserver(this.loadingStateObserverCallback))
        }
        var n = t.prototype;
        return n.loadingElementRemoved = function(n) {
            var t = this.pendingLoadingElements.get(n);
            if (t != null) {
                var o = this.$3.stateLog.get(t);
                o != null && (o[1] = (e || (e = r("performanceNow")))()), this.$3.logLoadingElementEnd(n, (e || (e = r("performanceNow")))()), this.pendingLoadingElements.delete(n), this.visibleLoadingElements.has(n) && (this.visibleLoadingElements.delete(n), this.$3.addMarkerPoint("loadingState_end", (e || (e = r("performanceNow")))())), this.$3.attemptMeasurementFromLoadingStateTracker()
            }
        }, n.loadingElementAdded = function(n) {
            if (!this.$3.reported) {
                var t = "loadingState_" + this.$4++;
                this.pendingLoadingElements.set(n, t), this.$3.stateLog.set(t, [(e || (e = r("performanceNow")))(), -1])
            }
        }, n.waitLoadingState = function(t) {
            var e = this;
            if (this.$3.reported) return function() {};
            var n = this.$1.get(t);
            if (n) return function() {
                n(), e.loadingElementRemoved(t)
            };
            if (o("VisualCompletionUtil").shouldIgnoreMutation(t, this.$3)) return function() {};
            if (this.$3.config.bypass_detached_element === !0 && t.isConnected === !1) return function() {};
            this.loadingStateObserver && this.loadingStateObserver.observe(t), (o("VisibilityAPI").canUseVisibilityAPI && !o("VisibilityAPI").isVisibilityHidden() || o("VisualCompletionUtil").isInAboveTheFold(t, this.$3)) && this.loadingElementAdded(t);
            var r = function() {
                e.loadingStateObserver && e.loadingStateObserver.unobserve(t), e.$1.delete(t)
            };
            return this.$1.set(t, r),
                function() {
                    r(), e.loadingElementRemoved(t)
                }
        }, n.hasLoadingStateUnmountCallback = function(t) {
            return this.$1.has(t)
        }, n.forEachLoadingStateUnmountCallback = function(t) {
            this.$1.forEach(t)
        }, n.clearLoadingStateUnmountCallbacks = function() {
            this.$1.clear()
        }, n.addTailLoadLoadingStateObserver = function(t) {
            this.$2.push(t)
        }, n.disconnectTailLoadLoadingStateObservers = function() {
            this.$2.forEach(function(e) {
                e && e.disconnect()
            })
        }, n.disconnect = function() {
            this.loadingStateObserver && this.loadingStateObserver.disconnect()
        }, t
    })();
    l.default = s
}), 98)