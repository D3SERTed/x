__d("CookieConsentInteractionLoggedOutLogger", ["CookieConsentInteractionLoggedOutFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = function(t, n, o, a, i, l, s, u, c, d, m, p, _, f, g) {
        r("CookieConsentInteractionLoggedOutFalcoEvent").log(function() {
            return {
                consent_to_everything: l,
                cookie_banner_type: f != null ? f : "blocking_cookie_banner",
                event: t,
                event_data: a,
                interactive_category: p,
                interactive_control: _,
                interactive_state: m,
                opt_in_categories: Array.from(c != null ? c : new Set),
                opt_in_controls: Array.from(d != null ? d : new Set),
                product: n,
                session_id: o,
                source: "cookie_consent_logged_out_user_dialog",
                state: i,
                total_categories: Array.from(s != null ? s : new Set),
                total_controls: Array.from(u != null ? u : new Set),
                version: g != null ? g : "granular_control_2024"
            }
        })
    };
    l.CookieConsentInteractionLoggedOutLogger = e
}), 98)