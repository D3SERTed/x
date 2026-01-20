__d("PolarisAlsoFromMetaContextMenuNavItem.react", ["IGDSAppsFilled24Icon.react", "IGDSAppsOutline24Icon.react", "IGDSEntryPointPopoverTrigger.react", "PolarisAlsoFromMetaContextMenu.entrypoint", "PolarisNavigationActionConstants", "PolarisNavigationItem.react", "PolarisNavigationLayoutContext", "PolarisNavigationStrings", "emptyFunction", "react", "react-compiler-runtime", "usePrevious"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useLayoutEffect,
        d = u.useRef,
        m = u.useState;

    function p(e) {
        var t = o("react-compiler-runtime").c(23),
            n = e.iconSize,
            a = e.isCollapsed,
            i = e.onMenuStateChange,
            l = e.productAttribution,
            u = m(!1),
            p = u[0],
            _ = u[1],
            f = r(p ? "IGDSAppsFilled24Icon.react" : "IGDSAppsOutline24Icon.react"),
            g = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            h = g.showLabels,
            y = d(null),
            C = r("usePrevious")(h),
            b, v;
        t[0] !== C || t[1] !== h ? (b = function() {
            if (C !== h && y.current != null) {
                var e;
                (e = y.current) == null || e.hide()
            }
        }, v = [C, h], t[0] = C, t[1] = h, t[2] = b, t[3] = v) : (b = t[2], v = t[3]), c(b, v);
        var S;
        t[4] !== f || t[5] !== n ? (S = s.jsx(f, {
            alt: o("PolarisNavigationStrings").ALSO_FROM_META_TEXT,
            size: n
        }), t[4] = f, t[5] = n, t[6] = S) : S = t[6];
        var R = S,
            L = h ? "start" : "end",
            E;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (E = {}, t[7] = E) : E = t[7];
        var k;
        t[8] !== i ? (k = function(t) {
            _(t), i == null || i(t)
        }, t[8] = i, t[9] = k) : k = t[9];
        var I;
        t[10] !== n || t[11] !== a ? (I = {
            iconSize: n,
            isCollapsed: a,
            onClose: r("emptyFunction")
        }, t[10] = n, t[11] = a, t[12] = I) : I = t[12];
        var T = h ? "above" : "end",
            D;
        t[13] !== R || t[14] !== p || t[15] !== l ? (D = function(t, n, a, i, u, c) {
            return s.jsx(r("PolarisNavigationItem.react"), {
                actionName: "userMenuAlsoFromMetaClick",
                "data-testid": void 0,
                icon: R,
                isActive: p,
                label: o("PolarisNavigationStrings").ALSO_FROM_META_TEXT,
                onClick: n,
                onHoverEnd: u,
                onHoverStart: i,
                onPressStart: c,
                productAttribution: l,
                ref: t,
                section: o("PolarisNavigationActionConstants").NAVIGATION_SECTION_MORE
            })
        }, t[13] = R, t[14] = p, t[15] = l, t[16] = D) : D = t[16];
        var x;
        return t[17] !== L || t[18] !== k || t[19] !== I || t[20] !== T || t[21] !== D ? (x = s.jsx(r("IGDSEntryPointPopoverTrigger.react"), {
            align: L,
            disableAutoFlip: !0,
            entryPointParams: E,
            imperativeRef: y,
            onVisibilityChange: k,
            otherProps: I,
            popoverEntryPoint: r("PolarisAlsoFromMetaContextMenu.entrypoint"),
            position: T,
            preloadTrigger: "tooltip",
            children: D
        }), t[17] = L, t[18] = k, t[19] = I, t[20] = T, t[21] = D, t[22] = x) : x = t[22], x
    }
    l.default = p
}), 98)