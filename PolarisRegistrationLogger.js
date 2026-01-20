__d("PolarisRegistrationLogger", ["IGNavChain", "InstagramWebRegistrationFalcoEvent", "PolarisFBConnectStatus", "PolarisLogger", "PolarisPigeonLogger", "PolarisUA", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t, n = o("PolarisLogger").getExtra(e),
            a = o("PolarisUA").isMobile() ? "mobile" : "desktop",
            i = o("PolarisFBConnectStatus").getFBConnectStatusMapping(e.fbconnect_status),
            l = o("PolarisPigeonLogger").getState(),
            s = {
                account_creation_error_type: e.account_creation_error_type,
                confirmation_code: e.confirmation_code,
                confirmation_error_type: e.confirmation_error_type,
                contactpoint: e.contactpoint,
                contactpoint_type: e.contactpoint_type,
                error_message: e.error_message,
                event_name: e.event_name,
                fbconnect_status: i,
                frontend_env: n.frontend_env,
                ig_userid: n.ig_userid,
                input_error_type: e.input_error_type,
                module: e.containermodule,
                nav_chain: (t = r("IGNavChain").getInstance()) == null ? void 0 : t.getNavChainForSend(),
                pigeon_session_id: l.session.sessionID,
                platform: a,
                referral_source: e.referral_source,
                rollout_hash: n.rollout_hash,
                step: e.step,
                username: e.username
            };
        e.event_name === "account_creation_success" && r("gkx")("6383") ? r("InstagramWebRegistrationFalcoEvent").logCritical(function() {
            return s
        }) : r("InstagramWebRegistrationFalcoEvent").log(function() {
            return s
        })
    }

    function s(t) {
        e(babelHelpers.extends({}, t, {
            containermodule: "multiStepSignupPage",
            referral_source: t.referral_source
        }))
    }
    l.logRegistrationEvent = e, l.logMultiStepRegistrationEvent = s
}), 98)