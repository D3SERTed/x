__d("IGCoreModal.react", ["IGDSControlledUserBlockingDialog.react", "IGDSThemeProvider.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["aboveContent", "aria-label", "backdropColor", "children", "className", "dangerouslySetClassName", "data-testid", "disablePopInAnimation", "isClosingRef", "isCriticalToPrivacyControls", "style"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = o("react-compiler-runtime").c(22),
            a, i, l, s, c, d, m;
        if (n[0] !== t) {
            var p = t.aboveContent,
                _ = t["aria-label"],
                f = t.backdropColor,
                g = t.children,
                h = t.className,
                y = t.dangerouslySetClassName,
                C = t["data-testid"],
                b = t.disablePopInAnimation,
                v = t.isClosingRef,
                S = t.isCriticalToPrivacyControls,
                R = t.style,
                L = babelHelpers.objectWithoutPropertiesLoose(t, e);
            a = p, i = g, l = h, s = C, c = b, m = R, d = L, n[0] = t, n[1] = a, n[2] = i, n[3] = l, n[4] = s, n[5] = c, n[6] = d, n[7] = m
        } else a = n[1], i = n[2], l = n[3], s = n[4], c = n[5], d = n[6], m = n[7];
        var E;
        n[8] !== m ? (E = babelHelpers.extends({
            display: "flex",
            flexDirection: "column",
            height: "100%",
            maxWidth: "100%"
        }, m), n[8] = m, n[9] = E) : E = n[9];
        var k;
        n[10] !== i || n[11] !== l || n[12] !== s || n[13] !== E ? (k = u.jsx("div", {
            className: l,
            "data-testid": void 0,
            style: E,
            children: i
        }), n[10] = i, n[11] = l, n[12] = s, n[13] = E, n[14] = k) : k = n[14];
        var I = k,
            T;
        n[15] !== a ? (T = u.jsx("div", {
            children: a
        }), n[15] = a, n[16] = T) : T = n[16];
        var D = T,
            x = c !== !0,
            $;
        return n[17] !== D || n[18] !== I || n[19] !== d || n[20] !== x ? ($ = u.jsx(r("IGDSThemeProvider.react"), {
            children: u.jsx(r("IGDSControlledUserBlockingDialog.react"), babelHelpers.extends({
                aboveContent: D,
                enablePopInAnimation: x
            }, d, {
                children: I
            }))
        }), n[17] = D, n[18] = I, n[19] = d, n[20] = x, n[21] = $) : $ = n[21], $
    }
    l.default = c
}), 98)