__d("usePolarisMinimalContent", ["PolarisConfig", "PolarisUA", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e === void 0 ? !1 : e,
            n = r("usePolarisPageID")();
        return !!(o("PolarisConfig").isLoggedOutUser() && o("PolarisUA").isMobile() && !t && (n === "postPage" || n === "profilePage"))
    }
    l.usePolarisMinimalContent = e
}), 98)