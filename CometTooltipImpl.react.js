__d("CometTooltipImpl.react", ["CometPlaceholder.react", "deferredLoadComponent", "react", "requireDeferredForDisplay"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = r("deferredLoadComponent")(r("requireDeferredForDisplay")("CometTooltipDeferredImpl.react").__setRef("CometTooltipImpl.react"));

    function c(e) {
        return s.jsx(r("CometPlaceholder.react"), {
            fallback: null,
            name: i.id,
            children: s.jsx(u, babelHelpers.extends({}, e))
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)