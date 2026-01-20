__d("stream-utils", ["stream-helpers"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = n("stream-helpers").AssertionError;
    i.rethrowAssertionErrorRejection = function(t) {
        t && t.constructor === e && setTimeout(function() {
            throw t
        }, 0)
    }
}), null)