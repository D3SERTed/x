__d("PolarisIGCoreSheetOrModal", ["IGCoreModal.react", "IGDSBox.react", "IGDSThemeProvider.react", "InstagramWebBloksDialogContext.react", "PolarisIGCoreModalHeader.react", "PolarisIGCoreSheet.react", "PolarisUA", "polarisWithForwardRef.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext,
        c = 400;

    function d(e) {
        var t = o("react-compiler-runtime").c(41),
            n = e.children,
            a = e.closeButtonPosition,
            i = e["data-testid"],
            l = e.desktopMaxHeight,
            d = e.forwardedRef,
            _ = e.headerLeftAlign,
            f = e.headerSize,
            g = e.headerStartAdornment,
            h = e.hideCloseButton,
            y = e.isModalOverlayTransparent,
            C = e.isVisible,
            b = e.modalClassName,
            v = e.modalStyle,
            S = e.onBack,
            R = e.onClose,
            L = e.size,
            E = e.stops,
            k = e.title,
            I = l === void 0 ? c : l,
            T = u(r("InstagramWebBloksDialogContext.react")),
            D;
        t[0] !== T || t[1] !== R ? (D = function() {
            T == null || T.onClose(), R()
        }, t[0] = T, t[1] = R, t[2] = D) : D = t[2];
        var x = D;
        if (o("PolarisUA").isMobile()) {
            var $ = C != null ? C : !0,
                P;
            t[3] !== n || t[4] !== g || t[5] !== S || t[6] !== k ? (P = function(t) {
                return s.jsx(m, {
                    headerStartAdornment: g,
                    height: t,
                    onBack: S,
                    title: k,
                    children: n
                })
            }, t[3] = n, t[4] = g, t[5] = S, t[6] = k, t[7] = P) : P = t[7];
            var N;
            return t[8] !== d || t[9] !== x || t[10] !== E || t[11] !== $ || t[12] !== P || t[13] !== i ? (N = s.jsx(r("IGDSThemeProvider.react"), {
                children: s.jsx(r("PolarisIGCoreSheet.react"), {
                    "data-testid": void 0,
                    isVisible: $,
                    onClose: x,
                    ref: d,
                    stops: E,
                    children: P
                })
            }), t[8] = d, t[9] = x, t[10] = E, t[11] = $, t[12] = P, t[13] = i, t[14] = N) : N = t[14], N
        }
        var M = y === !0 && p.transparentBackground,
            w = C != null ? C : !0,
            A;
        t[15] !== x || t[16] !== _ || t[17] !== f || t[18] !== g || t[19] !== h || t[20] !== S || t[21] !== k ? (A = k != null || S != null ? s.jsx(r("PolarisIGCoreModalHeader.react"), {
            leftAlign: _,
            onBack: S,
            onClose: h === !0 ? null : x,
            size: f,
            startAdornment: g,
            children: k
        }) : null, t[15] = x, t[16] = _, t[17] = f, t[18] = g, t[19] = h, t[20] = S, t[21] = k, t[22] = A) : A = t[22];
        var F;
        t[23] !== n ? (F = s.jsx(r("IGDSBox.react"), {
            flex: "grow",
            overflow: "auto",
            position: "relative",
            children: n
        }), t[23] = n, t[24] = F) : F = t[24];
        var O;
        t[25] !== I || t[26] !== A || t[27] !== F ? (O = s.jsxs(r("IGDSBox.react"), {
            maxHeight: I,
            position: "relative",
            children: [A, F]
        }), t[25] = I, t[26] = A, t[27] = F, t[28] = O) : O = t[28];
        var B;
        return t[29] !== a || t[30] !== d || t[31] !== x || t[32] !== y || t[33] !== b || t[34] !== v || t[35] !== L || t[36] !== M || t[37] !== w || t[38] !== O || t[39] !== i ? (B = s.jsx(r("IGCoreModal.react"), {
            className: b,
            closeButtonPosition: a,
            "data-testid": void 0,
            innerContentXStyle: M,
            isOverlayTransparent: y,
            isVisible: w,
            onClose: x,
            ref: d,
            size: L,
            style: v,
            children: O
        }), t[29] = a, t[30] = d, t[31] = x, t[32] = y, t[33] = b, t[34] = v, t[35] = L, t[36] = M, t[37] = w, t[38] = O, t[39] = i, t[40] = B) : B = t[40], B
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(12),
            n = e.children,
            a = e.headerStartAdornment,
            i = e.height,
            l = e.onBack,
            u = e.title,
            c;
        t[0] !== a || t[1] !== l || t[2] !== u ? (c = u != null || l != null || a != null ? s.jsx(r("PolarisIGCoreModalHeader.react"), {
            onBack: l,
            startAdornment: a,
            children: u
        }) : null, t[0] = a, t[1] = l, t[2] = u, t[3] = c) : c = t[3];
        var d = c,
            m;
        t[4] !== n || t[5] !== i ? (m = typeof n == "function" ? n(i) : n, t[4] = n, t[5] = i, t[6] = m) : m = t[6];
        var p;
        t[7] !== m ? (p = s.jsx(r("IGDSBox.react"), {
            flex: "grow",
            overflow: "auto",
            position: "relative",
            children: m
        }), t[7] = m, t[8] = p) : p = t[8];
        var _;
        return t[9] !== d || t[10] !== p ? (_ = s.jsxs(s.Fragment, {
            children: [d, p]
        }), t[9] = d, t[10] = p, t[11] = _) : _ = t[11], _
    }
    var p = {
            transparentBackground: {
                backgroundColor: "xjbqb8w",
                $$css: !0
            }
        },
        _ = r("polarisWithForwardRef.react")(d);
    l.DEFAULT_CONTAINER_MAX_HEIGHT = c, l.IGCoreSheetOrModal = _
}), 98)