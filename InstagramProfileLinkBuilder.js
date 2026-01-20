__d("InstagramProfileLinkBuilder", ["BarcelonaLinkBuilder", "THXBarcelonaProfileControllerRouteBuilder", "XPolarisProfileControllerRouteBuilder", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "https",
        s = "www.instagram.com";

    function u(e, t) {
        var n, a = r("nullthrows")((n = r("THXBarcelonaProfileControllerRouteBuilder").buildUri({
            vanity: "@" + e,
            xmt: t != null ? t : void 0
        })) == null ? void 0 : n.stripTrailingSlash()).toString();
        return o("BarcelonaLinkBuilder").getAbsoluteBarcelonaURL(a).toString()
    }

    function c(t) {
        var n, o = (n = r("XPolarisProfileControllerRouteBuilder").buildUri({
            username: t
        }).setDomain(s)) == null ? void 0 : n.setProtocol(e);
        return r("nullthrows")(o, "Failed to build instagram absolute profile URL").toString()
    }
    l.buildThreadsProfileAbsoluteURL = u, l.buildInstagramProfileAbsoluteURL = c
}), 98)