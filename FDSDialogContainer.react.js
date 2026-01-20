__d("FDSDialogContainer.react", ["BaseDialog.react", "BaseDialogLabelIDProvider", "BaseMultiPageView.react", "CometDialogLoadingStateContext", "FDSDialogPageLoadingState.react", "emptyFunction", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo,
        m = {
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
                borderStartStartRadius: "xazwl86",
                borderStartEndRadius: "x1hl0hii",
                borderEndEndRadius: "x1aq6byr",
                borderEndStartRadius: "x2k6n7x",
                boxShadow: "x104qc98",
                clipPath: "x1gj8qfm",
                flexGrow: "x1iyjqo2",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                "@media (max-width: 679px)_boxShadow": "x1likypf",
                "@media (max-width: 679px)_clipPath": "xzit4ce",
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
                display: "x78zum5",
                overflowX: "x1plvlek",
                overflowY: "xryxfnj",
                "@media (max-width: 679px)_boxShadow": "xcatxm7",
                $$css: !0
            },
            root: {
                "@media (max-width: 679px)_justifyContent": "xshlqvt",
                $$css: !0
            }
        },
        p = {
            medium: {
                maxWidth: "xrgej4m",
                width: "xh8yej3",
                $$css: !0
            },
            small: {
                maxWidth: "x1n7qst7",
                width: "xh8yej3",
                $$css: !0
            },
            xsmall: {
                maxWidth: "xdusixz",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function _(e) {
        var t = e.anchorXStyle,
            n = e["aria-label"],
            a = e.children,
            i = e.disableClosingWithMask,
            l = i === void 0 ? !1 : i,
            u = e.onClose,
            _ = e.ref,
            f = e.size,
            g = f === void 0 ? "small" : f,
            h = e.testid,
            y = d(function() {
                return s.jsx(r("FDSDialogPageLoadingState.react"), {
                    onClose: u != null ? u : r("emptyFunction")
                })
            }, [u]),
            C = c(r("CometDialogLoadingStateContext")),
            b = o("BaseDialogLabelIDProvider").useDialogLabelID();
        return s.jsx(r("BaseDialog.react"), {
            anchorXStyle: [m.anchor, t],
            "aria-label": n,
            "aria-labelledby": n == null ? b : void 0,
            disableClosingWithMask: l,
            onClose: u != null ? u : r("emptyFunction"),
            ref: _,
            rootXStyle: m.root,
            testid: void 0,
            xstyle: [m.dialog, p[g]],
            children: s.jsx(r("BaseMultiPageView.react"), {
                disableAutoRestoreFocus: C,
                fallback: y,
                xstyle: m.card,
                children: a
            })
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)