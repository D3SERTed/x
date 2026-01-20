__d("PolarisLoggedOutUtils", ["PolarisIsLoggedIn", "PolarisUA", "PolarisWebStorage", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "loggedOutCTAIsShown",
        s = "1";

    function u() {
        if (r("PolarisWebStorage").isSessionStorageSupported()) {
            var t = r("PolarisWebStorage").getSessionStorage();
            if (t != null && t.getItem(e) === s) return !0
        }
        return !1
    }

    function c() {
        if (r("PolarisWebStorage").isSessionStorageSupported()) {
            var t = r("PolarisWebStorage").getSessionStorage();
            t != null && t.setItem(e, s)
        }
    }
    var d = ["businessCategoryPage", "postPage", "profilePage", "locationPage", "httpErrorPage", "LocationsDirectoryCityPage", "LocationsDirectoryCountryPage", "LocationsDirectoryLandingPage"],
        m = ["exploreLandingPage", "exploreTopicPage", "privatePostPage"];

    function p(e) {
        var t = o("react-compiler-runtime").c(2);
        if (o("PolarisIsLoggedIn").isLoggedIn()) return !1;
        if (e === "reelsTab" && !o("PolarisUA").isDesktop()) return !0;
        var n;
        return t[0] !== e ? (n = d.includes(e) || o("PolarisUA").isDesktop() === !0 && m.includes(e), t[0] = e, t[1] = n) : n = t[1], n
    }
    l.isLoggedOutCTADismissed = u, l.setLoggedOutCTADismissed = c, l.usePolarisNewLoggedOutCTA = p
}), 98)