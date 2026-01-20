__d("PolarisNavigationIcons.react", ["CometVisualCompletionAttributes", "IGDBadgeIcon.react", "IGRouter_DO_NOT_USE.react", "InstagramODS", "PolarisCreationNavItem.react", "PolarisExploreNavItem.react", "PolarisFeedNavItem.react", "PolarisHasFeedCreation", "PolarisNavigationConstants", "PolarisNotificationsNavItem.react", "PolarisPanavisionQEHelpers", "PolarisProfessionalDashboardNavItem.react", "PolarisProfileNavItem.react", "PolarisReelsNavItem.react", "PolarisSearchNavItem.react", "PolarisUA", "hasClipsDesktopTab", "react", "react-compiler-runtime", "useExploreSearch", "useReorderedDesktopNav", "useSimplifiedDesktopNav"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.memo;

    function c(e) {
        var t, n = o("react-compiler-runtime").c(157),
            a = e.activeSubpanel,
            i = e.bottomNavigation,
            l = e.handleActivityJewelClick,
            u = e.handleCreationJewelClick,
            c = e.handleSearchPanelClick,
            m = e.iconSize,
            p = e.isActivityModalOpen,
            _ = e.isCreationMenuOpen,
            f = e.isSearchSubpanelOpen,
            g = e.productAttribution,
            h = e.setActiveSubpanel,
            y = e.viewer,
            C = (t = y == null ? void 0 : y.isProfessionalAccount) != null ? t : !1,
            b = r("useSimplifiedDesktopNav")(),
            v = r("useReorderedDesktopNav")(),
            S;
        n[0] !== h ? (S = function() {
            h(null)
        }, n[0] = h, n[1] = S) : S = n[1];
        var R = S;
        if (v && !i) {
            var L;
            n[2] === Symbol.for("react.memo_cache_sentinel") ? (L = {
                className: "x1iyjqo2 xh8yej3 xc26acl"
            }, n[2] = L) : L = n[2];
            var E;
            n[3] !== R || n[4] !== m || n[5] !== p || n[6] !== f || n[7] !== g ? (E = s.jsx("div", {
                children: s.jsx(r("PolarisFeedNavItem.react"), {
                    closeAllSubpanels: R,
                    isActivityModalOpen: p,
                    isSearchSubpanelOpen: f,
                    productAttribution: g,
                    size: m
                })
            }, "feed"), n[3] = R, n[4] = m, n[5] = p, n[6] = f, n[7] = g, n[8] = E) : E = n[8];
            var k;
            n[9] !== R || n[10] !== m || n[11] !== p || n[12] !== _ || n[13] !== g ? (k = o("hasClipsDesktopTab").hasClipsDesktopTab() ? s.jsx("div", {
                children: s.jsx(r("PolarisReelsNavItem.react"), {
                    isActivityModalOpen: p,
                    isCreationMenuOpen: _,
                    onClick: R,
                    productAttribution: g,
                    size: m
                })
            }, "reels") : null, n[9] = R, n[10] = m, n[11] = p, n[12] = _, n[13] = g, n[14] = k) : k = n[14];
            var I;
            n[15] !== R ? (I = function() {
                R()
            }, n[15] = R, n[16] = I) : I = n[16];
            var T;
            n[17] !== m || n[18] !== p || n[19] !== g || n[20] !== I ? (T = s.jsx("div", {
                children: s.jsx(d, {
                    hasOpenSubpanel: !1,
                    isActivityModalOpen: p,
                    modalOpen: !1,
                    onClick: I,
                    productAttribution: g,
                    size: m
                })
            }, "direct"), n[17] = m, n[18] = p, n[19] = g, n[20] = I, n[21] = T) : T = n[21];
            var D;
            n[22] !== a || n[23] !== c || n[24] !== m || n[25] !== p || n[26] !== f || n[27] !== g ? (D = o("PolarisPanavisionQEHelpers").hasSearchNavItem() && !o("useExploreSearch").isExploreSearchEnabled() ? s.jsx("div", {
                children: s.jsx(r("PolarisSearchNavItem.react"), {
                    hasOpenSubpanel: a === o("PolarisNavigationConstants").NavigationSubpanel.Search,
                    isActivityModalOpen: p,
                    isSubpanelOpen: f,
                    onClick: function() {
                        c()
                    },
                    productAttribution: g,
                    size: m
                })
            }, "search") : null, n[22] = a, n[23] = c, n[24] = m, n[25] = p, n[26] = f, n[27] = g, n[28] = D) : D = n[28];
            var x;
            n[29] !== R || n[30] !== m || n[31] !== p || n[32] !== f || n[33] !== g ? (x = s.jsx("div", {
                children: s.jsx(r("PolarisExploreNavItem.react"), {
                    isActivityModalOpen: p,
                    isSearchSubpanelOpen: f,
                    onClick: R,
                    productAttribution: g,
                    size: m
                })
            }, "explore"), n[29] = R, n[30] = m, n[31] = p, n[32] = f, n[33] = g, n[34] = x) : x = n[34];
            var $ = a === o("PolarisNavigationConstants").NavigationSubpanel.Activity,
                P;
            n[35] !== l || n[36] !== m || n[37] !== p || n[38] !== g || n[39] !== $ ? (P = s.jsx("div", {
                children: s.jsx(r("PolarisNotificationsNavItem.react"), {
                    hasOpenSubpanel: $,
                    modalOpen: p,
                    onClick: l,
                    productAttribution: g,
                    size: m,
                    testid: void 0
                })
            }, "notifications"), n[35] = l, n[36] = m, n[37] = p, n[38] = g, n[39] = $, n[40] = P) : P = n[40];
            var N;
            n[41] !== u || n[42] !== m || n[43] !== _ || n[44] !== g || n[45] !== y ? (N = o("PolarisHasFeedCreation").hasFeedCreation() ? s.jsx("div", {
                children: s.jsx(r("PolarisCreationNavItem.react"), {
                    isCreationMenuOpen: _,
                    onMenuClick: u,
                    productAttribution: g,
                    size: m,
                    viewer: y
                })
            }, "desktop-creation") : null, n[41] = u, n[42] = m, n[43] = _, n[44] = g, n[45] = y, n[46] = N) : N = n[46];
            var M;
            n[47] !== m || n[48] !== C || n[49] !== g || n[50] !== y ? (M = C && o("PolarisUA").isDesktop() ? s.jsx("div", {
                children: s.jsx(r("PolarisProfessionalDashboardNavItem.react"), {
                    iconSize: m,
                    productAttribution: g,
                    viewer: y
                })
            }, "professional-dashboard") : null, n[47] = m, n[48] = C, n[49] = g, n[50] = y, n[51] = M) : M = n[51];
            var w;
            n[52] !== R ? (w = function() {
                r("InstagramODS").incr("web.navigation.click.desktop.profile"), R()
            }, n[52] = R, n[53] = w) : w = n[53];
            var A;
            n[54] !== i || n[55] !== g || n[56] !== w || n[57] !== y ? (A = s.jsx("div", {
                children: s.jsx(r("PolarisProfileNavItem.react"), {
                    bottomNavigation: i,
                    onClick: w,
                    productAttribution: g,
                    viewer: y
                })
            }, "profile"), n[54] = i, n[55] = g, n[56] = w, n[57] = y, n[58] = A) : A = n[58];
            var F;
            return n[59] !== P || n[60] !== N || n[61] !== M || n[62] !== A || n[63] !== E || n[64] !== k || n[65] !== T || n[66] !== D || n[67] !== x ? (F = s.jsxs("div", babelHelpers.extends({}, L, r("CometVisualCompletionAttributes").IGNORE_DYNAMIC, {
                children: [E, k, T, D, x, P, N, M, A]
            })), n[59] = P, n[60] = N, n[61] = M, n[62] = A, n[63] = E, n[64] = k, n[65] = T, n[66] = D, n[67] = x, n[68] = F) : F = n[68], F
        }
        var O;
        n[69] !== i || n[70] !== b ? (O = {
            0: {
                className: "x1iyjqo2 xh8yej3"
            },
            2: {
                className: "x78zum5 xaw8158 xh8yej3"
            },
            1: {
                className: "x1iyjqo2 xh8yej3 xc26acl"
            },
            3: {
                className: "x78zum5 xaw8158 xh8yej3 xc26acl"
            }
        } [!!i << 1 | !!(!i && b) << 0], n[69] = i, n[70] = b, n[71] = O) : O = n[71];
        var B;
        n[72] !== R || n[73] !== m || n[74] !== p || n[75] !== f || n[76] !== g ? (B = s.jsx("div", {
            children: s.jsx(r("PolarisFeedNavItem.react"), {
                closeAllSubpanels: R,
                isActivityModalOpen: p,
                isSearchSubpanelOpen: f,
                productAttribution: g,
                size: m
            })
        }, "feed"), n[72] = R, n[73] = m, n[74] = p, n[75] = f, n[76] = g, n[77] = B) : B = n[77];
        var W;
        n[78] !== a || n[79] !== i || n[80] !== c || n[81] !== m || n[82] !== p || n[83] !== f || n[84] !== g ? (W = !i && o("PolarisPanavisionQEHelpers").hasSearchNavItem() && !o("useExploreSearch").isExploreSearchEnabled() ? s.jsx("div", {
            children: s.jsx(r("PolarisSearchNavItem.react"), {
                hasOpenSubpanel: a === o("PolarisNavigationConstants").NavigationSubpanel.Search,
                isActivityModalOpen: p,
                isSubpanelOpen: f,
                onClick: function() {
                    c()
                },
                productAttribution: g,
                size: m
            })
        }, "search") : null, n[78] = a, n[79] = i, n[80] = c, n[81] = m, n[82] = p, n[83] = f, n[84] = g, n[85] = W) : W = n[85];
        var q;
        n[86] !== R || n[87] !== m || n[88] !== p || n[89] !== f || n[90] !== g ? (q = s.jsx("div", {
            children: s.jsx(r("PolarisExploreNavItem.react"), {
                isActivityModalOpen: p,
                isSearchSubpanelOpen: f,
                onClick: R,
                productAttribution: g,
                size: m
            })
        }, "explore"), n[86] = R, n[87] = m, n[88] = p, n[89] = f, n[90] = g, n[91] = q) : q = n[91];
        var U;
        n[92] !== R || n[93] !== m || n[94] !== p || n[95] !== _ || n[96] !== g ? (U = o("PolarisUA").isDesktop() ? null : s.jsx("div", {
            children: s.jsx(r("PolarisReelsNavItem.react"), {
                isActivityModalOpen: p,
                isCreationMenuOpen: _,
                onClick: R,
                productAttribution: g,
                size: m
            })
        }, "reels"), n[92] = R, n[93] = m, n[94] = p, n[95] = _, n[96] = g, n[97] = U) : U = n[97];
        var V;
        n[98] !== R || n[99] !== m || n[100] !== p || n[101] !== _ || n[102] !== g ? (V = o("hasClipsDesktopTab").hasClipsDesktopTab() ? s.jsx("div", {
            children: s.jsx(r("PolarisReelsNavItem.react"), {
                isActivityModalOpen: p,
                isCreationMenuOpen: _,
                onClick: R,
                productAttribution: g,
                size: m
            })
        }, "reels") : null, n[98] = R, n[99] = m, n[100] = p, n[101] = _, n[102] = g, n[103] = V) : V = n[103];
        var H;
        n[104] !== i || n[105] !== u || n[106] !== m || n[107] !== _ || n[108] !== g || n[109] !== y ? (H = o("PolarisHasFeedCreation").hasFeedCreation() && i ? s.jsx("div", {
            children: s.jsx(r("PolarisCreationNavItem.react"), {
                isCreationMenuOpen: _,
                onMenuClick: u,
                productAttribution: g,
                size: m,
                viewer: y
            })
        }, "desktop-creation") : null, n[104] = i, n[105] = u, n[106] = m, n[107] = _, n[108] = g, n[109] = y, n[110] = H) : H = n[110];
        var G;
        n[111] !== R ? (G = function() {
            R()
        }, n[111] = R, n[112] = G) : G = n[112];
        var z;
        n[113] !== m || n[114] !== p || n[115] !== g || n[116] !== G ? (z = s.jsx("div", {
            children: s.jsx(d, {
                hasOpenSubpanel: !1,
                isActivityModalOpen: p,
                modalOpen: !1,
                onClick: G,
                productAttribution: g,
                size: m
            })
        }, "direct"), n[113] = m, n[114] = p, n[115] = g, n[116] = G, n[117] = z) : z = n[117];
        var j;
        n[118] !== a || n[119] !== i || n[120] !== l || n[121] !== m || n[122] !== p || n[123] !== g ? (j = i ? null : s.jsx("div", {
            children: s.jsx(r("PolarisNotificationsNavItem.react"), {
                hasOpenSubpanel: a === o("PolarisNavigationConstants").NavigationSubpanel.Activity,
                modalOpen: p,
                onClick: l,
                productAttribution: g,
                size: m,
                testid: void 0
            })
        }, "notifications"), n[118] = a, n[119] = i, n[120] = l, n[121] = m, n[122] = p, n[123] = g, n[124] = j) : j = n[124];
        var K;
        n[125] !== i || n[126] !== u || n[127] !== m || n[128] !== _ || n[129] !== g || n[130] !== y ? (K = o("PolarisHasFeedCreation").hasFeedCreation() && !i ? s.jsx("div", {
            children: s.jsx(r("PolarisCreationNavItem.react"), {
                isCreationMenuOpen: _,
                onMenuClick: u,
                productAttribution: g,
                size: m,
                viewer: y
            })
        }, "desktop-creation") : null, n[125] = i, n[126] = u, n[127] = m, n[128] = _, n[129] = g, n[130] = y, n[131] = K) : K = n[131];
        var Q;
        n[132] !== m || n[133] !== C || n[134] !== g || n[135] !== y ? (Q = C && o("PolarisUA").isDesktop() ? s.jsx("div", {
            children: s.jsx(r("PolarisProfessionalDashboardNavItem.react"), {
                iconSize: m,
                productAttribution: g,
                viewer: y
            })
        }, "professional-dashboard") : null, n[132] = m, n[133] = C, n[134] = g, n[135] = y, n[136] = Q) : Q = n[136];
        var X;
        n[137] !== R ? (X = function() {
            r("InstagramODS").incr("web.navigation.click.desktop.profile"), R()
        }, n[137] = R, n[138] = X) : X = n[138];
        var Y;
        n[139] !== i || n[140] !== g || n[141] !== X || n[142] !== y ? (Y = s.jsx("div", {
            children: s.jsx(r("PolarisProfileNavItem.react"), {
                bottomNavigation: i,
                onClick: X,
                productAttribution: g,
                viewer: y
            })
        }, "profile"), n[139] = i, n[140] = g, n[141] = X, n[142] = y, n[143] = Y) : Y = n[143];
        var J;
        return n[144] !== z || n[145] !== j || n[146] !== K || n[147] !== Q || n[148] !== Y || n[149] !== O || n[150] !== B || n[151] !== W || n[152] !== q || n[153] !== U || n[154] !== V || n[155] !== H ? (J = s.jsxs("div", babelHelpers.extends({}, O, r("CometVisualCompletionAttributes").IGNORE_DYNAMIC, {
            children: [B, W, q, U, V, H, z, j, K, Q, Y]
        })), n[144] = z, n[145] = j, n[146] = K, n[147] = Q, n[148] = Y, n[149] = O, n[150] = B, n[151] = W, n[152] = q, n[153] = U, n[154] = V, n[155] = H, n[156] = J) : J = n[156], J
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(3),
            n = o("IGRouter_DO_NOT_USE.react").useIGLocation(),
            a;
        return t[0] !== n || t[1] !== e ? (a = s.jsx(r("IGDBadgeIcon.react"), babelHelpers.extends({}, e, {
            location: n
        })), t[0] = n, t[1] = e, t[2] = a) : a = t[2], a
    }
    var m = u(c);
    l.default = m
}), 98)