__d("IGDSPopoverLoadingState.react", ["IGDSPopover.react", "IGDSPopoverLoadingStateContent.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["xstyle", "popoverContent"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.xstyle,
            o = t.popoverContent,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("IGDSPopover.react"), babelHelpers.extends({}, a, {
            popoverContent: u.jsx(r("IGDSPopoverLoadingStateContent.react"), {
                xstyle: n,
                children: o
            })
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)