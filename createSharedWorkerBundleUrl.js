__d("createSharedWorkerBundleUrl", ["XCometFBMultiSiteSharedWorkerStaticInitScriptControllerRouteBuilder", "getSharedWorkerHash", "getWorkerInitScriptSPINParams", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e;
        return r("nullthrows")((e = r("XCometFBMultiSiteSharedWorkerStaticInitScriptControllerRouteBuilder").buildUri({
            hash: r("getSharedWorkerHash")()
        }).addQueryParams(r("getWorkerInitScriptSPINParams")())) == null ? void 0 : e.toString())
    }
    l.default = e
}), 98)