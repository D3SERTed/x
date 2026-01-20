__d("PolarisMobileLandingPageLayoutWrapper.react", ["IGDSBox.react", "PolarisLanguageSwitcherMobileHeader.react", "PolarisMetaBranding.react", "PolarisQPConstants", "PolarisQPManagerDeferred.react", "react", "react-compiler-runtime", "usePolarisRouteConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e.children,
            a = e.hideBranding,
            i = e.hideLanguageSwitcher,
            l = a === void 0 ? !1 : a,
            u = i === void 0 ? !1 : i,
            c = r("usePolarisRouteConfig")(),
            d = c.hideFooter,
            m = d === void 0 ? !1 : d,
            p;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (p = s.jsx(r("PolarisQPManagerDeferred.react"), {
            slot: o("PolarisQPConstants").SLOTS.landing
        }), t[0] = p) : p = t[0];
        var _;
        t[1] !== u ? (_ = !u && s.jsx(r("PolarisLanguageSwitcherMobileHeader.react"), {}), t[1] = u, t[2] = _) : _ = t[2];
        var f;
        t[3] !== l || t[4] !== m ? (f = m && !l && s.jsx(r("IGDSBox.react"), {
            bottom: !0,
            direction: "row",
            justifyContent: "center",
            marginBottom: 17,
            position: "relative",
            children: s.jsx(r("PolarisMetaBranding.react"), {})
        }), t[3] = l, t[4] = m, t[5] = f) : f = t[5];
        var g;
        return t[6] !== n || t[7] !== _ || t[8] !== f ? (g = s.jsxs(s.Fragment, {
            children: [p, _, n, f]
        }), t[6] = n, t[7] = _, t[8] = f, t[9] = g) : g = t[9], g
    }
    l.default = u
}), 98)