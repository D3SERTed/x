__d("DGWClient", ["DGWAuth", "DGWEnvUtil", "DGWWebConfig", "RawDGWClient", "err"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = new(o("RawDGWClient")).RawDGWClient({
        appId: r("DGWWebConfig").appId,
        appVersion: r("DGWWebConfig").appVersion,
        authType: o("DGWAuth").fromStringToDGWAuth((e = r("DGWEnvUtil")).getDGWAuthType()),
        dgwVersion: e.getDGWVersion(),
        endpoint: e.getDGWEndpoint(),
        fbId: r("DGWWebConfig").fbId,
        authToken: e.getDGWAuthToken()
    });

    function u() {
        if (r("DGWEnvUtil").isDGWEnvCompatible()) return s;
        throw r("err")("unsupported_environment_retry_with_mqtt")
    }
    l.default = u
}), 98)