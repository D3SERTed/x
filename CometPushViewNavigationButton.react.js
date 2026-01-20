__d("CometPushViewNavigationButton.react", ["CometPushViewBackButton.react", "CometPushViewCloseButton.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState;

    function c(e) {
        var t = e.navigationType,
            n = u(!1),
            o = n[0],
            a = n[1];
        return s.jsx("div", babelHelpers.extends({}, {
            0: {
                className: "x1vqgdyp xzwoauc xg01cxk xixxii4 x1nq8r5b x100vrsf x1vjfegm"
            },
            1: {
                className: "x1vqgdyp xzwoauc xixxii4 x1nq8r5b x100vrsf x1vjfegm x1hc1fzr"
            }
        } [!!o << 0], {
            children: t === "BACK" ? s.jsx(r("CometPushViewBackButton.react"), {
                setIsButtonFocused: a
            }) : s.jsx(r("CometPushViewCloseButton.react"), {
                setIsButtonFocused: a
            })
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)