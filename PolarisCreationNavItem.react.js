__d("PolarisCreationNavItem.react", ["InstagramODS", "PolarisCreationNavMenu.react", "PolarisIsLiveProducerEnabled", "PolarisNavigationItem.react", "PolarisNavigationLayoutContext", "PolarisNavigationStrings", "PolarisReactRedux.react", "QPLUserFlow", "gkx", "polarisNavigationSelectors", "qpl", "react", "react-compiler-runtime", "usePolarisAnalyticsContext", "usePolarisCreationDialog.react", "usePolarisNavigationIconHandler"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useRef;

    function c(e) {
        var t, n = o("react-compiler-runtime").c(26),
            a = e.isCreationMenuOpen,
            i = e.onMenuClick,
            l = e.productAttribution,
            c = e.size,
            d = e.viewer,
            m = r("usePolarisAnalyticsContext")(),
            p = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsLiveCreationModalOpen),
            _ = p,
            f = o("usePolarisNavigationIconHandler").usePolarisNavigationIconHandler("Create", _),
            g = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            h = g.showLabels,
            y = u(null),
            C = r("usePolarisCreationDialog.react")(),
            b = C[0],
            v = (t = d == null ? void 0 : d.isProfessionalAccount) != null ? t : !1,
            S;
        n[0] !== v ? (S = o("PolarisIsLiveProducerEnabled").isLiveProducerEnabled() || v || r("gkx")("3431"), n[0] = v, n[1] = S) : S = n[1];
        var R = S,
            L;
        n[2] !== m || n[3] !== R || n[4] !== i || n[5] !== b ? (L = function() {
            r("InstagramODS").incr("web.navigation.click.desktop.creation"), i != null && R ? i() : (r("QPLUserFlow").start(r("qpl")._(379199405, "1518"), {
                annotations: {
                    string: {
                        source: m
                    }
                }
            }), b({}))
        }, n[2] = m, n[3] = R, n[4] = i, n[5] = b, n[6] = L) : L = n[6];
        var E = L,
            k;
        n[7] !== a || n[8] !== R || n[9] !== i || n[10] !== d ? (k = R ? s.jsx(r("PolarisCreationNavMenu.react"), {
            isVisible: a,
            onClose: function(t, n) {
                ((t == null ? void 0 : t.target) instanceof Node && y.current && !y.current.contains(t.target) || n === !0) && i()
            },
            viewer: d
        }) : void 0, n[7] = a, n[8] = R, n[9] = i, n[10] = d, n[11] = k) : k = n[11];
        var I = k,
            T;
        n[12] !== h ? (T = {
            0: {
                className: "x1n2onr6"
            },
            1: {
                className: "x1n2onr6 x6s0dn4 x78zum5"
            }
        } [!h << 0], n[12] = h, n[13] = T) : T = n[13];
        var D;
        n[14] !== f || n[15] !== c ? (D = s.jsx(f, {
            alt: o("PolarisNavigationStrings").NEW_POST_TEXT,
            size: c
        }), n[14] = f, n[15] = c, n[16] = D) : D = n[16];
        var x;
        n[17] !== E || n[18] !== _ || n[19] !== I || n[20] !== l || n[21] !== D ? (x = s.jsx(r("PolarisNavigationItem.react"), {
            actionName: "userMenuCreationClick",
            "data-testid": void 0,
            icon: D,
            isActive: _,
            label: o("PolarisNavigationStrings").CREATE_TEXT,
            menu: I,
            menuPosition: "below",
            onClick: E,
            productAttribution: l
        }), n[17] = E, n[18] = _, n[19] = I, n[20] = l, n[21] = D, n[22] = x) : x = n[22];
        var $;
        return n[23] !== T || n[24] !== x ? ($ = s.jsx("div", babelHelpers.extends({}, T, {
            ref: y,
            children: x
        })), n[23] = T, n[24] = x, n[25] = $) : $ = n[25], $
    }
    l.default = c
}), 98)