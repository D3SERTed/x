__d("CometTrackingNodeProvider.react", ["CometTrackingNodeAbstractViewHierarchyWrapperContext", "CometTrackingNodesContext", "encodeTrackingNode", "react", "useCometTrackingNodes"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo;

    function m(e) {
        var t = e.children,
            n = e.index,
            o = e.trackingNode,
            a = r("useCometTrackingNodes")(),
            i = d(function() {
                if (o == null) return a;
                var e = r("encodeTrackingNode")(o, n);
                return [e].concat(a)
            }, [a, o, n]),
            l = t,
            u = c(r("CometTrackingNodeAbstractViewHierarchyWrapperContext"));
        return u != null && (l = u(i, t)), s.jsx(r("CometTrackingNodesContext").Provider, {
            value: i,
            children: l
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)