__d("isMWAppsSubdomainExperiment", ["ConstUriUtils", "isFacebookURI", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = o("ConstUriUtils").getUri(document.location.href);
        if (!t) return !1;
        var n = r("isFacebookURI")(t) && t.getSubdomain() === "apps";
        return n ? e ? r("qex")._("161") === !0 : r("qex")._("1244") === !0 : !1
    }
    l.default = e
}), 98)