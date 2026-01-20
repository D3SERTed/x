__d("CometDOMOnlyBoundary.react", ["CometPlaceholder.react", "CometSSRSuspendOnServer.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = e.fallback;
        return s.jsx(r("CometPlaceholder.react"), {
            fallback: n,
            name: i.id,
            children: s.jsx(r("CometSSRSuspendOnServer.react"), {
                children: t
            })
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)