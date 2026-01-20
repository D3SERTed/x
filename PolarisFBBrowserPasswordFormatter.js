__d("PolarisFBBrowserPasswordFormatter", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = "#PWD_INSTAGRAM_BROWSER",
        l = Object.freeze({
            FALLBACK_ENCRYPT: "9",
            PLAINTEXT: "0",
            ROTATED_ENCRYPT: "6"
        });

    function s(t, n, r) {
        return [e, r, n, t].join(":")
    }
    i.PWD_ENC_TAG_BROWSER = e, i.formatType = l, i.formatPassword = s
}), 66)