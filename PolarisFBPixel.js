__d("PolarisFBPixel", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = [],
        l = null;

    function s(t) {
        if (window.fbq) e.forEach(function(e) {
            var t;
            (t = window).fbq.apply(t, e)
        }), e = [], l = null;
        else {
            var n = t * 2;
            l = window.setTimeout(function() {
                return s(n)
            }, n)
        }
    }

    function u(t, n, r) {
        if (e.push([t, n, r]), window.fbq) s(0);
        else if (!l) {
            var o = 10;
            l = window.setTimeout(function() {
                return s(o)
            }, o)
        }
    }

    function c(e, t) {
        u("track", e, t || {})
    }
    var d = "withFB";
    i.trackEvent = c, i.withFBFlag = d
}), 66)