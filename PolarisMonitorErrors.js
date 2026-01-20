__d("PolarisMonitorErrors", ["FBLogger", "fb-error"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = !1;

    function s(e) {
        var t = new(r("fb-error")).ErrorMetadata;
        return typeof e.url == "string" && t.addEntry("IG_WEB", "ERROR_URL", c(e.url)), typeof e.statusCode == "number" && t.addEntry("IG_WEB", "ERROR_CODE", String(e.statusCode)), typeof e.jsonFirstChars == "string" && t.addEntry("IG_WEB", "JSON_FIRST_CHARS", e.jsonFirstChars), t
    }

    function u() {
        e = !0;
        var t = window.__bufferedErrors;
        if (t && t.length)
            for (var n of t) "message" in n || r("FBLogger")("ig_web").catching(n.error);
        delete window.__bufferedErrors
    }

    function c(e) {
        return e.replace(":", "%RESEREVED%")
    }

    function d(e) {
        return e.replace("%RESEREVED%", ":")
    }
    l.createErrorMetadata = s, l.monitorErrors = u
}), 98)