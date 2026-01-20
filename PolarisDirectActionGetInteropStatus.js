__d("PolarisDirectActionGetInteropStatus", ["FBLogger", "PolarisDirectAPI", "PolarisDirectActionConstants", "PolarisDirectActionsLogger", "PolarisDirectConstants", "PolarisWebStorage", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        return function(t, a) {
            var i = a(),
                l = i.direct.hasInteropUpgradedTimestamp,
                s = i.direct.hasInteropUpgraded == null,
                u = l != null && l + o("PolarisDirectActionConstants").INTEROP_CHECKING_THRESHOLD <= Date.now();
            return s || u ? o("PolarisDirectAPI").getInteropStatus().then(function(e) {
                var n = e.has_interop_upgraded,
                    a = Date.now(),
                    i = r("PolarisWebStorage").getLocalStorage();
                if (i) try {
                    var l = {
                        lastCheckedAt: a,
                        status: n
                    };
                    i.setItem(o("PolarisDirectConstants").HAS_INTEROP_UPGRADED, JSON.stringify(l))
                } catch (e) {
                    r("FBLogger")("ig_web").mustfix("Unable to add interop status to storage")
                }
                t({
                    hasInteropUpgraded: n,
                    hasInteropUpgradedTimestamp: a,
                    type: "DIRECT_INTEROP_STATUS_UPDATED"
                })
            }).catch(function() {
                o("PolarisDirectActionsLogger").directActionsLogger.logError("direct_get_interop_status_failed")
            }) : (e || (e = n("Promise"))).resolve()
        }
    }
    l.getInteropStatus = s
}), 98)