__d("PolarisStrategicWebTraffic", ["ExecutionEnvironment", "PolarisConfig", "PolarisDismissEntry", "PolarisQueryParams", "PolarisUA", "memoize"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("memoize")(function() {
            return (e || (e = r("ExecutionEnvironment"))).canUseDOM && o("PolarisDismissEntry").isDismissed(o("PolarisDismissEntry").PROMOTED_TRAFFIC_TYPE) ? !0 : (e || (e = r("ExecutionEnvironment"))).canUseDOM && o("PolarisUA").isMobile() && o("PolarisQueryParams").parseQueryParams().utm_source && o("PolarisQueryParams").parseQueryParams().utm_source.includes("_sd") ? (o("PolarisDismissEntry").setDismissEntry(o("PolarisDismissEntry").PROMOTED_TRAFFIC_TYPE), !0) : !1
        }),
        u = r("memoize")(function() {
            return o("PolarisConfig").isProgressiveWebApp() || s()
        });
    l.isStrategicTraffic = u
}), 98)