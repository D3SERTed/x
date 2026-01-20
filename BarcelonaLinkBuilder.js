__d("BarcelonaLinkBuilder", ["ConstUriUtils", "err", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "https",
        s = "www.threads.com";

    function u(t) {
        var n;
        if (!t.startsWith("/")) throw r("err")('Expected path to start with a slash, but got "%s"', t);
        return r("nullthrows")((n = o("ConstUriUtils").getUri(t)) == null || (n = n.setDomain(s)) == null ? void 0 : n.setProtocol(e))
    }
    l.getAbsoluteBarcelonaURL = u
}), 98)