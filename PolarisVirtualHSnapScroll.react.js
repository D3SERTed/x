__d("PolarisVirtualHSnapScroll.react", ["DangerouslyAccessReactElementInternals_DO_NOT_USE_IN_NEW_CODE", "PolarisHSnapScroll.react", "PolarisHSnapScrollHooks.react", "PolarisVirtualHSnapScrollComponents.react", "PolarisVirtualHSnapScrollHooks.react", "react", "react-compiler-runtime", "useGlobalKeyCommands", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["autoScrollOnFocus", "children", "enableMouseSwipe", "gutterWidth", "initialIndex", "initialNextPagerVisibleGuess", "initialPreviousPagerVisibleGuess", "initialVisibleItemsGuess", "itemWidth", "navigationCommands", "overscan", "scrollRef", "setScrollRefMounted", "onVisibilityChange"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useLayoutEffect,
        m = c.useRef;

    function p(t) {
        var n = o("react-compiler-runtime").c(55),
            a, i, l, s, c, p, _, f, g, h, y, C, b, v, S;
        n[0] !== t ? (b = t.autoScrollOnFocus, i = t.children, l = t.enableMouseSwipe, v = t.gutterWidth, s = t.initialIndex, c = t.initialNextPagerVisibleGuess, p = t.initialPreviousPagerVisibleGuess, _ = t.initialVisibleItemsGuess, f = t.itemWidth, g = t.navigationCommands, S = t.overscan, y = t.scrollRef, C = t.setScrollRefMounted, h = t.onVisibilityChange, a = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = i, n[3] = l, n[4] = s, n[5] = c, n[6] = p, n[7] = _, n[8] = f, n[9] = g, n[10] = h, n[11] = y, n[12] = C, n[13] = b, n[14] = v, n[15] = S) : (a = n[1], i = n[2], l = n[3], s = n[4], c = n[5], p = n[6], _ = n[7], f = n[8], g = n[9], h = n[10], y = n[11], C = n[12], b = n[13], v = n[14], S = n[15]);
        var R = b === void 0 ? !0 : b,
            L = v === void 0 ? 0 : v,
            E = S === void 0 ? 5 : S,
            k = i.length,
            I = m(null),
            T = o("PolarisHSnapScrollHooks.react").useHSnapScrollFocusCallback(I),
            D;
        n[16] !== L || n[17] !== s || n[18] !== _ || n[19] !== k || n[20] !== f || n[21] !== h || n[22] !== E ? (D = {
            gutterWidth: L,
            initialIndex: s,
            initialVisibleItemsGuess: _,
            itemCount: k,
            itemWidth: f,
            onVisibilityChange: h,
            overscan: E
        }, n[16] = L, n[17] = s, n[18] = _, n[19] = k, n[20] = f, n[21] = h, n[22] = E, n[23] = D) : D = n[23];
        var x = o("PolarisVirtualHSnapScrollHooks.react").useVirtualHSnapScroll(D),
            $ = x.gutter,
            P = x.handleVisibilityChange,
            N = x.items,
            M;
        if (n[24] !== R || n[25] !== i || n[26] !== T || n[27] !== N) {
            var w;
            n[29] !== R || n[30] !== i || n[31] !== T ? (w = function(t, n) {
                var e = n.index,
                    a = n.x,
                    l = i[e];
                return l && t.push(u.jsx(o("PolarisVirtualHSnapScrollComponents.react").VirtualHSnapScrollListItem, {
                    onFocus: R === !0 ? function() {
                        return T(e)
                    } : void 0,
                    x: a,
                    children: l
                }, r("DangerouslyAccessReactElementInternals_DO_NOT_USE_IN_NEW_CODE")(l).key)), t
            }, n[29] = R, n[30] = i, n[31] = T, n[32] = w) : w = n[32], M = N.reduce(w, []), n[24] = R, n[25] = i, n[26] = T, n[27] = N, n[28] = M
        } else M = n[28];
        var A = M,
            F = r("useMergeRefs")(y, I),
            O = m(null),
            B, W;
        n[33] === Symbol.for("react.memo_cache_sentinel") ? (B = function() {
            if (O.current != null) {
                var e, t = O.current.offsetWidth;
                (e = I.current) == null || e.setWidth(t)
            }
        }, W = [O], n[33] = B, n[34] = W) : (B = n[33], W = n[34]), d(B, W);
        var q;
        n[35] !== g ? (q = g != null ? g : [], n[35] = g, n[36] = q) : q = n[36], r("useGlobalKeyCommands")(q);
        var U;
        n[37] !== $ ? (U = $ && u.jsx(o("PolarisVirtualHSnapScrollComponents.react").VirtualHSnapScrollGutter, babelHelpers.extends({}, $)), n[37] = $, n[38] = U) : U = n[38];
        var V;
        n[39] !== A || n[40] !== U ? (V = u.jsxs(o("PolarisVirtualHSnapScrollComponents.react").VirtualHSnapScrollList, {
            children: [U, A]
        }), n[39] = A, n[40] = U, n[41] = V) : V = n[41];
        var H;
        return n[42] !== a || n[43] !== l || n[44] !== L || n[45] !== P || n[46] !== s || n[47] !== c || n[48] !== p || n[49] !== k || n[50] !== f || n[51] !== F || n[52] !== C || n[53] !== V ? (H = u.jsx(r("PolarisHSnapScroll.react"), babelHelpers.extends({}, a, {
            elementRef: O,
            enableMouseSwipe: l,
            gutterWidth: L,
            initialIndex: s,
            initialNextPagerVisibleGuess: c,
            initialPreviousPagerVisibleGuess: p,
            itemCount: k,
            itemWidth: f,
            onVisibilityChange: P,
            ref: F,
            setScrollRefMounted: C,
            children: V
        })), n[42] = a, n[43] = l, n[44] = L, n[45] = P, n[46] = s, n[47] = c, n[48] = p, n[49] = k, n[50] = f, n[51] = F, n[52] = C, n[53] = V, n[54] = H) : H = n[54], H
    }
    l.default = p
}), 98)