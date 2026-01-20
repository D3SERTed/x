__d("XMDSDialogContainer.react", ["BaseDialog.react", "BaseDialogLabelIDProvider", "BaseMultiPageView.react", "CDSThemeConfig", "CometThemeInfraUtils", "XMDSDialogPageLoadingState.react", "emptyFunction", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useMemo,
        c = {
            anchor: {
                alignItems: "x1qjc9v5",
                maxHeight: "x1bwycvy",
                minHeight: "x1jee029",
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
            anchorBottomSheet: {
                "@media (max-width: 679px)_paddingBottom": "x1eevrrt",
                "@media (max-width: 679px)_touchAction": "x15ypxgc",
                $$css: !0
            },
            anchorMinHeight: {
                "@media (max-height: 488px)_minHeight": "x1roekcs",
                "@media (max-height: 488px)_paddingTop": "x10hnfgj",
                "@media (max-height: 488px)_paddingBottom": "x1k7oykt",
                "@media (max-width: 679px)_maxHeight": "x1jxyteu",
                "@media (max-width: 679px)_minHeight": "xwnxf6m",
                $$css: !0
            },
            card: {
                backgroundColor: "x1jx94hy",
                borderStartStartRadius: "xazwl86",
                borderStartEndRadius: "x1hl0hii",
                borderEndEndRadius: "x1aq6byr",
                borderEndStartRadius: "x2k6n7x",
                clipPath: "xkahi35",
                flexGrow: "x1iyjqo2",
                position: "x1n2onr6",
                "@media (max-width: 679px)_boxShadow": "x1likypf",
                "@media (max-width: 679px)_overflowX": "x1e9k66k",
                "@media (max-width: 679px)_overflowY": "x12l8kdc",
                $$css: !0
            },
            dialog: {
                alignItems: "x1qjc9v5",
                borderStartStartRadius: "xazwl86",
                borderStartEndRadius: "x1hl0hii",
                borderEndEndRadius: "x1aq6byr",
                borderEndStartRadius: "x2k6n7x",
                boxShadow: "x104qc98",
                display: "x78zum5",
                overflowX: "x1plvlek",
                overflowY: "xryxfnj",
                width: "xh8yej3",
                $$css: !0
            },
            dialogBottomSheet: {
                "@media (max-width: 679px)_borderEndEndRadius": "xpyx08",
                "@media (max-width: 679px)_borderEndStartRadius": "xz71k5e",
                $$css: !0
            },
            fitToSize: {
                minHeight: "xsjhvl8",
                $$css: !0
            },
            root: {
                "@media (max-width: 679px)_justifyContent": "x3l4zpa",
                $$css: !0
            },
            rootBottomSheet: {
                "@media (max-width: 679px)_justifyContent": "x9a67hx",
                $$css: !0
            },
            rootMinHeight: {
                "@media (max-width: 679px)_justifyContent": "xshlqvt",
                $$css: !0
            }
        },
        d = {
            medium: {
                maxWidth: "xrgej4m",
                $$css: !0
            },
            small: {
                maxWidth: "xrlsmeg",
                $$css: !0
            }
        };

    function m(e) {
        var t = e.ref,
            n = e.anchorXStyle,
            a = e["aria-label"],
            i = e.children,
            l = e.disableClosingWithMask,
            m = l === void 0 ? !1 : l,
            p = e.enableBottomSheetBehavior,
            _ = p === void 0 ? !1 : p,
            f = e.fitToSize,
            g = f === void 0 ? !1 : f,
            h = e.mobileFullHeight,
            y = h === void 0 ? !0 : h,
            C = e.onClose,
            b = e.size,
            v = b === void 0 ? "small" : b,
            S = e.testid,
            R = u(function() {
                return s.jsx(r("XMDSDialogPageLoadingState.react"), {
                    onClose: C != null ? C : r("emptyFunction")
                })
            }, [C]),
            L = o("BaseDialogLabelIDProvider").useDialogHeaderID(),
            E = [c.anchor, n];
        return s.jsx(r("BaseDialog.react"), {
            anchorXStyle: [E, g && c.fitToSize, y && c.anchorMinHeight, _ && c.anchorBottomSheet],
            "aria-label": a,
            "aria-labelledby": a == null ? L : void 0,
            disableClosingWithMask: m,
            enableBottomSheetBehavior: _,
            onClose: C != null ? C : r("emptyFunction"),
            ref: t,
            rootXStyle: [c.root, !y && c.rootMinHeight, _ && c.rootBottomSheet],
            testid: void 0,
            themeConfig: o("CometThemeInfraUtils").enableCometThemeInfraThemeInXMDSComponents() ? void 0 : r("CDSThemeConfig"),
            xstyle: [c.dialog, d[v], _ && c.dialogBottomSheet],
            children: s.jsx(r("BaseMultiPageView.react"), {
                fallback: R,
                xstyle: [c.card, _ && c.dialogBottomSheet],
                children: i
            })
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)