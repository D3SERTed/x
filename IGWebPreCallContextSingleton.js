__d("IGWebPreCallContextSingleton", ["FBLogger", "IGWebCallWindowControllerLoader", "JSResource", "ZenonCallInviteModelLoader", "ZenonIncomingRingSDK", "cr:27495", "getErrorSafe", "gkx", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = !1,
        s;

    function u(e) {
        if (!r("gkx")("25307")) return null;
        if (s != null) return s;
        try {
            var t = new(r("ZenonIncomingRingSDK"));
            return s = {
                callInviteModel: new(r("ZenonCallInviteModelLoader"))(t),
                callWindowController: new(r("IGWebCallWindowControllerLoader"))(e, r("JSResource")("IGWebCallWindowInitializer").__setRef("IGWebPreCallContextSingleton")),
                incomingRingSDK: t
            }, s
        } catch (e) {
            return r("FBLogger")("rtc_www").catching(r("getErrorSafe")(e)).mustfix("Pre-call context initialization failed! This breaks all calling!"), null
        }
    }

    function c(t) {
        return r("gkx")("25307") ? (e || (e = !0, r("promiseDone")(s.callInviteModel.init()), r("promiseDone")(s.callWindowController.init()), s.incomingRingSDK.init({
            enableIncomingActorCalls: !1,
            relayEnvironment: t
        }), r("promiseDone")(n("cr:27495").load(), function(e) {
            s.incomingRingSDK.initListeners([new e])
        })), s) : null
    }
    l.create = u, l.init = c
}), 98)