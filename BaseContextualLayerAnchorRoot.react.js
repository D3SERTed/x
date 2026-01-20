__d("BaseContextualLayerAnchorRoot.react", ["BaseContextualLayerAnchorRootContext", "BaseDOMContainer.react", "ExecutionEnvironment", "react", "useStable", "useUnsafeRef_DEPRECATED"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = u || (u = o("react"));

    function d(t) {
        var n = t.children,
            o = r("useStable")(function() {
                return (e || (e = r("ExecutionEnvironment"))).canUseDOM ? document.createElement("div") : null
            }),
            a = (s || (s = r("useUnsafeRef_DEPRECATED")))(o);
        return c.jsxs(c.Fragment, {
            children: [c.jsx(r("BaseContextualLayerAnchorRootContext").Provider, {
                value: a,
                children: n
            }), c.jsx(r("BaseDOMContainer.react"), {
                node: o
            })]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)