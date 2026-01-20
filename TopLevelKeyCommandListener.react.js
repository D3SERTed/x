__d("TopLevelKeyCommandListener.react", ["BaseKeyCommandListener.react", "CometGlobalKeyCommandWidget", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children;
        return s.jsx(r("CometGlobalKeyCommandWidget").Wrapper, {
            debugName: "global",
            children: s.jsx(r("BaseKeyCommandListener.react"), {
                observersEnabled: !0,
                children: t
            })
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)