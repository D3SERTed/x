__d("PolarisSearchNullStateSection.react", ["fbt", "IGDSSpinner.react", "IGDSTextVariants.react", "PolarisClearSearchHistoryButton.react", "PolarisReactRedux.react", "PolarisSearchActions", "PolarisSearchContext.react", "PolarisSearchResultItem.react", "PolarisUA", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useContext;

    function d(e) {
        var t, n = o("react-compiler-runtime").c(41),
            a = e.handleResultMouseOver,
            i = e.items,
            l = e.loading,
            d = e.onClearAllClick,
            m = e.onClick,
            p = e.onDismiss,
            _ = e.onStoryClick,
            f = e.selectedIndex,
            g = e.title,
            h = (t = c(o("PolarisSearchContext.react").PolarisSearchContext)) == null ? void 0 : t.placement,
            y = o("PolarisReactRedux.react").useDispatch(),
            C;
        n[0] !== d ? (C = function() {
            d && d()
        }, n[0] = d, n[1] = C) : C = n[1];
        var b = C,
            v;
        n[2] !== y ? (v = function() {
            y(o("PolarisSearchActions").resetSelectedSearchResult())
        }, n[2] = y, n[3] = v) : v = n[3];
        var S = v;
        if (o("PolarisUA").isMobile() && i.length === 0) return null;
        var R;
        if (l) {
            var L;
            n[4] === Symbol.for("react.memo_cache_sentinel") ? (L = {
                className: "x6s0dn4 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x1iyjqo2 x2lah0s xln7xf2 xk390pu xl56j7k xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf"
            }, n[4] = L) : L = n[4];
            var E;
            n[5] === Symbol.for("react.memo_cache_sentinel") ? (E = u.jsx("div", babelHelpers.extends({}, L, {
                "data-testid": void 0,
                children: u.jsx(r("IGDSSpinner.react"), {
                    position: "absolute",
                    size: "small"
                })
            })), n[5] = E) : E = n[5], R = E
        } else if (i.length === 0) {
            var k;
            n[6] === Symbol.for("react.memo_cache_sentinel") ? (k = {
                className: "x6s0dn4 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x1iyjqo2 x2lah0s xln7xf2 xk390pu xl56j7k xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf"
            }, n[6] = k) : k = n[6];
            var I;
            n[7] === Symbol.for("react.memo_cache_sentinel") ? (I = u.jsx("div", babelHelpers.extends({}, k, {
                "data-testid": void 0,
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                    color: "secondaryText",
                    textAlign: "center",
                    children: s._( /*BTDS*/ "No recent searches.")
                })
            })), n[7] = I) : I = n[7], R = I
        } else {
            var T;
            n[8] === Symbol.for("react.memo_cache_sentinel") ? (T = {
                className: "x972fbf x10w94by x1qhh985 x14e42zd xln7xf2 xk390pu x1xmf6yo x14z9mp x1e56ztr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf"
            }, n[8] = T) : T = n[8];
            var D;
            if (n[9] !== a || n[10] !== i || n[11] !== m || n[12] !== p || n[13] !== _ || n[14] !== f) {
                var x;
                n[16] !== a || n[17] !== m || n[18] !== p || n[19] !== _ || n[20] !== f ? (x = function(t, n) {
                    return u.jsx(r("PolarisSearchResultItem.react"), {
                        index: n,
                        onClick: m,
                        onDismiss: p,
                        onMouseEnter: a,
                        onStoryClick: _,
                        result: t,
                        selectedIndex: f
                    }, n)
                }, n[16] = a, n[17] = m, n[18] = p, n[19] = _, n[20] = f, n[21] = x) : x = n[21], D = i.map(x), n[9] = a, n[10] = i, n[11] = m, n[12] = p, n[13] = _, n[14] = f, n[15] = D
            } else D = n[15];
            var $;
            n[22] !== S || n[23] !== D ? ($ = u.jsx("ul", babelHelpers.extends({}, T, {
                "data-testid": void 0,
                onMouseLeave: S,
                children: D
            })), n[22] = S, n[23] = D, n[24] = $) : $ = n[24], R = $
        }
        var P;
        n[25] !== h ? (P = {
            0: {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x14lvbjj x2lah0s xln7xf2 xk390pu x1qughib x1gslohp x1ys307a xat24cr xyqm7xq x101qyy3 xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf"
            },
            1: {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x14lvbjj x2lah0s xln7xf2 xk390pu x1qughib x101qyy3 xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf x1k70j0n xpwdb9g x1e56ztr xefazk8"
            }
        } [(h === o("PolarisSearchContext.react").SearchPlacement.SidebarSearchPanel) << 0], n[25] = h, n[26] = P) : P = n[26];
        var N;
        n[27] !== l || n[28] !== g ? (N = !l && u.jsx(o("IGDSTextVariants.react").IGDSTextSection, {
            zeroMargin: !0,
            children: g
        }), n[27] = l, n[28] = g, n[29] = N) : N = n[29];
        var M;
        n[30] !== b || n[31] !== i.length || n[32] !== l ? (M = i.length > 0 && !l && u.jsx(r("PolarisClearSearchHistoryButton.react"), {
            clearSearchHistoryText: s._( /*BTDS*/ "Clear all"),
            onClearUserSearchHistory: b
        }), n[30] = b, n[31] = i.length, n[32] = l, n[33] = M) : M = n[33];
        var w;
        n[34] !== P || n[35] !== N || n[36] !== M ? (w = u.jsxs("div", babelHelpers.extends({}, P, {
            children: [N, M]
        })), n[34] = P, n[35] = N, n[36] = M, n[37] = w) : w = n[37];
        var A;
        return n[38] !== R || n[39] !== w ? (A = u.jsxs(u.Fragment, {
            children: [w, R]
        }), n[38] = R, n[39] = w, n[40] = A) : A = n[40], A
    }
    l.default = d
}), 226)