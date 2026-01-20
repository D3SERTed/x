__d("PolarisMobileNav.react", ["cx", "PolarisAutoplayViewpointManager.react", "PolarisIsLoggedIn", "PolarisMobileNavLoggedOut.react", "PolarisNavigationActions", "PolarisReactRedux.react", "PolarisViewpointReact.react", "cr:4347", "react", "react-compiler-runtime", "useCurrentRoute", "useHasLoggedOutMobileBottomNav", "usePolarisPageID", "usePolarisSelector", "useShouldShowLoggedOutCallToAction"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useCallback,
        d = {
            tap_point: "topnav-link"
        };

    function m() {
        var e, t, n = r("useCurrentRoute")();
        return (e = n == null || (t = n.rootView) == null || (t = t.props) == null ? void 0 : t.use_dark_navbar) != null ? e : !1
    }

    function p() {
        var e = o("react-compiler-runtime").c(14),
            t = o("PolarisReactRedux.react").useDispatch(),
            a = r("usePolarisPageID")(),
            i = r("useHasLoggedOutMobileBottomNav")(),
            l = m(),
            s = r("usePolarisSelector")(_),
            c = r("useShouldShowLoggedOutCallToAction")(),
            p;
        e[0] !== t ? (p = function(n) {
            t(o("PolarisNavigationActions").setNavSelection(n))
        }, e[0] = t, e[1] = p) : p = e[1];
        var f = p;
        if (o("PolarisIsLoggedIn").isLoggedIn()) return null;
        var g;
        e[2] !== l || e[3] !== s || e[4] !== f || e[5] !== i ? (g = i && u.jsxs("div", {
            className: "xstkc06 x178q6ik",
            children: [u.jsx(o("PolarisViewpointReact.react").ViewpointClipRegion, {
                bottom: 0,
                height: 44,
                id: "mobileNav"
            }), u.jsx(o("PolarisAutoplayViewpointManager.react").AutoplayViewpointClipRegion, {
                bottom: 0,
                height: 44,
                id: "mobileNav"
            }), u.jsx("div", {
                className: "_abpb" + (l ? " _aqnl" : ""),
                children: u.jsx("div", {
                    className: "_abpd",
                    children: u.jsx(o("PolarisMobileNavLoggedOut.react").MobileNavLoggedOut, {
                        color: l === !0 ? "web-always-white" : void 0,
                        navSelection: s,
                        onNavClick: f,
                        productAttribution: d
                    })
                })
            })]
        }), e[2] = l, e[3] = s, e[4] = f, e[5] = i, e[6] = g) : g = e[6];
        var h;
        e[7] !== a || e[8] !== c || e[9] !== i ? (h = !c && a !== "reelsTab" && n("cr:4347") != null && u.jsx(n("cr:4347"), {
            shouldHideBottomNavBar: !i
        }), e[7] = a, e[8] = c, e[9] = i, e[10] = h) : h = e[10];
        var y;
        return e[11] !== g || e[12] !== h ? (y = u.jsxs(u.Fragment, {
            children: [g, h]
        }), e[11] = g, e[12] = h, e[13] = y) : y = e[13], y
    }

    function _(e) {
        return e.navigation.navSelection
    }
    l.default = p
}), 98)