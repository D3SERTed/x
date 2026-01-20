__d("MAWTimedBridge", ["MAWBridgeLoggingUtils", "MAWMaybeWithTimeout", "MAWWaitForBackendSetup", "MAWWebWorkerSingleton", "WALogger"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 17e4;

    function u(t, n, r, a, i) {
        return i === void 0 && (i = s), o("MAWWaitForBackendSetup").waitForBackendSetup(r).then(function() {
            return o("MAWMaybeWithTimeout").maybeWithTimeout(t(), i, function() {
                return o("MAWWebWorkerSingleton").getWorkerHealthStatus().then(function(t) {
                    throw o("MAWBridgeLoggingUtils").routeTimeoutFail(n, r, a, t), o("WALogger").COUNT(e || (e = babelHelpers.taggedTemplateLiteralLoose(["route.", ""])), r).tags("bridge_timeout"), new c("Bridge route " + r + " timed out, WorkerHealthStatus: " + t.tag)
                })
            }, r)
        })
    }
    var c = (function(e) {
        function t(t) {
            var n;
            return n = e.call(this, t) || this, n.name = "BridgeTimeoutError", n.message = t, n
        }
        return babelHelpers.inheritsLoose(t, e), t
    })(babelHelpers.wrapNativeSuper(Error));
    l.DEFAULT_MAW_BRIDGE_TIMEOUT_MS = s, l.bridgeTimeout = u, l.MAWBridgeTimeoutError = c
}), 98)