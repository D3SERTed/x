__d("PolarisSearchResultKeywordSection.react", ["fbt", "IGDSBox.react", "IGDSDivider.react", "IGDSText.react", "PolarisIGCoreButton.react", "PolarisReactRedux.react", "PolarisSearchResultItem.react", "polarisSearchSelectors", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useEffect,
        m = c.useState;

    function p(e) {
        var t = o("react-compiler-runtime").c(27),
            n = e.onClick,
            a = e.onFocus,
            i = e.onMouseEnter,
            l = e.results,
            c = e.selectedIndex,
            p = o("PolarisReactRedux.react").useSelector(o("polarisSearchSelectors").getCurrentSearchContent),
            _ = p.keywordPreviewNumber,
            f = m(_ != null ? _ : l.length),
            g = f[0],
            h = f[1],
            y = m(!1),
            C = y[0],
            b = y[1],
            v;
        t[0] !== g || t[1] !== l.length ? (v = function() {
            b(l.length > g)
        }, t[0] = g, t[1] = l.length, t[2] = v) : v = t[2];
        var S;
        t[3] !== g || t[4] !== l ? (S = [l, g], t[3] = g, t[4] = l, t[5] = S) : S = t[5], d(v, S);
        var R;
        if (t[6] !== g || t[7] !== n || t[8] !== a || t[9] !== i || t[10] !== l || t[11] !== c) {
            var L = l.slice(0, g),
                E;
            t[13] !== n || t[14] !== a || t[15] !== i || t[16] !== c ? (E = function(t, o) {
                return u.jsx(r("PolarisSearchResultItem.react"), {
                    index: o,
                    onClick: n,
                    onFocus: a,
                    onMouseEnter: i,
                    result: t,
                    selectedIndex: c
                }, o)
            }, t[13] = n, t[14] = a, t[15] = i, t[16] = c, t[17] = E) : E = t[17], R = L.map(E), t[6] = g, t[7] = n, t[8] = a, t[9] = i, t[10] = l, t[11] = c, t[12] = R
        } else R = t[12];
        var k = R,
            I;
        t[18] !== l.length ? (I = function() {
            h(l.length), b(!1)
        }, t[18] = l.length, t[19] = I) : I = t[19];
        var T = I,
            D;
        t[20] !== C || t[21] !== T ? (D = C && u.jsx(r("IGDSBox.react"), {
            direction: "row",
            justifyContent: "start",
            paddingX: 5,
            paddingY: 4,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreButton.react"), {
                borderless: !0,
                onClick: T,
                children: u.jsx(r("IGDSText.react"), {
                    color: "secondaryText",
                    weight: "normal",
                    children: s._( /*BTDS*/ "See more...")
                })
            })
        }), t[20] = C, t[21] = T, t[22] = D) : D = t[22];
        var x;
        t[23] === Symbol.for("react.memo_cache_sentinel") ? (x = u.jsx(r("IGDSDivider.react"), {}), t[23] = x) : x = t[23];
        var $;
        return t[24] !== k || t[25] !== D ? ($ = u.jsxs(r("IGDSBox.react"), {
            position: "relative",
            children: [k, D, x]
        }), t[24] = k, t[25] = D, t[26] = $) : $ = t[26], $
    }
    l.default = p
}), 226)