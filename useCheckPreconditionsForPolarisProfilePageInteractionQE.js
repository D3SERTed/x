__d("useCheckPreconditionsForPolarisProfilePageInteractionQE", ["PolarisConfig", "PolarisUA", "react-compiler-runtime", "usePolarisMinimalContent", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("react-compiler-runtime").c(3),
            t = r("usePolarisPageID")(),
            n = o("usePolarisMinimalContent").usePolarisMinimalContent(),
            a;
        return e[0] !== n || e[1] !== t ? (a = t === "profilePage" && (n && o("PolarisUA").isMobile() || o("PolarisUA").isIpad()) && o("PolarisConfig").isLoggedOutUser(), e[0] = n, e[1] = t, e[2] = a) : a = e[2], a
    }
    l.useCheckPreconditionsForPolarisProfilePageInteractionQE = e
}), 98)