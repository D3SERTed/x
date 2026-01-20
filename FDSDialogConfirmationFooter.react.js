__d("FDSDialogConfirmationFooter.react", ["BaseRow.react", "BaseRowItem.react", "CometColumnItem.react", "FDSButton.react", "FDSDialogFooterContainer.react", "FDSDialogMetaTextItem.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            item: {
                minWidth: "xl9nvqe x17ot9bj",
                $$css: !0
            },
            secondary: {
                paddingInlineEnd: "xf159sx",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.primary,
            n = e.secondary,
            o = e.size,
            a = o === void 0 ? "medium" : o,
            i = e.meta;
        return s.jsxs(r("FDSDialogFooterContainer.react"), {
            children: [i != null && s.jsx(r("FDSDialogMetaTextItem.react"), {
                meta: i
            }), s.jsx(r("CometColumnItem.react"), {
                paddingVertical: 16,
                children: s.jsxs(r("BaseRow.react"), {
                    align: "end",
                    direction: "backward",
                    verticalAlign: "stretch",
                    wrap: "forward",
                    children: [s.jsx(r("BaseRowItem.react"), {
                        xstyle: u.item,
                        children: s.jsx(r("FDSButton.react"), babelHelpers.extends({
                            padding: "wide",
                            size: a
                        }, t))
                    }), s.jsx(r("BaseRowItem.react"), {
                        xstyle: [u.item, u.secondary],
                        children: s.jsx(r("FDSButton.react"), babelHelpers.extends({
                            reduceEmphasis: !0,
                            size: a,
                            type: "secondary"
                        }, n))
                    })]
                })
            })]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)