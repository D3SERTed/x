__d("PolarisRTLUtils", ["Locale"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        if (e == null) return null;
        var t = o("Locale").isRTL();
        switch (e) {
            case "left":
                return t ? "next" : "previous";
            case "right":
                return t ? "previous" : "next"
        }
    }
    l.swipeDirectionToHScrollDirection = e
}), 98)