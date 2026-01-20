__d("cometOutdatedBrowserUtils", ["UserAgent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        Chrome: 86,
        "Edge (Chromium Based)": 86,
        "Edge PWA (Chromium Based)": 86,
        Firefox: 115,
        "Mobile Safari": 15,
        Opera: 72,
        Safari: 15
    };

    function s(t) {
        for (var n of Object.entries(t != null ? t : e)) {
            var o = n[0],
                a = n[1];
            if (r("UserAgent").isBrowser(o + " < " + a)) return !0
        }
        return !1
    }
    l.isBrowserSoftUnsupported = s
}), 98)