__d("GlobalVideoPortsImpl.react", ["CometErrorBoundary.react", "GlobalVideoPortsContexts", "GlobalVideoPortsManager", "GlobalVideoPortsPortaler.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c(e) {
        var t = e.setGlobalVideoPortsManager;
        u(function() {
            var e = function(t) {
                return new(o("GlobalVideoPortsManager")).GlobalVideoPortsManager(t)
            };
            t(e)
        }, [t]);
        var n = [],
            a = o("GlobalVideoPortsContexts").useGlobalVideoPortsManager(),
            i = o("GlobalVideoPortsContexts").useGlobalVideoPortsState();
        return a && i && i.videos.forEach(function(e, t) {
            n.push(s.jsx(r("CometErrorBoundary.react"), {
                children: s.jsx(r("GlobalVideoPortsPortaler.react"), {
                    globalVideoPortsManager: a,
                    globalVideoPortsState: i,
                    thisVideoID: t
                })
            }, t))
        }), s.jsx(s.Fragment, {
            children: n
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)