__d("OutsideExceptionKeyCommandListener.react", ["BaseKeyCommandListener.react", "CometLayerKeyCommandWrapper.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children;
        return s.jsx(r("BaseKeyCommandListener.react"), {
            observersEnabled: !1,
            children: s.jsx(r("CometLayerKeyCommandWrapper.react"), {
                debugName: "outside exception layer",
                children: t
            })
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)