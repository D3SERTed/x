__d("PolarisProfessionalDashboardNavItem.react", ["CometRouteParams", "IGDSBox.react", "IGDSProfessionalDashboardPanoFilled24Icon.react", "IGDSProfessionalDashboardPanoOutline24Icon.react", "IGDSTextVariants.react", "PolarisBoostAcquisitionUtils", "PolarisDisappearingTooltip.react", "PolarisIGCoreConstants", "PolarisNavigationActionConstants", "PolarisNavigationItem.react", "PolarisNavigationStrings", "PolarisProfessionalDashboardLoggingUtils.react", "PolarisProfessionalDashboardStrings", "PolarisWebStorage", "react", "react-compiler-runtime", "usePolarisIsOnProfilePage", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c(e) {
        var t = o("react-compiler-runtime").c(17),
            n = e.iconSize,
            a = e.productAttribution,
            i = e.viewer,
            l = r("usePolarisPageID")(),
            c;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = ["accountInsights", "insightsMediaGrid", "AdTools"], t[0] = c) : c = t[0];
        var m = c,
            p = m.includes(l),
            _ = i == null ? void 0 : i.username,
            f = r("usePolarisIsOnProfilePage")(),
            g = o("CometRouteParams").useRouteParams().username,
            h = f && g === _,
            y, C;
        if (t[1] === Symbol.for("react.memo_cache_sentinel")) {
            var b;
            y = r("PolarisWebStorage").getLocalStorage(), C = (b = y) == null ? void 0 : b.getItem("has_seen_pro_dash_tooltip_left_nav"), t[1] = y, t[2] = C
        } else y = t[1], C = t[2];
        var v = C === "true",
            S = !v && h,
            R, L;
        t[3] !== S ? (R = function() {
            if (S) {
                var e;
                (e = y) == null || e.setItem("has_seen_pro_dash_tooltip_left_nav", "true")
            }
        }, L = [y, S], t[3] = S, t[4] = R, t[5] = L) : (R = t[4], L = t[5]), u(R, L);
        var E;
        t[6] !== l ? (E = function() {
            o("PolarisProfessionalDashboardLoggingUtils.react").logTapComponent(l, "main_nav_pro_home_entrypoint"), o("PolarisBoostAcquisitionUtils").navigateToProfessionalDashboard("main_navigation")
        }, t[6] = l, t[7] = E) : E = t[7];
        var k = E,
            I = d,
            T;
        t[8] !== n || t[9] !== p ? (T = p ? s.jsx(r("IGDSProfessionalDashboardPanoFilled24Icon.react"), {
            alt: o("PolarisNavigationStrings").PROFESSIONAL_DASHBOARD,
            size: n
        }) : s.jsx(r("IGDSProfessionalDashboardPanoOutline24Icon.react"), {
            alt: o("PolarisNavigationStrings").PROFESSIONAL_DASHBOARD,
            size: n
        }), t[8] = n, t[9] = p, t[10] = T) : T = t[10];
        var D = S ? I : void 0,
            x;
        return t[11] !== p || t[12] !== k || t[13] !== a || t[14] !== T || t[15] !== D ? (x = s.jsx(r("PolarisNavigationItem.react"), {
            actionName: "userMenuProfessionalDashboardClick",
            "data-testid": void 0,
            icon: T,
            isActive: p,
            label: o("PolarisNavigationStrings").DASHBOARD,
            onClick: k,
            productAttribution: a,
            section: o("PolarisNavigationActionConstants").NAVIGATION_SECTION_PROFESSIONAL_DASHBOARD,
            tooltip: D
        }), t[11] = p, t[12] = k, t[13] = a, t[14] = T, t[15] = D, t[16] = x) : x = t[16], x
    }

    function d(e) {
        return s.jsx(r("PolarisDisappearingTooltip.react"), {
            align: "middle",
            autoHideAfter: r("PolarisIGCoreConstants").TOOLTIP.AUTO_HIDE_MS,
            position: "start",
            tooltip: s.jsx(r("IGDSBox.react"), {
                padding: 1,
                children: s.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                    zeroMargin: !0,
                    children: o("PolarisProfessionalDashboardStrings").LEFT_NAV_TOOLTIP_TEXT
                })
            }),
            children: e
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = c
}), 98)