__d("IGWebBloksCAARemoveProfile", ["PolarisOneTapLogin", "XPolarisDeviceBasedLoginInvalidateNonceControllerRouteBuilder", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("XAsyncRequest").__setRef("IGWebBloksCAARemoveProfile");

    function s(t, n, a, i, l, s) {
        o("PolarisOneTapLogin").removeLoginNonce(a);
        var u = r("XPolarisDeviceBasedLoginInvalidateNonceControllerRouteBuilder").buildUri({}).toString();
        e.onReady(function(e) {
            new e(u).setMethod("POST").setAutoProcess(!1).setData({
                uid: a
            }).setHandler(function(e) {
                e.payload.status === !0 ? t.executeCatch(l, [n]) : t.executeCatch(s, [n])
            }).setErrorHandler(function(e) {
                t.executeCatch(s, [n])
            }).send()
        })
    }
    l.default = s
}), 98)