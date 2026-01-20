__d("IGDSEntryPointPopoverTrigger.react", ["BaseEntryPointPopoverContainer.react", "BasePopoverTrigger.react", "CometRelay", "deepEquals", "react", "tracePolicyFromResource", "useCometPopoverInteractionTracing", "useCometRelayEntrypointContextualEnvironmentProvider"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["doNotCloseOnOutsideClick", "entryPointParams", "fallback", "onVisibilityChange", "otherProps", "popoverEntryPoint", "preloadTrigger", "tracePolicy"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useMemo,
        p = c.useRef;

    function _(t) {
        var n = t.doNotCloseOnOutsideClick,
            a = t.entryPointParams,
            i = t.fallback,
            l = t.onVisibilityChange,
            s = t.otherProps,
            c = t.popoverEntryPoint,
            _ = t.preloadTrigger,
            f = t.tracePolicy,
            g = babelHelpers.objectWithoutPropertiesLoose(t, e),
            h = r("useCometPopoverInteractionTracing")(f != null ? f : r("tracePolicyFromResource")("igds.popover", c.root), "entrypoint", _),
            y = r("useCometRelayEntrypointContextualEnvironmentProvider")(),
            C = o("CometRelay").useEntryPointLoader(y, c),
            b = C[0],
            v = C[1],
            S = C[2],
            R = p(null),
            L = d(function() {
                a != null && (b !== null && r("deepEquals")(R.current, a) || (R.current = a, v(a)))
            }, [a, b, v]),
            E = m(function() {
                return {
                    entryPointParams: a,
                    entryPointReference: b,
                    load: L,
                    otherProps: s
                }
            }, [a, b, L, s]),
            k = d(function() {
                !(arguments.length <= 0) && arguments[0] && L(), l && l.apply(void 0, arguments)
            }, [L, l]);
        return u.jsx(r("BasePopoverTrigger.react"), babelHelpers.extends({
            doNotCloseOnOutsideClick: n,
            fallback: i,
            interactionTracker: h,
            onHighIntentPreload: L,
            onLayerDetached: S,
            onVisibilityChange: k,
            popover: r("BaseEntryPointPopoverContainer.react"),
            popoverPreloadResource: c.root,
            popoverProps: E,
            preloadTrigger: _
        }, g))
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)