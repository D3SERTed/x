__d("usePolarisRouteConfig", ["FBLogger", "react-compiler-runtime", "useCurrentRoute", "useGetPageIDFromCometRouterState.react"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = o("react-compiler-runtime").c(5),
            n = r("useCurrentRoute")(),
            a = r("useGetPageIDFromCometRouterState.react")(),
            i = n == null ? void 0 : n.polarisRouteConfig;
        if (i == null && e == null)
            if (a != null) {
                var l;
                return t[0] !== a ? (l = {
                    pageID: a
                }, t[0] = a, t[1] = l) : l = t[1], l
            } else r("FBLogger")("ig_web").mustfix("route config was null");
        var s;
        if (t[2] !== i || t[3] !== e) {
            var u;
            s = (u = i != null ? i : e) != null ? u : {
                pageID: "DO_NOT_USE"
            }, t[2] = i, t[3] = e, t[4] = s
        } else s = t[4];
        return s
    }
    l.default = e
}), 98)