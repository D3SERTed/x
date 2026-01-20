__d("PolarisLoggedOutDialogV2Container", ["IGDSBox.react", "IGDSDialogBackwardsCompatibilityWrapper.react", "IGDSDialogLegacy.react", "PolarisLoggedOutUpsellExposureV2", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            dialog: {
                borderStartStartRadius: "x51soum",
                borderStartEndRadius: "x1p52sp3",
                borderEndEndRadius: "xkyogvf",
                borderEndStartRadius: "xluoswm",
                $$css: !0
            },
            dialogContainer: {
                marginBottom: "xat24cr",
                marginInlineEnd: "x11t971q",
                marginInlineStart: "xvc5jky",
                marginTop: "xdj266r",
                maxHeight: "xdnzh0y",
                maxWidth: "x1n7qst7 x1x903rt",
                minHeight: "x5mc7k8",
                $$css: !0
            },
            noPortalWrapper: {
                display: "x78zum5",
                height: "x5yr21d",
                justifyContent: "xl56j7k",
                position: "xixxii4",
                top: "x13vifvy",
                width: "xh8yej3",
                zIndex: "x1355qak",
                $$css: !0
            },
            verticallyCentered: {
                alignItems: "x6s0dn4",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(18),
            n = e.children,
            a = e.closeButtonPosition,
            i = e.disableClosingWithMask,
            l = e.noPortal,
            c = e.onDismiss,
            d = e.size,
            m = i === void 0 ? !1 : i,
            p = l === void 0 ? !1 : l,
            _ = r("PolarisLoggedOutUpsellExposureV2").mweb.show_centered_landing_dialog,
            f = r("PolarisLoggedOutUpsellExposureV2").mweb.show_mweb_upsell_dismiss_in_body,
            g;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (g = [u.dialogContainer, _ && u.verticallyCentered], t[0] = g) : g = t[0];
        var h = a != null ? a : d !== "default" || f ? "body" : "background",
            y = d !== "default",
            C = d !== "default" ? 480 : void 0,
            b = d !== "default" ? 12 : 6,
            v = d !== "default" ? 12 : 7,
            S;
        t[1] !== n || t[2] !== C || t[3] !== b || t[4] !== v ? (S = s.jsx(r("IGDSBox.react"), {
            alignItems: "stretch",
            direction: "column",
            flex: "grow",
            minHeight: C,
            paddingX: b,
            paddingY: v,
            children: n
        }), t[1] = n, t[2] = C, t[3] = b, t[4] = v, t[5] = S) : S = t[5];
        var R;
        t[6] !== m || t[7] !== c || t[8] !== d || t[9] !== h || t[10] !== y || t[11] !== S ? (R = s.jsx(r("IGDSDialogLegacy.react"), {
            anchorXStyle: g,
            closeButtonPosition: h,
            disableClosingWithMask: m,
            fixedWidth: y,
            onClose: c,
            size: d,
            xStyle: u.dialog,
            children: S
        }), t[6] = m, t[7] = c, t[8] = d, t[9] = h, t[10] = y, t[11] = S, t[12] = R) : R = t[12];
        var L = R;
        if (p === !0) {
            var E;
            t[13] === Symbol.for("react.memo_cache_sentinel") ? (E = s.jsx("div", {
                className: "x1ey2m1c xtijo5x x1o0tod xixxii4 x13vifvy x1h0vfkc"
            }), t[13] = E) : E = t[13];
            var k;
            return t[14] !== L ? (k = s.jsxs(r("IGDSBox.react"), {
                xstyle: u.noPortalWrapper,
                children: [E, L]
            }), t[14] = L, t[15] = k) : k = t[15], k
        }
        var I;
        return t[16] !== L ? (I = s.jsx(r("IGDSDialogBackwardsCompatibilityWrapper.react"), {
            children: L
        }), t[16] = L, t[17] = I) : I = t[17], I
    }
    l.default = c
}), 98)