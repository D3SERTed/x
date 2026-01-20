__d("IGDSDialogContainer.react", ["BaseDialog.react", "BaseDialogLabelIDProvider", "BaseMultiPageView.react", "IGDSDialogPageLoadingState.react", "PolarisUA", "emptyFunction", "react", "react-compiler-runtime", "shouldUseIGDSPrismDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo,
        c = {
            anchor: {
                alignItems: "x1qjc9v5",
                maxHeight: "x1bwycvy",
                paddingTop: "x1x97wu9",
                paddingBottom: "xbr3nou",
                paddingInlineStart: "x135b78x",
                paddingInlineEnd: "x11lfxj5",
                paddingLeft: null,
                paddingRight: null,
                "@supports (padding: env(safe-area-inset-bottom, 0))_paddingBottom": "xqit15g",
                "@supports (padding: env(safe-area-inset-bottom, 0))_paddingTop": "x1bi8yb4",
                $$css: !0
            },
            card: {
                backgroundColor: "x1jx94hy",
                borderStartStartRadius: "x1bphaa0",
                borderStartEndRadius: "x18nydb4",
                borderEndEndRadius: "xcm95gh",
                borderEndStartRadius: "x1vsb9q8",
                clipPath: "x1gj8qfm",
                flexGrow: "x1iyjqo2",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                $$css: !0
            },
            cardPrism: {
                backgroundColor: "x1jx94hy",
                borderStartStartRadius: "x15fl9t6",
                borderStartEndRadius: "x1yw9sn2",
                borderEndEndRadius: "x1evh3fb",
                borderEndStartRadius: "x4giqqa",
                clipPath: "x1gj8qfm",
                flexGrow: "x1iyjqo2",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                "@media (max-width: 450px)_width": "x1kfdzhg",
                "@media (max-width: 735px)_maxWidth": "xw2d4lh",
                $$css: !0
            },
            dialog: {
                alignItems: "x1qjc9v5",
                borderStartStartRadius: "x1bphaa0",
                borderStartEndRadius: "x18nydb4",
                borderEndEndRadius: "xcm95gh",
                borderEndStartRadius: "x1vsb9q8",
                display: "x78zum5",
                overflowX: "x1plvlek",
                overflowY: "xryxfnj",
                $$css: !0
            },
            dialogMobile: {
                width: "xh8yej3",
                $$css: !0
            },
            dialogPrism: {
                alignItems: "x1qjc9v5",
                borderStartStartRadius: "x15fl9t6",
                borderStartEndRadius: "x1yw9sn2",
                borderEndEndRadius: "x1evh3fb",
                borderEndStartRadius: "x4giqqa",
                display: "x78zum5",
                overflowX: "x1plvlek",
                overflowY: "xryxfnj",
                "@media (max-width: 735px)_placeItems": "x14q99fr",
                $$css: !0
            }
        },
        d = {
            default: {
                maxWidth: "x1j9u4d2",
                minWidth: "x1klvvdw",
                width: "x1wqampe",
                $$css: !0
            },
            extraLarge: {
                maxWidth: "xnfiwf0",
                width: "xh8yej3",
                $$css: !0
            },
            large: {
                width: "xewp6mh",
                "@media (max-width: 735px)_alignSelf": "x13cs4ds",
                "@media (max-width: 735px)_flexGrow": "x1quol0o",
                "@media (max-width: 735px)_marginTop": "xwzhuwn",
                "@media (max-width: 735px)_marginInlineEnd": "x1ou96c",
                "@media (max-width: 735px)_marginBottom": "x1lvlso5",
                "@media (max-width: 735px)_marginInlineStart": "x1ja1j3x",
                "@media (max-width: 735px)_maxHeight": "xk2aghb",
                "@media (max-width: 735px)_overflowX": "x14pmy57",
                "@media (max-width: 735px)_overflowY": "xcaymy2",
                "@media (max-width: 735px)_width": "x16kswgo",
                $$css: !0
            },
            prismDefault: {
                maxHeight: "xqui1pq",
                minHeight: "x5mc7k8",
                width: "xewp6mh x19lxi20",
                $$css: !0
            }
        };

    function m(e) {
        var t = o("react-compiler-runtime").c(20),
            n = e.anchorXStyle,
            a = e["aria-label"],
            i = e.children,
            l = e.disableClosingWithMask,
            u = e.onClose,
            m = e.ref,
            p = e.size,
            _ = e.testid,
            f = l === void 0 ? !1 : l,
            g = p === void 0 ? "default" : p,
            h = u != null ? u : r("emptyFunction"),
            y;
        t[0] !== h ? (y = s.jsx(r("IGDSDialogPageLoadingState.react"), {
            onClose: h
        }), t[0] = h, t[1] = y) : y = t[1];
        var C = y,
            b = o("BaseDialogLabelIDProvider").useDialogLabelID(),
            v = r("shouldUseIGDSPrismDialog")(),
            S;
        t[2] !== n ? (S = [c.anchor, n], t[2] = n, t[3] = S) : S = t[3];
        var R = a == null ? b : void 0,
            L = u != null ? u : r("emptyFunction"),
            E = g === "default" && v ? d.prismDefault : d[g],
            k;
        t[4] === Symbol.for("react.memo_cache_sentinel") ? (k = o("PolarisUA").isMobile() && c.dialogMobile, t[4] = k) : k = t[4];
        var I;
        t[5] !== E ? (I = [v ? c.dialogPrism : c.dialog, E, k], t[5] = E, t[6] = I) : I = t[6];
        var T;
        t[7] !== i || t[8] !== C ? (T = s.jsx(r("BaseMultiPageView.react"), {
            fallback: C,
            xstyle: v ? c.cardPrism : c.card,
            children: i
        }), t[7] = i, t[8] = C, t[9] = T) : T = t[9];
        var D;
        return t[10] !== a || t[11] !== f || t[12] !== m || t[13] !== I || t[14] !== T || t[15] !== S || t[16] !== R || t[17] !== L || t[18] !== _ ? (D = s.jsx(r("BaseDialog.react"), {
            anchorXStyle: S,
            "aria-label": a,
            "aria-labelledby": R,
            disableClosingWithMask: f,
            onClose: L,
            ref: m,
            testid: void 0,
            xstyle: I,
            children: T
        }), t[10] = a, t[11] = f, t[12] = m, t[13] = I, t[14] = T, t[15] = S, t[16] = R, t[17] = L, t[18] = _, t[19] = D) : D = t[19], D
    }
    l.default = m
}), 98)