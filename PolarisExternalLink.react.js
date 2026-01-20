__d("PolarisExternalLink.react", ["PolarisLoggedOutCtaClickLogger", "PolarisNavigationUtils", "PolarisTrackingConstants", "URI", "polarisOnlyHandleSingleClick", "react", "react-compiler-runtime", "usePolarisPageID", "usePolarisTrackingLinkClickHandler"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["author_id", "children", "href", "ignoreDoubleClick", "leadGenFormID", "media_pk", "onClick", "page_id", "queryParams", "rel", "target"],
        s, u, c = u || (u = o("react"));

    function d(e, t) {
        var n = new(s || (s = r("URI")))(e);
        return n.setQueryData(babelHelpers.extends({}, n.getQueryData(), t)), n.toString()
    }

    function m(t) {
        var n = o("react-compiler-runtime").c(45),
            a, i, l, s, u, m, p, _, f, g, h, y;
        n[0] !== t ? (a = t.author_id, i = t.children, l = t.href, g = t.ignoreDoubleClick, s = t.leadGenFormID, u = t.media_pk, m = t.onClick, p = t.page_id, f = t.queryParams, h = t.rel, y = t.target, _ = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = i, n[3] = l, n[4] = s, n[5] = u, n[6] = m, n[7] = p, n[8] = _, n[9] = f, n[10] = g, n[11] = h, n[12] = y) : (a = n[1], i = n[2], l = n[3], s = n[4], u = n[5], m = n[6], p = n[7], _ = n[8], f = n[9], g = n[10], h = n[11], y = n[12]);
        var C = g === void 0 ? !1 : g,
            b = h === void 0 ? "nofollow noopener noreferrer" : h,
            v = y === void 0 ? "_blank" : y,
            S = r("usePolarisPageID")(),
            R;
        n[13] !== f ? (R = f != null ? f : {}, n[13] = f, n[14] = R) : R = n[14];
        var L;
        n[15] !== l || n[16] !== R ? (L = d(l, R), n[15] = l, n[16] = R, n[17] = L) : L = n[17];
        var E = L,
            k;
        n[18] !== a || n[19] !== s || n[20] !== u || n[21] !== m || n[22] !== p || n[23] !== v ? (k = function(t, n) {
            t.preventDefault(), m != null && m(), s == null && o("PolarisNavigationUtils").openExternalURL(n, v, p != null ? p : "", a, u)
        }, n[18] = a, n[19] = s, n[20] = u, n[21] = m, n[22] = p, n[23] = v, n[24] = k) : k = n[24];
        var I = k,
            T;
        n[25] !== I ? (T = o("polarisOnlyHandleSingleClick").onlyHandleSingleClick(function(e, t) {
            I(e, t)
        }), n[25] = I, n[26] = T) : T = n[26];
        var D = T,
            x;
        n[27] !== S || n[28] !== I || n[29] !== C || n[30] !== D ? (x = function(t, n) {
            o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("external_link", "contextual_cta", S), C ? (t.preventDefault(), D(t, n)) : I(t, n)
        }, n[27] = S, n[28] = I, n[29] = C, n[30] = D, n[31] = x) : x = n[31];
        var $ = x,
            P;
        n[32] !== E || n[33] !== $ ? (P = {
            href: E,
            offsite: !0,
            onClick: $
        }, n[32] = E, n[33] = $, n[34] = P) : P = n[34];
        var N = r("usePolarisTrackingLinkClickHandler")(P),
            M = N.trackedOnAuxiliaryClick,
            w = N.trackedOnClick,
            A = N.trackedOnContextMenu,
            F = C === !0 ? o("PolarisTrackingConstants").HANDLE_ONLY_SINGLE_CLICK : null,
            O;
        return n[35] !== i || n[36] !== E || n[37] !== _ || n[38] !== b || n[39] !== F || n[40] !== v || n[41] !== M || n[42] !== w || n[43] !== A ? (O = c.jsx("a", babelHelpers.extends({}, _, {
            href: E,
            name: F,
            onAuxClick: M,
            onClick: w,
            onContextMenu: A,
            rel: b,
            target: v,
            children: i
        })), n[35] = i, n[36] = E, n[37] = _, n[38] = b, n[39] = F, n[40] = v, n[41] = M, n[42] = w, n[43] = A, n[44] = O) : O = n[44], O
    }
    l.default = m
}), 98)