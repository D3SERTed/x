__d("ReactFiberErrorDialogWWW", ["ErrorNormalizeUtils", "ErrorPubSub", "LogHistory", "getErrorSafe"], (function(t, n, r, o, a, i) {
    "use strict";
    var e;

    function l(t) {
        var r = t.componentStack,
            o = t.errorBoundary,
            a = n("getErrorSafe")(t.error);
        if (a.componentStack = t.componentStack, a.loggingSource = "REACT_FIBER", o != null && o.suppressReactDefaultErrorLoggingIUnderstandThisWillMakeBugsHarderToFindAndFix) return !1;
        var i = n("LogHistory").getInstance("react_fiber_error_logger");
        i.error("capturedError", JSON.stringify({
            componentStack: r,
            error: {
                name: a.name,
                message: a.message,
                stack: a.stack
            }
        }));
        var l = n("ErrorNormalizeUtils").normalizeError(a);
        return (e || (e = n("ErrorPubSub"))).reportNormalizedError(l), !1
    }
    a.exports = {
        showErrorDialog: l
    }
}), null)