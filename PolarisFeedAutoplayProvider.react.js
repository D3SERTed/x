__d("PolarisFeedAutoplayProvider.react", ["PolarisAutoplayContextProvider.react", "PolarisAutoplayViewpointManager.react", "VideoAutoplayLocalScopeProvider.react", "react", "react-compiler-runtime", "usePolarisFeedAutoplayRules"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.children,
            a = r("usePolarisFeedAutoplayRules")(),
            i;
        return t[0] !== n || t[1] !== a ? (i = s.jsx(r("VideoAutoplayLocalScopeProvider.react"), {
            autoplayLocalRules: a,
            noPauseOnBlurOrFocus: !0,
            children: n
        }), t[0] = n, t[1] = a, t[2] = i) : i = t[2], i
    }

    function c(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.children,
            a;
        return t[0] !== n ? (a = s.jsx(r("PolarisAutoplayContextProvider.react"), {
            children: s.jsx(o("PolarisAutoplayViewpointManager.react").AutoplayViewpointProvider, {
                children: s.jsx(u, {
                    children: n
                })
            })
        }), t[0] = n, t[1] = a) : a = t[1], a
    }
    l.default = c
}), 98)