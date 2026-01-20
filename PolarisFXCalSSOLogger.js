__d("PolarisFXCalSSOLogger", ["FxSsoFalcoEvent", "PolarisConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.event,
            n = e.target_account_id,
            a = n === void 0 ? null : n,
            i = e.target_account_type,
            l = i === void 0 ? null : i;
        r("FxSsoFalcoEvent").log(function() {
            return {
                event: t,
                initiator_account_id: o("PolarisConfig").getViewerId(),
                initiator_account_type: 1,
                target_account_id: a,
                target_account_type: l
            }
        })
    }
    l.logEvent = e
}), 98)