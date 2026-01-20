__d("useCometMessengerhasDefaultThreadOneToOneCapability", ["FBLogger", "hasDefaultThreadOneToOneCapabilityDeferred", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useState;

    function d(e, t) {
        var n = c(!1),
            o = n[0],
            a = n[1];
        return u(function() {
            r("hasDefaultThreadOneToOneCapabilityDeferred").load().then(function(n) {
                t == null ? a(!1) : n(t, e).then(function(e) {
                    a(e)
                }).catch(function() {})
            }).catch(function(e) {
                r("FBLogger")("messenger_web").warn("Error loading hasDefaultThreadOneToOneCapability. %s", e)
            })
        }, [e, o, t]), o
    }
    l.default = d
}), 98)