__d("getLSMediaThreadPictureUrl", ["LSMediaUrlUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.threadPictureUrl,
            n = e.threadPictureUrlExpirationTimestampMs,
            r = e.threadPictureUrlFallback,
            a = n;
        return a != null && o("LSMediaUrlUtils").isTimestampExpired(a) ? r : t
    }
    l.default = e
}), 98)