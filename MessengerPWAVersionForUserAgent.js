__d("MessengerPWAVersionForUserAgent", ["isMessengerPWA"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e, t = r("isMessengerPWA")();
        if (t) {
            var n = (e = new URL(window.location.href).searchParams.get("__pwa")) != null ? e : "1.0.0";
            return n
        }
    }
    l.default = e
}), 98)