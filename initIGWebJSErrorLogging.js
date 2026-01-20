__d("initIGWebJSErrorLogging", ["ErrorPoster", "ErrorPubSub", "ErrorSetup", "ErrorTransport", "IGNavChain", "InstagramWebPushInfo", "PolarisConfig", "PolarisIsLoggedIn", "PolarisMonitorErrors"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = !1;

    function u(e) {
        var t, n = (t = e.metadata) != null ? t : [],
            o = r("IGNavChain").getInstance();
        return o && n.push("NAV_CHAIN:" + o.getNavChainForSend()), n
    }

    function c() {
        if (!s) {
            if (o("PolarisIsLoggedIn").isLoggedIn())(e || (e = r("ErrorPubSub"))).unshiftListener(function(e) {
                e.metadata = u(e)
            });
            else {
                var t, n = {
                    appId: Number(o("PolarisConfig").getIGAppID()),
                    bundle_variant: (t = r("InstagramWebPushInfo")).bundle_variant,
                    frontend_env: t.frontend_env,
                    loggingFramework: "ig_web",
                    push_phase: t.deployment_stage,
                    rollout_hash: t.rollout_hash,
                    sample_weight: 1
                };
                (e || (e = r("ErrorPubSub"))).addListener(function(e) {
                    r("ErrorPoster").postError(babelHelpers.extends({}, e, {
                        metadata: u(e)
                    }), n, o("ErrorTransport").log)
                }), o("PolarisMonitorErrors").monitorErrors()
            }
            s = !0
        }
    }
    r("ErrorSetup").preSetup(), l.default = c
}), 98)