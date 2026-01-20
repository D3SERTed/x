__d("PolarisSentryFeedbackDispatcher", ["FBLogger", "PolarisSentryFeedbackActions"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e(e) {
            this.shouldDispatch = !0, this.store = e
        }
        e.getInstance = function() {
            if (!e.$1) throw r("FBLogger")("PolarisSentryFeedback").mustfixThrow("PolarisSentryFeedbackDispatcher used before it was initialized");
            return e.$1
        }, e.initialize = function(n) {
            return e.$1 = new e(n), e.$1
        };
        var t = e.prototype;
        return t.allowDispatch = function() {
            this.shouldDispatch = !0
        }, t.dismissSentryFeedback = function() {
            this.store.dispatch(o("PolarisSentryFeedbackActions").dismissSentryFeedback())
        }, t.dispatchSentryFeedbackResponse = function(t) {
            this.shouldDispatch && (this.shouldDispatch = !1, this.store.dispatch(o("PolarisSentryFeedbackActions").buildSentryFeedbackAction(t)))
        }, e
    })();
    e.$1 = null, l.default = e
}), 98)