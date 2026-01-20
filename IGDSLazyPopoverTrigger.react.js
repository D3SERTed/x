__d("IGDSLazyPopoverTrigger.react", ["BasePopoverTrigger.react", "lazyLoadComponent", "react", "tracePolicyFromResource", "useCometPopoverInteractionTracing"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["fallback", "onVisibilityChange", "popoverResource", "preloadTrigger", "tracePolicy"],
        s, u = s || (s = o("react")),
        c = s.useMemo;

    function d(t) {
        var n = t.fallback,
            o = t.onVisibilityChange,
            a = t.popoverResource,
            i = t.preloadTrigger,
            l = t.tracePolicy,
            s = babelHelpers.objectWithoutPropertiesLoose(t, e),
            d = c(function() {
                return r("lazyLoadComponent")(a)
            }, [a]),
            m = r("useCometPopoverInteractionTracing")(l != null ? l : r("tracePolicyFromResource")("igds.popover", a), "lazy", i);
        return u.jsx(r("BasePopoverTrigger.react"), babelHelpers.extends({
            fallback: n,
            interactionTracker: m,
            onVisibilityChange: o,
            popover: d,
            popoverPreloadResource: a,
            preloadTrigger: i
        }, s))
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)