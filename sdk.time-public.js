__d("sdk.time-public", ["runOnce", "sdk.Event", "sdk.Time"], function(e, t, n, r, o, a, i) {
    "use strict";

    function e() {
        r("sdk.Time").recordBootload(), r("sdk.Event").subscribe("init:post", function() {
            r("sdk.Time").log("init")
        }), r("sdk.Event").subscribe("init:asyncstart", function() {
            r("sdk.Time").log("asyncstart")
        }), r("sdk.Event").subscribe("iframeplugin:create", n("runOnce")(function() {
            return r("sdk.Time").log("pluginframe")
        })), r("sdk.Event").subscribe("iframeplugin:onload", n("runOnce")(function() {
            return r("sdk.Time").log("ttfp")
        }))
    }
    t = {
        init: e
    }, o = t, i.default = o
}, 98)