__d("CAAWebLoginLoggingUtils", ["CAAWebClientLoggingEvent", "CAAWebLoggingUtils", "CAAWebLoginLoggingEventUtils", "FBLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, a, i, l, s, u, c, d, m) {
        if (a === void 0 && (a = !1), s === void 0 && (s = !1), u === void 0 && (u = null), c === void 0 && (c = !1), d === void 0 && (d = "NONE"), m === void 0 && (m = null), e == null) {
            r("FBLogger")("growth_login").mustfix("No event step is passed in so login success/failure will not be logged!");
            return
        }
        if (t == null) {
            r("FBLogger")("growth_login").mustfix("No event flow is passed in so login success/failure will not be logged!");
            return
        }
        var p = a ? "login_success" : "login_failed",
            _ = a ? "login_success" : "login_failure",
            f = "Login";
        t === "aymh" ? f = "AccountsYouMayHave" : t === "account_recovery" && (f = "AccountRecovery");
        var g = {
            app_is_dark_mode: window.matchMedia("(prefers-color-scheme: dark)").matches ? "true" : "false",
            login_credential_type: d,
            login_source: f,
            path: o("CAAWebLoginLoggingEventUtils").getCurrentPath()
        };
        c && a && (g = {
            app_is_dark_mode: window.matchMedia("(prefers-color-scheme: dark)").matches ? "true" : "false",
            login_credential_type: d,
            login_source: f,
            path: o("CAAWebLoginLoggingEventUtils").getCurrentPath(),
            recaptcha: "true"
        });
        var h = {
            event: p,
            event_category: _,
            event_flow: a && s ? "login_xapp" : t,
            event_step: e,
            extra_client_data: g,
            logged_in_identifier: u
        };
        if (i != null && (h.exception_code = String(i)), l != null && (h.exception_message = l), m != null && (h.exception_type = m), o("CAAWebLoggingUtils").logLoginEvent(h, n), t === "aymh" && d === "PASSWORD") {
            var y = {
                event: a ? o("CAAWebClientLoggingEvent").CAAWebAYMHClientLoggingEvent.PW_INPUT_LOGIN_SUCCESSFUL : o("CAAWebClientLoggingEvent").CAAWebAYMHClientLoggingEvent.PW_INPUT_LOGIN_FAILURE,
                event_category: "pw_input_result",
                event_flow: "aymh",
                event_step: e,
                extra_client_data: {
                    login_credential_type: d,
                    path: o("CAAWebLoginLoggingEventUtils").getCurrentPath(),
                    profile_uid: u != null ? u : ""
                }
            };
            o("CAAWebLoggingUtils").logAymhEvent(y, n)
        }
    }

    function s(e, t, n) {
        if (e == null) {
            r("FBLogger")("growth_login").mustfix("No event step is passed in so login redirection will not be logged!");
            return
        }
        if (t == null) {
            r("FBLogger")("growth_login").mustfix("No event flow is passed in so login redirection will not be logged!");
            return
        }
        var a = "Login";
        t === "aymh" ? a = "AccountsYouMayHave" : t === "account_recovery" && (a = "AccountRecovery");
        var i = {
                login_credential_type: "password",
                login_source: a,
                path: o("CAAWebLoginLoggingEventUtils").getCurrentPath()
            },
            l = e === "two_fac_redirect" ? "redirection_to_two_fac" : "redirection_to_checkpoint",
            s = e === "two_fac_redirect" ? "two_fac" : "checkpoint",
            u = e === "two_fac_redirect" ? "two_fac" : "checkpoint",
            c = {
                event: l,
                event_category: s,
                event_flow: u,
                event_step: e,
                extra_client_data: i
            };
        o("CAAWebLoggingUtils").logLoginEvent(c, n)
    }
    l.logLoginResult = e, l.logLoginRedirection = s
}), 98)