__d("cometRouterSubdomainUtils", ["ConstUriUtils", "goForceFullPageRedirectTo"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        if (e != null) {
            var a = o("ConstUriUtils").getUri(t.url);
            a = a && a.setSecure(!0), a = a && a.setDomain(e.getDomain());
            var i = a && a.setSubDomain(n);
            i != null && r("goForceFullPageRedirectTo")(i.toString())
        }
    }

    function s(t) {
        var n, r = o("ConstUriUtils").getUri(window.location.href),
            a = (n = r && r.getSubdomain()) != null ? n : "";
        t.useSecureSubdomain === !0 && a !== "secure" ? e(r, t, "secure") : t.useSecureSubdomain !== !0 && a === "secure" && e(r, t, "www")
    }
    l.checkSubdomainMismatch = s
}), 98)