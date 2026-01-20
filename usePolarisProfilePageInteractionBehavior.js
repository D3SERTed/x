__d("usePolarisProfilePageInteractionBehavior", ["PolarisRoutePropUtils", "qex", "react", "react-compiler-runtime", "useCheckPreconditionsForPolarisProfilePageInteractionQE", "usePolarisDynamicIpadUpsell"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext;

    function d(e, t) {
        return t === !0 ? "open_app" : e
    }

    function m() {
        var e = o("react-compiler-runtime").c(4),
            t = o("useCheckPreconditionsForPolarisProfilePageInteractionQE").useCheckPreconditionsForPolarisProfilePageInteractionQE(),
            n = o("usePolarisDynamicIpadUpsell").usePolarNewIpadUpsellExperience(),
            a = c(o("PolarisRoutePropUtils").PolarisRoutePropContext),
            i;
        return e[0] !== t || e[1] !== n || e[2] !== (a == null ? void 0 : a.routePropQE) ? (i = function(o) {
            var e = o === "profile_post" || o === "profile_reel",
                i = r("qex")._("4989") === !0,
                l = (a == null ? void 0 : a.routePropQE.getBool("shouldOpenAppOnTap")) && !i,
                s = e && !i ? null : "open_dialog";
            return t ? n ? "open_app" : d(s, l) : s
        }, e[0] = t, e[1] = n, e[2] = a == null ? void 0 : a.routePropQE, e[3] = i) : i = e[3], a == null || a.routePropQE, i
    }
    l.usePolarisProfilePageInteractionBehavior = m
}), 98)