__d("PolarisServiceWorkerLoggingParams", ["InstagramWebPushInfo", "PolarisConfig", "PolarisDeviceOrMachineId", "PolarisMachineID", "PolarisServiceWorkerConstants", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        return window && window.caches ? window.caches.open(o("PolarisServiceWorkerConstants").SW_CACHE_NAMES.loggingParams).then(function(t) {
            if (t) {
                var a, i = {
                    appId: o("PolarisConfig").getIGAppID(),
                    bundleVariant: (a = r("InstagramWebPushInfo")).bundle_variant,
                    deploymentStage: a.deployment_stage,
                    deviceId: o("PolarisDeviceOrMachineId").getDeviceOrMachineId(),
                    experiments: {},
                    frontend_env: a.frontend_env,
                    graphToken: o("PolarisConfig").getGraphTokenForApp(),
                    isPrerelease: !1,
                    mid: o("PolarisMachineID").getMID(),
                    rollout: a.rollout_hash,
                    userAgent: navigator.userAgent,
                    userId: o("PolarisConfig").getViewerId()
                };
                return t.put(o("PolarisServiceWorkerConstants").LOGGING_PARAMS, new Response(JSON.stringify(i)))
            }
            return (e || (e = n("Promise"))).reject(new Error("Unable to store logging params, cache storage unsupported"))
        }) : (e || (e = n("Promise"))).reject(new Error("Unable to store logging params, cache storage unsupported"))
    }
    l.storeLoggingParams = s
}), 98)