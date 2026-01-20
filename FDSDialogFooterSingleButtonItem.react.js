__d("FDSDialogFooterSingleButtonItem.react", ["BaseRow.react", "BaseRowItem.react", "CometColumnItem.react", "FDSButton.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            item: {
                minWidth: "xl9nvqe xwfmwtl",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.expanding,
            n = t === void 0 ? !0 : t,
            o = e.primary,
            a = e.size,
            i = a === void 0 ? "medium" : a,
            l = e.testid;
        return s.jsx(r("CometColumnItem.react"), {
            paddingVertical: 16,
            children: s.jsx(r("BaseRow.react"), {
                align: "end",
                direction: "backward",
                verticalAlign: "stretch",
                wrap: "forward",
                children: s.jsx(r("BaseRowItem.react"), {
                    expanding: n,
                    xstyle: u.item,
                    children: s.jsx(r("FDSButton.react"), babelHelpers.extends({
                        padding: "wide"
                    }, o, {
                        size: i
                    }))
                })
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)