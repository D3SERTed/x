__d("IGDBridgeResignCdnUrlHandler", ["MAWBridgeSendAndReceive", "PolarisDirectGQLAPI", "asyncToGeneratorRuntime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        return s.apply(this, arguments)
    }

    function s() {
        return s = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            var n = yield o("PolarisDirectGQLAPI").fetchCDNUrlWithRestoration(e);
            yield o("MAWBridgeSendAndReceive").sendAndReceive("backend", "continueMediaDownload", {
                cdnUrl: n,
                deliveryObjectId: t
            })
        }), s.apply(this, arguments)
    }
    l.call = e
}), 98)