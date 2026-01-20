__d("XMDSDialogFooter.react", ["CometColumnItem.react", "XMDSDialogFooterContainer.react", "XMDSDialogFooterItem.react", "XMDSText.react", "react", "useCDSDialogFooterActionsProps"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.meta,
            n = e.metaAlign,
            o = n === void 0 ? "start" : n,
            a = e.metaBelowPaddingTop,
            i = e.metaPosition,
            l = i === void 0 ? "below" : i,
            u = e.primary,
            c = e.secondary,
            d = e.showSecondaryLabelButtonOnly,
            m = d === void 0 ? !1 : d,
            p = e.size,
            _ = e.stacking,
            f = e.sticky,
            g = e.testid,
            h = t != null && l === "above",
            y = t != null && l === "below",
            C = s.jsx(r("XMDSText.react"), {
                color: "secondaryText",
                textAlign: o,
                textStyle: "meta",
                children: t
            }),
            b = r("useCDSDialogFooterActionsProps")({
                primary: u,
                secondary: c
            }),
            v = b.primary,
            S = b.secondary,
            R = function(t) {
                switch (t) {
                    case "small":
                        return 12;
                    case "medium":
                        return 16;
                    case "large":
                        return 20;
                    case "xlarge":
                        return 24
                }
            };
        return s.jsxs(r("XMDSDialogFooterContainer.react"), {
            sticky: f,
            testid: void 0,
            children: [h && s.jsx(r("CometColumnItem.react"), {
                align: o,
                paddingTop: 0,
                paddingVertical: 16,
                children: C
            }), s.jsx(r("XMDSDialogFooterItem.react"), {
                primary: v != null ? v : void 0,
                secondary: S != null ? S : void 0,
                showSecondaryLabelButtonOnly: m,
                size: p,
                stacking: _ != null ? _ : void 0
            }), y && s.jsx(r("CometColumnItem.react"), {
                align: o,
                paddingTop: R(a != null ? a : "large"),
                children: C
            })]
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)