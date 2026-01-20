__d("PolarisLoggedOutLoginButton.react", ["IGDSButton.react", "IGDSTextVariants.react", "PolarisFastLink.react", "PolarisLoggedOutUpsellExposureV2", "react", "react-compiler-runtime", "usePolarisLoginAction"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(19),
            n = e.color,
            a = e.ctaTypeV2,
            i = e.fullWidth,
            l = e.loginReturnPath,
            u = e.loginSource,
            c = e.shouldPreloadLink,
            d = e.variant,
            m = e.xstyle,
            p = n === void 0 ? "primaryButton" : n,
            _ = c === void 0 ? !1 : c,
            f = d === void 0 ? "primary" : d,
            g;
        t[0] !== a || t[1] !== l || t[2] !== u ? (g = {
            ctaTypeV2: a,
            loginReturnPath: l,
            loginSource: u
        }, t[0] = a, t[1] = l, t[2] = u, t[3] = g) : g = t[3];
        var h = r("usePolarisLoginAction")(g),
            y = h[0],
            C = h[1],
            b = _ || r("PolarisLoggedOutUpsellExposureV2").xplatform.enable_faster_nav_for_cta;
        switch (f) {
            case "primary_link": {
                var v;
                t[4] !== p || t[5] !== y ? (v = s.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                    color: p,
                    textAlign: "center",
                    children: y
                }), t[4] = p, t[5] = y, t[6] = v) : v = t[6];
                var S;
                return t[7] !== C || t[8] !== b || t[9] !== v || t[10] !== m ? (S = s.jsx(r("PolarisFastLink.react"), {
                    "data-testid": void 0,
                    display: "inline",
                    onClick: C,
                    prefetchQueriesOnMount_I_KNOW_WHAT_IM_DOING: b,
                    preloadCodeOnMount: b,
                    xstyle: m,
                    children: v
                }), t[7] = C, t[8] = b, t[9] = v, t[10] = m, t[11] = S) : S = t[11], S
            }
            default: {
                var R;
                return t[12] !== i || t[13] !== y || t[14] !== C || t[15] !== b || t[16] !== f || t[17] !== m ? (R = s.jsx(r("IGDSButton.react"), {
                    "data-testid": void 0,
                    display: "block",
                    fullWidth: i,
                    label: y,
                    onClick: C,
                    shouldPreloadLink: b,
                    variant: f,
                    xstyle: m
                }), t[12] = i, t[13] = y, t[14] = C, t[15] = b, t[16] = f, t[17] = m, t[18] = R) : R = t[18], R
            }
        }
    }
    l.default = u
}), 98)