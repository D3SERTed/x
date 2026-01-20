__d("PolarisSearchSubpanel.react", ["CometErrorBoundary.react", "IGDSBox.react", "PolarisSearchContext.react", "cr:4474", "cr:6698", "cr:6707", "react", "react-compiler-runtime", "usePolarisAnalyticsContext"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = 4;

    function c(e) {
        var t = o("react-compiler-runtime").c(6),
            a = e.closeSubpanel,
            i = r("usePolarisAnalyticsContext")(),
            l;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = n("cr:6707") != null && n("cr:4474") != null && s.jsxs(r("IGDSBox.react"), {
            flex: "grow",
            position: "relative",
            children: [s.jsx(r("IGDSBox.react"), {
                marginEnd: u,
                marginStart: u,
                position: "relative",
                children: s.jsx(n("cr:4474"), {
                    isAutoFocused: !0,
                    useHistory: !1
                })
            }), s.jsx(n("cr:6707"), {
                analyticsContext: "",
                isDisplayedInPopup: !1
            })]
        }), t[0] = l) : l = t[0];
        var c;
        t[1] !== i ? (c = n("cr:6698") != null && s.jsx(r("IGDSBox.react"), {
            flex: "grow",
            position: "relative",
            children: s.jsx(r("CometErrorBoundary.react"), {
                type: "warn",
                children: s.jsx(n("cr:6698"), {
                    analyticsContext: i,
                    isAutoFocused: !0
                })
            })
        }), t[1] = i, t[2] = c) : c = t[2];
        var d;
        return t[3] !== a || t[4] !== c ? (d = s.jsxs(o("PolarisSearchContext.react").PolarisSearchContextProvider, {
            closeSearchSubpanel: a,
            placement: o("PolarisSearchContext.react").SearchPlacement.SidebarSearchPanel,
            children: [l, c]
        }), t[3] = a, t[4] = c, t[5] = d) : d = t[5], d
    }
    l.default = c
}), 98)