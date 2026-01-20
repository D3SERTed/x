__d("sdk.Event-public", ["FB", "Log", "sdk.Event"], function(e, t, n, r, o, a, i) {
    function e() {
        var e = function(t) {
            return r("Log").error("FB.Event." + t + "() has been deprecated")
        };
        n("FB").provide("Event", {
            subscribe: function(t, n) {
                return r("sdk.Event").subscribe(t, n)
            },
            unsubscribe: c(r("sdk.Event").unsubscribe, "bind", !0, r("sdk.Event")),
            clear: c(e, "bind", !0, null, "clear"),
            fire: c(e, "bind", !0, null, "fire")
        })
    }
    t = {
        init: e
    }, o = t, i.default = o
}, 98)