__d("FDSDialogLoadingStateHeader.react", ["fbt", "BaseDialogLabelIDProvider", "BaseDivider.react", "FBNucleusCrossFilled24Icon.react", "FDSCircleButton.react", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            headerContainer: {
                width: "xh8yej3",
                $$css: !0
            },
            headerRow: {
                alignItems: "x6s0dn4",
                display: "x78zum5",
                flexShrink: "x2lah0s",
                justifyContent: "x13a6bvl",
                marginInlineStart: "xyqm7xq",
                marginInlineEnd: "x1ys307a",
                marginLeft: null,
                marginRight: null,
                minHeight: "x879a55",
                $$css: !0
            }
        };

    function d(e) {
        var t = e.onClose,
            n = e.withCloseButton,
            a = n === void 0 ? !0 : n,
            i = o("BaseDialogLabelIDProvider").useDialogHeaderID();
        return u.jsxs(o("react-strict-dom").html.div, {
            style: c.headerContainer,
            children: [u.jsx(o("react-strict-dom").html.div, {
                id: i,
                style: c.headerRow,
                children: a ? u.jsx(r("FDSCircleButton.react"), {
                    "aria-label": s._( /*BTDS*/ "Close"),
                    icon: r("FBNucleusCrossFilled24Icon.react"),
                    onPress: t,
                    size: 36,
                    testid: void 0
                }) : null
            }), u.jsx(r("BaseDivider.react"), {})]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)