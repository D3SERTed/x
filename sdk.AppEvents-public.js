__d("sdk.AppEvents-public", ["Assert", "FB", "sdk.AppEvents", "sdk.Event", "sdk.Runtime"], function(e, t, n, r, o, a, i) {
    function e() {
        r("sdk.Event").subscribe("init:post", function(e) {
            n("sdk.Runtime").getClientID() && (e.autoLogAppEvents !== void 0 && (n("Assert").isBoolean(e.autoLogAppEvents, "Type of property autoLogAppEvents must be boolean"), n("sdk.Runtime").setAutoLogAppEvents(e.autoLogAppEvents)), n("sdk.Runtime").getAutoLogAppEvents() && r("sdk.AppEvents").AppEvents.logPageView())
        }), n("FB").provide("AppEvents", r("sdk.AppEvents").AppEvents)
    }
    t = {
        init: e
    }, o = t, i.default = o
}, 98)