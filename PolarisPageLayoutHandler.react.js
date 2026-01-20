__d("PolarisPageLayoutHandler.react", ["IGDSBox.react", "PolarisIsLoggedIn", "PolarisMobileNav.react", "PolarisNavigation.react", "PolarisNavigationLayoutContext", "PolarisNavigationSimple.react", "PolarisUA", "cr:4197", "gkx", "react", "react-compiler-runtime", "stylex", "usePolarisFeedShouldShowSidebar", "usePolarisIsSmallScreen", "useSimplifiedDesktopNav"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            desktopMainComponent: {
                marginInlineStart: "xvc5jky",
                width: "xh8yej3",
                "@media (max-width:767px)_flexGrow": "x10o80wk",
                "@media (max-width:767px)_maxHeight": "x14k21rp",
                $$css: !0
            },
            desktopMainComponentWithForceCollapsedNav: {
                "@media (min-width:768px)_width": "x1v4esvl",
                $$css: !0
            },
            desktopMainComponentWithoutRightRail: {
                "@media (min-width:1264px) and (max-width:1919px)_width": "x17snn68",
                "@media (min-width:1920px)_width": "x6osk4m",
                "@media (min-width:768px) and (max-width: 1263px)_width": "x1porb0y",
                $$css: !0
            },
            desktopMainComponentWithoutSidebarNavigation: {
                marginInlineStart: null,
                width: "xh8yej3",
                $$css: !0
            },
            mobileMainComponent: {
                marginBottom: "x8vgawa",
                $$css: !0
            },
            mobileSizingNavigation: {
                height: "xg7h5cd",
                width: "xh8yej3",
                zIndex: "xhtitgo",
                "@supports (padding: env(safe-area-inset-bottom, 0))_backgroundColor": "x6w1myc",
                "@supports (padding: env(safe-area-inset-bottom, 0))_paddingBottom": "x1jeouym",
                $$css: !0
            },
            navigation: {
                height: "x1dr59a3",
                width: "xeq5yr9",
                zIndex: "x1n327nk",
                $$css: !0
            }
        };

    function d(t) {
        var a = o("react-compiler-runtime").c(23),
            i = t.children,
            l = t.customBackgroundColor,
            s = r("usePolarisIsSmallScreen")(),
            d = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            m = d.collapseNav,
            p = d.hideBottomNavigation,
            _ = d.hideNavigation,
            f = r("usePolarisFeedShouldShowSidebar")(),
            g = r("useSimplifiedDesktopNav")(),
            h;
        a[0] !== _ ? (h = !_ && o("PolarisUA").isDesktop() && !o("PolarisIsLoggedIn").isLoggedIn(), a[0] = _, a[1] = h) : h = a[1];
        var y = h,
            C = s ? "column" : "row",
            b = y ? f ? 14 : 15 : void 0,
            v;
        a[2] === Symbol.for("react.memo_cache_sentinel") ? (v = n("cr:4197") && u.jsx(n("cr:4197"), {}), a[2] = v) : v = a[2];
        var S;
        a[3] !== s || a[4] !== l || a[5] !== p || a[6] !== _ || a[7] !== g ? (S = _ !== !0 && p !== !0 && u.jsx(r("IGDSBox.react"), {
            bottom: s,
            position: "fixed",
            top: !s,
            xstyle: [c.navigation, s && c.mobileSizingNavigation],
            children: g ? u.jsx(r("PolarisNavigationSimple.react"), {
                customBackgroundColor: l
            }) : r("gkx")("4150") ? u.jsx(r("PolarisNavigation.react"), {
                customBackgroundColor: o("PolarisUA").isDesktop() ? l : void 0
            }) : u.jsx(r("PolarisMobileNav.react"), {})
        }), a[3] = s, a[4] = l, a[5] = p, a[6] = _, a[7] = g, a[8] = S) : S = a[8];
        var R;
        a[9] !== m || a[10] !== y || a[11] !== p || a[12] !== _ || a[13] !== g ? (R = (e || (e = r("stylex"))).props(c.desktopMainComponent, _ || y || g ? c.desktopMainComponentWithoutSidebarNavigation : m ? c.desktopMainComponentWithForceCollapsedNav : c.desktopMainComponentWithoutRightRail, !_ && !p && c.mobileMainComponent), a[9] = m, a[10] = y, a[11] = p, a[12] = _, a[13] = g, a[14] = R) : R = a[14];
        var L;
        a[15] !== i || a[16] !== R ? (L = u.jsx("div", babelHelpers.extends({}, R, {
            children: i
        })), a[15] = i, a[16] = R, a[17] = L) : L = a[17];
        var E;
        return a[18] !== C || a[19] !== b || a[20] !== S || a[21] !== L ? (E = u.jsxs(r("IGDSBox.react"), {
            color: "primaryBackground",
            direction: C,
            display: "flex",
            height: "100%",
            justifyContent: "between",
            marginTop: b,
            overflow: "visible",
            children: [v, S, L]
        }), a[18] = C, a[19] = b, a[20] = S, a[21] = L, a[22] = E) : E = a[22], E
    }
    l.default = d
}), 98)