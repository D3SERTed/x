__d("usePolarisFastLinkProps", ["cx", "ConstUriUtils", "PolarisNavigationUtils", "PolarisTrackingConstants", "QueryParamHelpers", "joinClasses", "react", "react-compiler-runtime", "usePolarisTrackingLinkClickHandler"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["canTabFocus", "className", "data-testid", "display", "href", "linkRef", "onClick", "onMouseEnter", "onMouseLeave", "params", "productAttribution", "role", "shouldOpenModal", "state", "style_DEPRECATED", "target"],
        u, c = (u || (u = o("react"))).useCallback;

    function d(t) {
        var n = o("react-compiler-runtime").c(55),
            a, i, l, s, u, c, d, m, p, _, f, g, h, y, C, b, v;
        n[0] !== t ? (a = t.canTabFocus, i = t.className, v = t["data-testid"], C = t.display, _ = t.href, l = t.linkRef, s = t.onClick, u = t.onMouseEnter, c = t.onMouseLeave, d = t.params, m = t.productAttribution, f = t.role, g = t.shouldOpenModal, h = t.state, y = t.style_DEPRECATED, b = t.target, p = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = i, n[3] = l, n[4] = s, n[5] = u, n[6] = c, n[7] = d, n[8] = m, n[9] = p, n[10] = _, n[11] = f, n[12] = g, n[13] = h, n[14] = y, n[15] = C, n[16] = b, n[17] = v) : (a = n[1], i = n[2], l = n[3], s = n[4], u = n[5], c = n[6], d = n[7], m = n[8], p = n[9], _ = n[10], f = n[11], g = n[12], h = n[13], y = n[14], C = n[15], b = n[16], v = n[17]);
        var S = C === void 0 ? "inline" : C,
            R;
        if (n[18] !== d || n[19] !== _) {
            var L, E, k = _ == null ? null : (L = o("QueryParamHelpers").addInPersistentQueryParams(o("ConstUriUtils").getUri(_))) == null ? void 0 : L.addQueryParams(new Map(Object.entries(d != null ? d : {})));
            R = (E = k == null ? void 0 : k.toString()) != null ? E : "#", n[18] = d, n[19] = _, n[20] = R
        } else R = n[20];
        var I = R,
            T;
        n[21] !== I || n[22] !== s || n[23] !== b ? (T = function(t) {
            if (s == null || s(t), !t.isDefaultPrevented() && b !== "_top") {
                if (t.metaKey || t.ctrlKey || b === "_blank") {
                    o("PolarisNavigationUtils").openURLWithFullPageReload(I, {
                        openInNewTab: !0
                    }), t.preventDefault();
                    return
                }
                t.preventDefault()
            }
        }, n[21] = I, n[22] = s, n[23] = b, n[24] = T) : T = n[24];
        var D = T,
            x;
        n[25] !== u || n[26] !== p ? (x = function(t) {
            u == null || u(), p.onHoverStart == null || p.onHoverStart(t)
        }, n[25] = u, n[26] = p, n[27] = x) : x = n[27];
        var $ = x,
            P;
        n[28] !== c || n[29] !== p ? (P = function(t) {
            c == null || c(), p.onHoverEnd == null || p.onHoverEnd(t)
        }, n[28] = c, n[29] = p, n[30] = P) : P = n[30];
        var N = P,
            M;
        n[31] !== D || n[32] !== I ? (M = {
            href: I,
            offsite: !1,
            onClick: D
        }, n[31] = D, n[32] = I, n[33] = M) : M = n[33];
        var w = r("usePolarisTrackingLinkClickHandler")(M),
            A = w.trackedOnClick,
            F = w.trackedOnContextMenu,
            O;
        n[34] !== i ? (O = r("joinClasses")(i, "_a6hd"), n[34] = i, n[35] = O) : O = n[35];
        var B = g === !0,
            W = f === "alert" ? void 0 : f,
            q = d != null && o("PolarisTrackingConstants").EVENT_TRACE_ID in d,
            U;
        return n[36] !== a || n[37] !== S || n[38] !== N || n[39] !== $ || n[40] !== I || n[41] !== l || n[42] !== m || n[43] !== p || n[44] !== h || n[45] !== y || n[46] !== q || n[47] !== O || n[48] !== B || n[49] !== W || n[50] !== b || n[51] !== v || n[52] !== A || n[53] !== F ? (U = babelHelpers.extends({
            className_DEPRECATED: O,
            display: S,
            focusable: a,
            href: I,
            onClick: A,
            onContextMenu: F,
            onHoverEnd: N,
            onHoverStart: $,
            passthroughProps: h,
            preventLocalNavigation: B,
            productAttribution: m,
            ref: l,
            role: W,
            style: y,
            suppressHydrationWarning: q,
            target: b,
            testid: v
        }, p), n[36] = a, n[37] = S, n[38] = N, n[39] = $, n[40] = I, n[41] = l, n[42] = m, n[43] = p, n[44] = h, n[45] = y, n[46] = q, n[47] = O, n[48] = B, n[49] = W, n[50] = b, n[51] = v, n[52] = A, n[53] = F, n[54] = U) : U = n[54], U
    }
    l.default = d
}), 98)