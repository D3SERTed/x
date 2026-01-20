__d("normalizeCometRouterConstUri", ["CometUrlTransformsConfig", "ConstUriUtils", "isCometRouterUrl", "memoizeStringOnly"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("memoizeStringOnly")(function(e) {
        if (!r("isCometRouterUrl")(e)) return e;
        var t = o("ConstUriUtils").getUri(e);
        t != null && (t = t.getUnqualifiedUri());
        var n = r("CometUrlTransformsConfig").should_remove_trailing_slash;
        return t != null && n && (t = t.stripTrailingSlash()), t != null && !t.getPath().startsWith("/") && (t = t.setPath("/" + t.getPath())), t != null ? t.toString() : e
    });
    l.default = e
}), 98)