__d("sdk.ErrorHandling", ["sdk.ErrorHandler", "sdk.Runtime", "sdk.Scribe", "sdk.feature"], function(e, t, n, r, o, a, i) {
    e = n("sdk.feature")("error_handling", !1), t = r("sdk.ErrorHandler").create(e, function(e) {
        r("sdk.Scribe").log("jssdk_error", {
            appId: n("sdk.Runtime").getClientID(),
            error: e.name || e.message,
            extra: e
        })
    }), i.default = t
}, 98)