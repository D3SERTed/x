__d("PolarisFXCalLinkingLogger", ["FxcalLinkingProductFalcoEvent", "PolarisConfig", "PolarisIsLoggedIn", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = o("PolarisUA").isMobile() ? "ig_fb_nux_find_friends_msite" : "ig_fb_nux_find_friends_web",
        s = o("PolarisUA").isMobile() ? "ig_fb_sign_up_msite" : "ig_fb_sign_up_web",
        u = o("PolarisIsLoggedIn").isLoggedIn() ? e : s;

    function c(e) {
        var t = e.initiatorAccountId,
            n = e.linkingFlowEntryPoint;
        r("FxcalLinkingProductFalcoEvent").log(function() {
            return {
                event: "linking_flow_initiated",
                initiator_account_id: t,
                initiator_account_type: 1,
                linking_flow_entry_point: n,
                target_account_type: 0
            }
        })
    }

    function d(e) {
        var t = e.errorContent,
            n = e.initiatorAccountId,
            o = e.linkingFlowEntryPoint;
        r("FxcalLinkingProductFalcoEvent").log(function() {
            return {
                debug_data: t,
                event: "generic_error",
                initiator_account_id: n,
                initiator_account_type: 1,
                linking_flow_entry_point: o,
                target_account_type: 0
            }
        })
    }

    function m(e) {
        var t = e.appDeviceId,
            n = e.debugData,
            o = e.event,
            a = e.initiatorAccountId,
            i = e.linkingFlowEntryPoint,
            l = e.url;
        r("FxcalLinkingProductFalcoEvent").log(function() {
            return {
                app_device_id: t,
                debug_data: n,
                event: o,
                initiator_account_id: a,
                initiator_account_type: 1,
                is_cds: !0,
                linking_flow_entry_point: i,
                target_account_type: 0,
                url: l
            }
        })
    }

    function p(e) {
        var t = o("PolarisConfig").getViewerId();
        r("FxcalLinkingProductFalcoEvent").log(function() {
            return {
                debug_data: e,
                event: "pre_disclosures_ig_web_redirect",
                initiator_account_id: t,
                initiator_account_type: 1,
                is_cds: !0,
                linking_flow_entry_point: u,
                target_account_type: 0,
                url: null
            }
        })
    }
    l.NUX_ENTRY_POINT = e, l.ENTRY_POINT = u, l.logFXLinkingFlowInitiated = c, l.logFXLinkingFlowError = d, l.logFXLinkingFlowEvent = m, l.logDisclosuresRedirectEvent = p
}), 98)