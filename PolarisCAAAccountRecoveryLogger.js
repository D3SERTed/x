__d("PolarisCAAAccountRecoveryLogger", ["CaaAccountRecoveryClientEventsIgFalcoEvent", "FBLogger", "PolarisSiteData", "isEmail", "polarisIsPhoneNumber"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.event,
            n = e.event_category,
            o = e.event_step,
            a = e.extra_client_data;
        if (o == null) {
            r("FBLogger")("caa_ar_web_logging").mustfix("event_step must be defined for caa logging");
            return
        }
        var i = {
                access_flow_version: "LEGACY_FLOW",
                event: t,
                event_category: n,
                event_flow: "account_recovery",
                event_step: o,
                extra_client_data: a != null ? a : {},
                ig_did_override: r("PolarisSiteData").device_id,
                ig_mid_override: r("PolarisSiteData").machine_id
            },
            l = {
                event_source: "unknown"
            };
        r("CaaAccountRecoveryClientEventsIgFalcoEvent").logImmediately(function() {
            return {
                account_recovery_params: l,
                core: i
            }
        })
    }

    function s(e) {
        return r("isEmail")(e) ? "EMAIL" : r("polarisIsPhoneNumber")(e) ? "PHONE" : "USERNAME"
    }
    l.logAREvent = e, l.detectInputType = s
}), 98)