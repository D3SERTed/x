__d("PolarisLoginActionOneTapLoginRemove", ["PolarisAuthStrings", "PolarisLoginLogger", "PolarisOneTapLogin", "PolarisToastActions"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return function(t, n) {
            o("PolarisLoginLogger").logLoginEvent({
                event_name: "one_tap_account_remove_click",
                ig_userid: e,
                login_type: "device_based_login"
            });
            try {
                o("PolarisOneTapLogin").removeLoginNonce(e)
            } catch (e) {
                o("PolarisLoginLogger").logLoginEvent({
                    event_flow: "aymh",
                    event_name: "one_tap_account_remove_failed",
                    login_type: "device_based_login"
                }), t(o("PolarisToastActions").showToast({
                    persistOnNavigate: !0,
                    text: o("PolarisAuthStrings").LOGIN_FAILED_TEXT
                }))
            }
            window.location.reload()
        }
    }
    l.oneTapLoginRemove = e
}), 98)