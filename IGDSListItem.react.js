__d("IGDSListItem.react", ["fbt", "BaseListCell.react", "CometPressable.react", "IGDSBox.react", "IGDSText.react", "IGDSTextVariants.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            defaultOverlayHoveredStyle: {
                backgroundColor: "xz7a0tf",
                $$css: !0
            },
            root: {
                borderStartStartRadius: "x1qnrgzn",
                borderStartEndRadius: "x1cek8b2",
                borderEndEndRadius: "xb10e19",
                borderEndStartRadius: "x19rwo8q",
                display: "x1lliihq",
                maxWidth: "x193iq5w",
                width: "xh8yej3",
                $$css: !0
            }
        },
        d = {
            color: "primaryText",
            maxLines: 1,
            size: "body",
            weight: "semibold"
        };

    function m(e) {
        var t = o("react-compiler-runtime").c(42),
            n = e.addOnBottom,
            a = e.addOnEnd,
            i = e.addOnStart,
            l = e.addOnStartVerticalAlign,
            m = e.backgroundColor,
            p = e.context,
            _ = e.cursorDisabled,
            f = e.disabled,
            g = e.linkProps,
            h = e.maxLinesSubtitle,
            y = e.onHoverIn,
            C = e.onHoverOut,
            b = e.onPress,
            v = e.onPressIn,
            S = e.overlayDisabled,
            R = e.overlayHoveredStyle,
            L = e.overlayRadius,
            E = e.paddingX,
            k = e.paddingY,
            I = e.ref,
            T = e.subtitle,
            D = e.testid,
            x = e.textAlign,
            $ = e.title,
            P = e.xstyle,
            N = l === void 0 ? "center" : l,
            M = _ === void 0 ? !1 : _,
            w = f === void 0 ? !1 : f,
            A = h === void 0 ? 1 : h,
            F = S === void 0 ? !0 : S,
            O = E === void 0 ? 4 : E,
            B = k === void 0 ? 2 : k,
            W = x === void 0 ? "start" : x,
            q;
        t[0] !== a ? (q = a != null && u.jsx(r("IGDSBox.react"), {
            direction: "row",
            display: "flex",
            flex: "shrink",
            marginStart: 3,
            children: a
        }), t[0] = a, t[1] = q) : q = t[1];
        var U;
        t[2] !== i ? (U = i != null && u.jsx(r("IGDSBox.react"), {
            marginEnd: 3,
            children: i
        }), t[2] = i, t[3] = U) : U = t[3];
        var V;
        t[4] !== $ ? (V = typeof $ == "string" || s.isFbtInstance($) ? u.jsx(r("IGDSText.react"), babelHelpers.extends({}, d, {
            zeroMargin: !0,
            children: $
        })) : $, t[4] = $, t[5] = V) : V = t[5];
        var H;
        t[6] !== A || t[7] !== T ? (H = T != null && u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "secondaryText",
            maxLines: A,
            zeroMargin: !0,
            children: T
        }), t[6] = A, t[7] = T, t[8] = H) : H = t[8];
        var G;
        t[9] !== p ? (G = p != null && u.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
            color: "secondaryText",
            maxLines: 1,
            zeroMargin: !0,
            children: p
        }), t[9] = p, t[10] = G) : G = t[10];
        var z;
        t[11] !== V || t[12] !== H || t[13] !== G || t[14] !== W ? (z = u.jsxs(r("IGDSBox.react"), {
            alignItems: W,
            direction: "column",
            display: "flex",
            flex: "grow",
            children: [V, H, G]
        }), t[11] = V, t[12] = H, t[13] = G, t[14] = W, t[15] = z) : z = t[15];
        var j;
        t[16] !== N || t[17] !== U || t[18] !== z || t[19] !== q ? (j = u.jsx(r("BaseListCell.react"), {
            addOnEnd: q,
            addOnEndVerticalAlign: "center",
            addOnStart: U,
            addOnStartVerticalAlign: N,
            content: z
        }), t[16] = N, t[17] = U, t[18] = z, t[19] = q, t[20] = j) : j = t[20];
        var K;
        t[21] !== O || t[22] !== B || t[23] !== j || t[24] !== P ? (K = u.jsx(r("IGDSBox.react"), {
            paddingX: O,
            paddingY: B,
            xstyle: P,
            children: j
        }), t[21] = O, t[22] = B, t[23] = j, t[24] = P, t[25] = K) : K = t[25];
        var Q = K,
            X;
        return t[26] !== n || t[27] !== m || t[28] !== Q || t[29] !== M || t[30] !== w || t[31] !== g || t[32] !== y || t[33] !== C || t[34] !== b || t[35] !== v || t[36] !== F || t[37] !== R || t[38] !== L || t[39] !== I || t[40] !== D ? (X = b || g ? u.jsxs(r("CometPressable.react"), {
            cursorDisabled: M,
            disabled: w,
            linkProps: g,
            onHoverIn: y,
            onHoverOut: C,
            onPress: b,
            onPressIn: v,
            overlayDisabled: F,
            overlayFocusRingPosition: "inset",
            overlayHoveredStyle: R != null ? R : c.defaultOverlayHoveredStyle,
            overlayRadius: L != null ? L : void 0,
            ref: I,
            style: m != null ? {
                backgroundColor: "rgb(var(--" + m + "))"
            } : void 0,
            testid: void 0,
            xstyle: c.root,
            children: [Q, n]
        }) : u.jsxs("div", {
            className: "x1qnrgzn x1cek8b2 xb10e19 x19rwo8q x1lliihq x193iq5w xh8yej3",
            "data-testid": void 0,
            style: m != null ? {
                backgroundColor: "rgb(var(--" + m + "))"
            } : void 0,
            children: [Q, n]
        }), t[26] = n, t[27] = m, t[28] = Q, t[29] = M, t[30] = w, t[31] = g, t[32] = y, t[33] = C, t[34] = b, t[35] = v, t[36] = F, t[37] = R, t[38] = L, t[39] = I, t[40] = D, t[41] = X) : X = t[41], X
    }
    l.default = m
}), 98)