__d("usePolarisLoggedOutPostIntentTapBehavior", ["PolarisConfig", "PolarisUA", "react", "react-compiler-runtime", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u() {
        var e = o("react-compiler-runtime").c(2),
            t = r("usePolarisPageID")(),
            n;
        return e[0] !== t ? (n = function(n) {
            return t !== "postPage" || !o("PolarisUA").isMobile() && !o("PolarisUA").isIpad() || !o("PolarisConfig").isLoggedOutUser() ? null : n != null && n === "starter_pack_page" ? "open_dialog" : "open_app"
        }, e[0] = t, e[1] = n) : n = e[1], n
    }
    l.usePolarisLoggedOutPostIntentTapBehavior = u
}), 98)