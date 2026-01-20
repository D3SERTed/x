__d("PolarisRelayEnvironment", ["CurrentUser", "PolarisConfig", "handlePolarisErrorSideEffect", "igWrapNetworkObservable", "makeIGWebRelayEnvironment"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("makeIGWebRelayEnvironment")({
        actorID: r("CurrentUser").getPossiblyNonFacebookUserID(),
        appID: o("PolarisConfig").getIGAppID(),
        configName: "PolarisRelayEnvironment",
        csrfToken: o("PolarisConfig").getCSRFToken(),
        wrapObservableFn: r("igWrapNetworkObservable")(r("handlePolarisErrorSideEffect"))
    });
    l.default = e
}), 98)