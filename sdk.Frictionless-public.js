__d("sdk.Frictionless-public", ["FB", "sdk.Event", "sdk.Frictionless"], function(e, t, n, r, o, a, i) {
    "use strict";

    function e() {
        r("sdk.Event").subscribe("init:post", function(e) {
            e.frictionlessRequests && n("sdk.Frictionless").init()
        }), n("FB").provide("Frictionless", n("sdk.Frictionless"))
    }
    t = {
        init: e
    }, o = t, i.default = o
}, 98)