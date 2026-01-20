__d("VideoPlayerWebSessionExtender.react", ["VideoPlayerHooks", "WebSessionExtender", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = u.useEffect,
        d = u.useId;

    function m() {
        var e = (s || (s = o("VideoPlayerHooks"))).usePlaying(),
            t = d();
        return c(function() {
            if (e) return o("WebSessionExtender").subscribe(t, "video"),
                function() {
                    o("WebSessionExtender").unsubscribe(t)
                }
        }, [e, t]), null
    }
    l.default = m
}), 98)