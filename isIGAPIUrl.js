__d("isIGAPIUrl", ["IGServerUrls", "isRelativeURL"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.startsWith("//") ? !1 : r("isRelativeURL")(e) ? !0 : e.startsWith(o("IGServerUrls").API_WWW_INSTAGRAM + "/") || e.startsWith(o("IGServerUrls").API_INSTAGRAM_DO_NOT_USE_PERFORMANCE_HIT + "/api/")
    }
    l.default = e
}), 98)