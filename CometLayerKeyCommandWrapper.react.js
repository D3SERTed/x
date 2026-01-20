__d("CometLayerKeyCommandWrapper.react", ["CometLayerKeyCommandWidget", "SetActiveLayerIfAttached.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.debugName;
        return s.jsxs(r("CometLayerKeyCommandWidget").Wrapper, {
            debugName: n,
            children: [s.jsx(r("SetActiveLayerIfAttached.react"), {
                debugName: n
            }), t]
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)