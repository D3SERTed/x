__d("replaceURL", ["ConstUriUtils", "QueryParamHelpers"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n = o("QueryParamHelpers").addInPersistentQueryParams(o("ConstUriUtils").getUri(e));
        window.history.replaceState(window.history.state, null, (t = n == null ? void 0 : n.toString()) != null ? t : e)
    }
    l.default = e
}), 98)