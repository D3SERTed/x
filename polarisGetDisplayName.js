__d("polarisGetDisplayName", ["isStringNullOrEmpty"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t;
        return r("isStringNullOrEmpty")(e.displayName) ? (t = e.name) != null ? t : "Component" : e.displayName
    }
    l.default = e
}), 98)