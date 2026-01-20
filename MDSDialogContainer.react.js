__d("MDSDialogContainer.react", ["BaseDialog.react", "BaseDialogLabelIDProvider", "BaseMultiPageView.react", "CometDialogLoadingStateContext", "MDSDialogPageLoadingState.react", "MDSDialogSizes", "emptyFunction", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext,
        c = {
            anchor: {
                alignItems: "x1qjc9v5",
                maxHeight: "x1bwycvy",
                paddingTop: "x1x97wu9",
                paddingBottom: "xbr3nou",
                paddingInlineStart: "x10zyrgg",
                paddingInlineEnd: "xxe13sb",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            card: {
                backgroundColor: "x1jx94hy",
                borderStartStartRadius: "x9n396y",
                borderStartEndRadius: "x1ojodb8",
                borderEndEndRadius: "xul23gt",
                borderEndStartRadius: "x1zosaf",
                boxShadow: "xwhkkir",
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
                borderStartStartRadius: "xw5cjc7",
                borderStartEndRadius: "x1dmpuos",
                borderEndEndRadius: "x1vsv7so",
                borderEndStartRadius: "xau1kf4",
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
        };

    function d(e) {
        var t = e.ref,
            n = e.anchorXStyle,
            a = e.children,
            i = e.disableClosingWithMask,
            l = i === void 0 ? !1 : i,
            d = e.onClose,
            m = e.size,
            p = m === void 0 ? "small" : m,
            _ = e.testid,
            f = u(r("CometDialogLoadingStateContext")),
            g = o("BaseDialogLabelIDProvider").useDialogLabelID();
        return s.jsx(r("BaseDialog.react"), {
            anchorXStyle: [c.anchor, n],
            "aria-labelledby": g,
            disableClosingWithMask: l,
            onClose: d != null ? d : r("emptyFunction"),
            ref: t,
            rootXStyle: c.root,
            testid: void 0,
            xstyle: [c.dialog, o("MDSDialogSizes").sizeStyles[p]],
            children: s.jsx(r("BaseMultiPageView.react"), {
                disableAutoRestoreFocus: f,
                fallback: s.jsx(r("MDSDialogPageLoadingState.react"), {
                    onClose: d
                }),
                xstyle: c.card,
                children: a
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)