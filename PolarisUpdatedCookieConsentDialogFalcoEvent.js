__d("PolarisUpdatedCookieConsentDialogFalcoEvent", ["CookieConsentDialogFalcoEvent", "CookieConsentInteractionLoggedOutFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        log: function(t, n) {
            r("CookieConsentDialogFalcoEvent").log(function() {
                return {
                    cookie_banner_type: "blocking_cookie_banner",
                    event: t,
                    product: "Instagram",
                    version: "granular_control_2024"
                }
            }), r("CookieConsentInteractionLoggedOutFalcoEvent").log(function() {
                return {
                    cookie_banner_type: "blocking_cookie_banner",
                    event: t,
                    opt_in_controls: n,
                    product: "Instagram",
                    source: "cookie_consent_logged_out_user_dialog",
                    state: t === "accept_essential_manage_data" ? "withdrawn" : t === "accept_manage_data" || t === "accept_manage_selected_data" ? "consented" : null,
                    version: "granular_control_2024"
                }
            })
        }
    };
    l.UpdatedCookieConsentFalcoEvent = e
}), 98)