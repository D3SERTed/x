__d("PolarisSearchBox.react", ["CometErrorBoundary.react", "IGDSSearchPanoOutlineIcon.react", "IGDSSpinner.react", "PolarisIGCorePressable.react", "PolarisIsLoggedIn", "PolarisNavigationLayoutContext", "PolarisPanavisionQEHelpers", "PolarisRoutes", "PolarisSearchBoxTextInput.react", "PolarisSearchConstants", "PolarisSearchContext.react", "PolarisSearchResultsListContainer.react", "PolarisSearchStrings", "browserHistory_DO_NOT_USE", "cr:6792", "polarisLogAction", "react", "react-compiler-runtime", "useDebounced"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = u.useEffect,
        p = u.useState,
        _ = 250;

    function f(e) {
        var t, a = o("react-compiler-runtime").c(97),
            i = e.analyticsContext,
            l = e.currentTab,
            u = e.discoverToken,
            c = e.isActive,
            f = e.isAutoFocused,
            g = e.loading,
            h = e.onClearSearch,
            y = e.onInitiateSearchSession,
            C = e.onNavigateToResult,
            b = e.onRegisterSearchInRecentSearches,
            v = e.onResetSelectedSearchResult,
            S = e.onSearch,
            R = e.onSelectResult,
            L = e.placeholder,
            E = e.rankToken,
            k = e.recentResults,
            I = e.results,
            T = e.searchBoxOnExplore,
            D = e.searchedForQuery,
            x = e.selectedIndex,
            $ = e.useHistory,
            P = f === void 0 ? !1 : f,
            N = L === void 0 ? o("PolarisSearchStrings").SEARCH_PLACEHOLDER_TEXT : L,
            M = T === void 0 ? !1 : T,
            w = $ === void 0 ? !0 : $,
            A = p(!1),
            F = A[0],
            O = A[1],
            B = p(!1),
            W = B[0],
            q = B[1],
            U = p(!1),
            V = U[0],
            H = U[1],
            G = p(D != null ? D : ""),
            z = G[0],
            j = G[1],
            K = z.length > 0,
            Q;
        a[0] !== i || a[1] !== l || a[2] !== u || a[3] !== S || a[4] !== E ? (Q = function(t) {
            var e = {
                analyticsContext: i,
                discoverToken: u
            };
            S(o("PolarisSearchConstants").SEARCH_CONTEXT.BLENDED, t, E, l, e), r("polarisLogAction")("search", {
                rankToken: E,
                source: i
            })
        }, a[0] = i, a[1] = l, a[2] = u, a[3] = S, a[4] = E, a[5] = Q) : Q = a[5];
        var X = Q,
            Y = r("useDebounced")(X, _),
            J, Z;
        a[6] !== V || a[7] !== v ? (J = function() {
            V || v()
        }, Z = [V, v], a[6] = V, a[7] = v, a[8] = J, a[9] = Z) : (J = a[8], Z = a[9]), m(J, Z);
        var ee, te;
        a[10] !== h ? (ee = function() {
            return (function() {
                h()
            })
        }, te = [h], a[10] = h, a[11] = ee, a[12] = te) : (ee = a[11], te = a[12]), m(ee, te);
        var ne;
        a[13] !== V || a[14] !== c ? (ne = function() {
            return c === !0 || V
        }, a[13] = V, a[14] = c, a[15] = ne) : ne = a[15];
        var re = ne,
            oe;
        a[16] === Symbol.for("react.memo_cache_sentinel") ? (oe = function() {
            H(!1)
        }, a[16] = oe) : oe = a[16];
        var ae = oe,
            ie;
        a[17] !== b ? (ie = function(t) {
            o("PolarisIsLoggedIn").isLoggedIn() && b && t.type !== o("PolarisSearchConstants").LOCATION_RESULT && b(t)
        }, a[17] = b, a[18] = ie) : ie = a[18];
        var le = ie,
            se;
        a[19] !== i || a[20] !== K || a[21] !== C || a[22] !== le || a[23] !== R || a[24] !== E || a[25] !== k || a[26] !== I || a[27] !== x ? (se = function(t) {
            if (!t.altKey && t.key === "ArrowDown") {
                var e = K ? I.length : k.length;
                x == null ? R(0, o("PolarisSearchConstants").SEARCH_SELECTED_METHOD.SELECTED_WITH_KEYBOARD) : x < e - 1 && R(x + 1, o("PolarisSearchConstants").SEARCH_SELECTED_METHOD.SELECTED_WITH_KEYBOARD), t.preventDefault()
            } else if (!t.altKey && t.key === "ArrowUp") x != null && x > 0 && R(x - 1, o("PolarisSearchConstants").SEARCH_SELECTED_METHOD.SELECTED_WITH_KEYBOARD), t.preventDefault();
            else if (!t.altKey && t.key === "Enter") {
                var n = k != null && k.length > 0,
                    r = I != null && I.length > 0,
                    a = K ? r : n,
                    l = r && I[0].type === o("PolarisSearchConstants").INFORM_MODULE_RESULT;
                if (l) return;
                if (a && x != null) {
                    var s = K ? I[x] : k[x];
                    le(s), C(s, E, i), ae()
                } else a && R(0, o("PolarisSearchConstants").SEARCH_SELECTED_METHOD.SELECTED_WITH_KEYBOARD);
                t.preventDefault()
            } else !t.altKey && t.key === "Escape" && (ae(), t.preventDefault())
        }, a[19] = i, a[20] = K, a[21] = C, a[22] = le, a[23] = R, a[24] = E, a[25] = k, a[26] = I, a[27] = x, a[28] = se) : se = a[28];
        var ue = se,
            ce;
        a[29] !== Y ? (ce = function(t) {
            j(t.target.value), Y(t.target.value)
        }, a[29] = Y, a[30] = ce) : ce = a[30];
        var de = ce,
            me;
        a[31] !== Y || a[32] !== z || a[33] !== D ? (me = function() {
            z !== D && Y(z)
        }, a[31] = Y, a[32] = z, a[33] = D, a[34] = me) : me = a[34];
        var pe;
        a[35] !== l || a[36] !== Y || a[37] !== z || a[38] !== D ? (pe = [l, Y, z, D], a[35] = l, a[36] = Y, a[37] = z, a[38] = D, a[39] = pe) : pe = a[39], m(me, pe);
        var _e;
        a[40] !== i || a[41] !== V || a[42] !== c || a[43] !== y || a[44] !== E || a[45] !== w ? (_e = function() {
            V || (r("polarisLogAction")("searchBoxFocus", {
                rankToken: E,
                source: i
            }), y != null && y()), w === !0 && c !== !0 && o("browserHistory_DO_NOT_USE").browserHistory.push(o("PolarisRoutes").DISCOVER_SEARCH_PATH), H(!0)
        }, a[40] = i, a[41] = V, a[42] = c, a[43] = y, a[44] = E, a[45] = w, a[46] = _e) : _e = a[46];
        var fe = _e,
            ge;
        a[47] === Symbol.for("react.memo_cache_sentinel") ? (ge = function() {
            O(!0)
        }, a[47] = ge) : ge = a[47];
        var he = ge,
            ye;
        a[48] === Symbol.for("react.memo_cache_sentinel") ? (ye = function() {
            H(!1), q(!0)
        }, a[48] = ye) : ye = a[48];
        var Ce = ye,
            be;
        a[49] !== h || a[50] !== w ? (be = function() {
            H(!1), j(""), h(), w === !0 && o("browserHistory_DO_NOT_USE").browserHistory.push("/explore/")
        }, a[49] = h, a[50] = w, a[51] = be) : be = a[51];
        var ve = be,
            Se;
        a[52] === Symbol.for("react.memo_cache_sentinel") ? (Se = function() {
            return s.jsx("div", {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x1ey2m1c x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xtijo5x x1o0tod xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl xixxii4 x13vifvy x11njtxf",
                onClick: Ce,
                role: "dialog"
            }, "active_modal_background")
        }, a[52] = Se) : Se = a[52];
        var Re = Se,
            Le;
        a[53] === Symbol.for("react.memo_cache_sentinel") ? (Le = function(t) {
            return s.jsx("div", {
                className: "x18ap7yg x1rsuxf0 xcgujcq x1igtfuo x13up0n2 x9f619 x1roi4f4 x1ed109x x78zum5 xdt5ytf xl565be xz5fbns x5yr21d x1o0tod xl56j7k xexx8yu xv54qhq x18d9i69 xf7dkkf x10l6tqk x1yc453h x13vifvy xh8yej3 xhtitgo",
                onClick: he,
                role: "button",
                tabIndex: 0,
                children: s.jsxs("div", {
                    className: "x6s0dn4 x78zum5 x1q0g3np",
                    children: [s.jsx("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r xat24cr x1lziwak xbmvrgn xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf",
                        children: s.jsx(r("IGDSSearchPanoOutlineIcon.react"), {
                            alt: o("PolarisSearchStrings").SEARCH_PLACEHOLDER_TEXT,
                            color: "ig-secondary-icon",
                            size: 16
                        })
                    }), s.jsx("span", {
                        className: "x972fbf x10w94by x1qhh985 x14e42zd x1rg5ohu xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak x1f0l55g x6ikm8r x10wlt62 xexx8yu xyri2b x18d9i69 x1c1uobl xlyipyv x3ajldb xuxw1ft x1ehagqq",
                        children: t
                    })]
                })
            })
        }, a[53] = Le) : Le = a[53];
        var Ee = Le,
            ke = z || o("PolarisSearchStrings").SEARCH_PLACEHOLDER_TEXT,
            Ie;
        a[54] !== re || a[55] !== ke ? (Ie = re() ? Re() : Ee(ke), a[54] = re, a[55] = ke, a[56] = Ie) : Ie = a[56];
        var Te = Ie,
            De = (t = d(o("PolarisSearchContext.react").PolarisSearchContext)) == null ? void 0 : t.placement,
            xe = De === o("PolarisSearchContext.react").SearchPlacement.SidebarSearchPanel,
            $e = !xe,
            Pe = !M,
            Ne = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            Me = Ne.navigationPosition;
        o("PolarisPanavisionQEHelpers").hasSearchNavItem() && Me === "bottom" && (Pe = !1);
        var we = K && xe && n("cr:6792") != null,
            Ae;
        a[57] !== M || a[58] !== xe || a[59] !== Pe ? (Ae = {
            0: {
                className: "x6s0dn4 x78zum5 xkz0k9k xdt5ytf xn3w4p2 xjoudau x1n2onr6 x1obq294 x5a5i1n xde0f50 x15x8krk"
            },
            2: {
                className: "x6s0dn4 xkz0k9k xdt5ytf xn3w4p2 xjoudau x1n2onr6 x1obq294 x5a5i1n xde0f50 x15x8krk xkaaz9w"
            },
            1: {
                className: "xjoudau x1obq294 x5a5i1n xde0f50 x15x8krk x6s0dn4 x78zum5 xkz0k9k xdt5ytf xrf2nzk x1n2onr6 xh8yej3"
            },
            3: {
                className: "xjoudau x1obq294 x5a5i1n xde0f50 x15x8krk x6s0dn4 x78zum5 xkz0k9k xdt5ytf xrf2nzk x1n2onr6 xh8yej3"
            }
        } [!!Pe << 1 | !!(M || xe) << 0], a[57] = M, a[58] = xe, a[59] = Pe, a[60] = Ae) : Ae = a[60];
        var Fe;
        a[61] !== W || a[62] !== ue || a[63] !== de || a[64] !== fe || a[65] !== F || a[66] !== P || a[67] !== z || a[68] !== N ? (Fe = s.jsx(r("PolarisSearchBoxTextInput.react"), {
            autoFocus: P,
            backgroundClick: W,
            inactiveClick: F,
            onChange: de,
            onFocus: fe,
            onKeyDown: ue,
            placeholder: N,
            setBackgroundClick: q,
            setInactiveClick: O,
            value: z
        }), a[61] = W, a[62] = ue, a[63] = de, a[64] = fe, a[65] = F, a[66] = P, a[67] = z, a[68] = N, a[69] = Fe) : Fe = a[69];
        var Oe;
        a[70] !== re || a[71] !== g ? (Oe = g && re() && s.jsx("div", {
            className: "x9q68il xhi6v0a x10l6tqk xwa60dl x1cb1t30 xzkaem6",
            children: s.jsx(r("IGDSSpinner.react"), {
                size: "small"
            })
        }), a[70] = re, a[71] = g, a[72] = Oe) : Oe = a[72];
        var Be;
        a[73] !== ve || a[74] !== re || a[75] !== g ? (Be = !g && re() && s.jsx(r("PolarisIGCorePressable.react"), {
            className: "x9q68il x10l6tqk xwa60dl x1cb1t30 xzkaem6 xo3uz88 xnsbi7g xuobv7d x5c4rar xiy17q3 xermsev x1qx5ct2 xw4jnvo",
            label: o("PolarisSearchStrings").CLEAR_SEARCH_BOX_TEXT,
            onPress: ve
        }), a[73] = ve, a[74] = re, a[75] = g, a[76] = Be) : Be = a[76];
        var We;
        a[77] !== i || a[78] !== re || a[79] !== z || a[80] !== $e ? (We = $e && s.jsx(r("PolarisSearchResultsListContainer.react"), {
            analyticsContext: i != null ? i : "",
            forceClose: ae,
            isDisplayedInPopup: !0,
            isVisibleInPopup: re(),
            pendingQuery: z
        }), a[77] = i, a[78] = re, a[79] = z, a[80] = $e, a[81] = We) : We = a[81];
        var qe;
        a[82] !== We ? (qe = s.jsx(r("CometErrorBoundary.react"), {
            type: "warn",
            children: We
        }), a[82] = We, a[83] = qe) : qe = a[83];
        var Ue;
        a[84] !== Te || a[85] !== Ae || a[86] !== Fe || a[87] !== Oe || a[88] !== Be || a[89] !== qe ? (Ue = s.jsxs("div", babelHelpers.extends({}, Ae, {
            children: [Fe, Te, Oe, Be, qe]
        })), a[84] = Te, a[85] = Ae, a[86] = Fe, a[87] = Oe, a[88] = Be, a[89] = qe, a[90] = Ue) : Ue = a[90];
        var Ve;
        a[91] !== we || a[92] !== z ? (Ve = we && n("cr:6792") != null && s.jsx(n("cr:6792"), {
            pendingQuery: z
        }), a[91] = we, a[92] = z, a[93] = Ve) : Ve = a[93];
        var He;
        return a[94] !== Ue || a[95] !== Ve ? (He = s.jsxs(s.Fragment, {
            children: [Ue, Ve]
        }), a[94] = Ue, a[95] = Ve, a[96] = He) : He = a[96], He
    }
    l.default = f
}), 98)