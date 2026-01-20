__d("PolarisSettingsActionCommitResetPassword", ["PolarisAPIResetPassword", "PolarisAPITypes", "PolarisCAAAccountRecoveryLogger", "PolarisLoginLogger", "PolarisResetPasswordStrings"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, r) {
        return function(a) {
            return a({
                type: "PASSWORD_RESET_REQUESTED"
            }), o("PolarisLoginLogger").logLoginEvent({
                event_name: "password_reset_link_requested"
            }), o("PolarisAPIResetPassword").resetPassword(e, t, n, r).then(function(t) {
                var n = t.body,
                    r = t.message,
                    i = t.status,
                    l = t.title,
                    s = t.toast_message,
                    u = s != null ? s : r;
                a({
                    modal: l != null && n != null ? {
                        body: n,
                        title: l
                    } : null,
                    status: i,
                    toast: u != null ? {
                        text: u
                    } : null,
                    type: "PASSWORD_RESET_CONFIRMED"
                }), o("PolarisCAAAccountRecoveryLogger").logAREvent({
                    event: "search_performed_client",
                    event_category: "search",
                    event_step: "SEARCH",
                    extra_client_data: {
                        contact_point_type: o("PolarisCAAAccountRecoveryLogger").detectInputType(e)
                    }
                }), o("PolarisLoginLogger").logLoginEvent({
                    event_name: "password_reset_link_request_success"
                })
            }, function(t) {
                var n = t.responseText,
                    r = o("PolarisResetPasswordStrings").RESET_PASSWORD_GENERIC_FAILURE_TEXT,
                    i = null;
                try {
                    var l = JSON.parse(n),
                        s = l.message;
                    s && (r = s, i = s)
                } catch (e) {}
                a({
                    status: o("PolarisAPITypes").APIStatusValues.failure,
                    toast: {
                        text: r
                    },
                    type: "PASSWORD_RESET_FAILED"
                }), o("PolarisCAAAccountRecoveryLogger").logAREvent({
                    event: "search_failure_client",
                    event_category: "search",
                    event_step: "SEARCH",
                    extra_client_data: {
                        contact_point_type: o("PolarisCAAAccountRecoveryLogger").detectInputType(e)
                    }
                }), o("PolarisLoginLogger").logLoginEvent({
                    event_name: "password_reset_link_request_failed",
                    extra_client_data: babelHelpers.extends({}, i != null && {
                        error_message: i
                    })
                })
            })
        }
    }
    l.commitResetPassword = e
}), 98)