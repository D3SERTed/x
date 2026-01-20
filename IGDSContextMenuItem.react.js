__d("IGDSContextMenuItem.react", ["IGDSChevronIcon.react", "IGDSListItem.react", "IGDSText.react", "PolarisGenericStrings", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            hoverOverlay: {
                backgroundColor: "xks8skl",
                $$css: !0
            }
        },
        c = 18;

    function d(e) {
        var t = o("react-compiler-runtime").c(25),
            n = e.addOnBottom,
            a = e.addOnEnd,
            i = e.delimiter,
            l = e.icon,
            c = e.linkProps,
            d = e.newSection,
            m = e.onHoverIn,
            p = e.onHoverOut,
            _ = e.onPress,
            f = e.onPressIn,
            g = e.overlayDisabled,
            h = e.overlayRadius,
            y = e.showEndChevron,
            C = e.testid,
            b = e.title,
            v = e.titleProps,
            S = e.xstyle,
            R = i === void 0 ? !1 : i,
            L = d === void 0 ? !1 : d,
            E = g === void 0 ? !1 : g,
            k = h === void 0 ? 8 : h,
            I = y === void 0 ? !1 : y,
            T;
        t[0] !== R || t[1] !== L ? (T = L || R ? s.jsx("div", babelHelpers.extends({}, {
            0: {},
            2: {
                className: "x1pylafk xols6we x1xmf6yo x1w5wx5t x1e56ztr x1qfufaz"
            },
            1: {
                className: "x1y3jaa6 x28ko6u x1xmf6yo x1w5wx5t x1e56ztr x1qfufaz"
            },
            3: {
                className: "x1y3jaa6 x28ko6u x1xmf6yo x1w5wx5t x1e56ztr x1qfufaz"
            }
        } [!!L << 1 | !!R << 0])) : null, t[0] = R, t[1] = L, t[2] = T) : T = t[2];
        var D = T,
            x;
        t[3] !== I ? (x = I ? s.jsx(r("IGDSChevronIcon.react"), {
            alt: o("PolarisGenericStrings").RIGHT_CHEVRON,
            color: "ig-tertiary-icon",
            direction: "next",
            size: 12
        }) : void 0, t[3] = I, t[4] = x) : x = t[4];
        var $ = x,
            P = a || $,
            N;
        t[5] !== b || t[6] !== v ? (N = s.jsx(r("IGDSText.react"), babelHelpers.extends({
            maxLines: 1,
            weight: "normal",
            zeroMargin: !0
        }, v, {
            children: b
        })), t[5] = b, t[6] = v, t[7] = N) : N = t[7];
        var M;
        t[8] !== n || t[9] !== l || t[10] !== c || t[11] !== m || t[12] !== p || t[13] !== _ || t[14] !== f || t[15] !== E || t[16] !== k || t[17] !== P || t[18] !== N || t[19] !== C || t[20] !== S ? (M = s.jsx(r("IGDSListItem.react"), {
            addOnBottom: n,
            addOnEnd: P,
            addOnStart: l,
            linkProps: c,
            onHoverIn: m,
            onHoverOut: p,
            onPress: _,
            onPressIn: f,
            overlayDisabled: E,
            overlayHoveredStyle: u.hoverOverlay,
            overlayRadius: k,
            paddingY: 4,
            testid: void 0,
            title: N,
            xstyle: S
        }), t[8] = n, t[9] = l, t[10] = c, t[11] = m, t[12] = p, t[13] = _, t[14] = f, t[15] = E, t[16] = k, t[17] = P, t[18] = N, t[19] = C, t[20] = S, t[21] = M) : M = t[21];
        var w;
        return t[22] !== D || t[23] !== M ? (w = s.jsxs(s.Fragment, {
            children: [D, M]
        }), t[22] = D, t[23] = M, t[24] = w) : w = t[24], w
    }
    l.ICON_SIZE = c, l.IGDSContextMenuItem = d
}), 98)