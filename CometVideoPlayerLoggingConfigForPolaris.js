__d("CometVideoPlayerLoggingConfigForPolaris", ["IGVideoMetadataProvider", "PolarisIsLoggedIn", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return {
            disableCVCSubscription: !o("PolarisIsLoggedIn").isLoggedIn(),
            disableLogging: !1,
            enablePauseAndFlushOnBeforeUnload: e === !0 && r("gkx")("11122"),
            loggingToSNAPLCreateMetadataProvider: o("IGVideoMetadataProvider").createIGVideoMetadataProvider,
            loggingToSNAPLEnabled: !0,
            loggingToVPLEnabled: !1
        }
    }
    l.createCometVideoPlayerLoggingConfigForPolaris = e
}), 98)