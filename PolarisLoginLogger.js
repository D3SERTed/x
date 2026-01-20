__d("PolarisLoginLogger", ["IGNavChain", "InstagramWebLoginFalcoEvent", "PolarisFBConnectStatus", "PolarisLogger", "PolarisPigeonLogger", "PolarisQueryParams", "PolarisUA", "polarisIsPhoneNumber", "polarisReferrerFormatter"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["one_tap_login_remove_account_prompt_show", "one_tap_account_remove_success", "one_tap_account_remove_failed"],
        s = ["login_button_clicked", "sign_up_button_clicked", "forgot_password_click", "one_tap_login_login_click", "one_tap_login_switch_account_click", "one_tap_login_signup_click"];

    function u(e) {
        var t = e.trim();
        return r("polarisIsPhoneNumber")(t) ? "phone" : t.indexOf("@") !== -1 ? "email" : t.trim() ? "username" : null
    }

    function c(t) {
        var n, a = o("PolarisLogger").getExtra(t),
            i = u(t.login_identifier || ""),
            l = o("PolarisUA").isMobile() ? "mobile" : "desktop",
            c = o("polarisReferrerFormatter").sanitizeReferrer(window.location.pathname),
            d = o("PolarisFBConnectStatus").getFBConnectStatusMapping(t.fbconnect_status),
            m = o("PolarisQueryParams").parseQueryParams(),
            p = (m == null ? void 0 : m.is_from_onboarding_flow) === "yes",
            _ = o("PolarisPigeonLogger").getState(),
            f = t.event_name,
            g = t.login_source,
            h = t.event_step,
            y = t.event_category,
            C = t.extra_client_data;
        if ((f === "login_success" || f === "login_failure") && (h == null || h === void 0) && (c === "/" ? h = "home_page" : c === "/accounts/login/" && (h = "full_page", g === "desktop_nav" ? C = {
                entrypoint_point: "logged_out_header"
            } : g === "logged_out_half_sheet" && (C = {
                entrypoint_point: "logged_out_banner"
            }))), s.includes(f) && h == null && y == null && (c === "/" ? (h = "home_page", y = f.includes("one_tap_login") ? "aymh_home_page_interaction" : "login_home_page_interaction") : c === "/accounts/login/" && (h = "full_page", y = "full_page_interaction")), f === "login_step_view_loaded" && h == null && y == null && (c === "/" ? (h = "home_page", y = "login_home_page_init") : c === "/accounts/login/" && (h = "full_page", y = "full_page_init")), e.includes(f) && h == null && y == null && (c === "/" || c === "/accounts/login/") && (h = "settings_page", y = "privacy"), f === "account_recovery_start" && C == null)
            if (c === "/") C = {
                event_source: "login_home_page_forgot"
            };
            else if (c === "/accounts/login/") C = {
            event_source: "login_full_page_forgot"
        };
        else return;
        var b = t.login_error_type instanceof Error ? t.login_error_type.message : t.login_error_type,
            v = {
                caller: m == null ? void 0 : m.caller,
                event_category: y,
                event_flow: t.event_flow,
                event_name: f,
                event_step: h,
                extra_client_data: C,
                fbconnect_status: d,
                frontend_env: a.frontend_env,
                ig_userid: t.ig_userid,
                login_error_type: b,
                login_identifier: t.login_identifier,
                login_identifier_type: i,
                login_source: p ? "ig_api_onboarding_flow" : g,
                login_type: t.login_type,
                nav_chain: (n = r("IGNavChain").getInstance()) == null ? void 0 : n.getNavChainForSend(),
                path: c != null ? c : "",
                pigeon_session_id: _.session.sessionID,
                platform: l,
                rollout_hash: a.rollout_hash
            };
        t.event_name === "login_success" || t.event_name === "logout_success" || t.event_name === "login_failure" || t.event_name === "logout_failure" ? r("InstagramWebLoginFalcoEvent").logImmediately(function() {
            return v
        }) : r("InstagramWebLoginFalcoEvent").log(function() {
            return v
        })
    }
    l.logLoginEvent = c
}), 98)