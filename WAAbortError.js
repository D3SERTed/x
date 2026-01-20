__d("WAAbortError", ["WACustomError"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function(e) {
            function t() {
                return e.apply(this, arguments) || this
            }
            return babelHelpers.inheritsLoose(t, e), t
        })(o("WACustomError").customError("AbortError")),
        s = "AbortError";

    function u(e) {
        return function(t) {
            if (t.name === s) return e(t);
            throw t
        }
    }
    l.AbortError = e, l.ABORT_ERROR = s, l.catchAbort = u
}), 98)