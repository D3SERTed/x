__d("XMDSDialogFooterItem.react", ["CometColumnItem.react", "XMDSButtonGroup.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.primary,
            n = e.secondary,
            o = e.showSecondaryLabelButtonOnly,
            a = o === void 0 ? !1 : o,
            i = e.size,
            l = i === void 0 ? "large" : i,
            u = e.stacking;
        return s.jsx(r("CometColumnItem.react"), {
            children: s.jsx(r("XMDSButtonGroup.react"), {
                direction: "forward",
                primary: t ? babelHelpers.extends({}, t) : null,
                secondary: n ? babelHelpers.extends({}, n) : null,
                showSecondaryLabelButtonOnly: a,
                size: l,
                stacking: u != null ? u : void 0,
                verticalAlign: "stretch",
                wrap: "backward"
            })
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)