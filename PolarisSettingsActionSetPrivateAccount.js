__d("PolarisSettingsActionSetPrivateAccount", ["FBLogger", "InstagramGenericSettingStrings", "PolarisAPISetPrivateAccount", "PolarisGenericStrings", "PolarisSentryFeedbackActions"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(t) {
        var n = t.handleFailure,
            a = t.handleSuccess,
            i = t.isNuxAction,
            l = t.isUsingConfirmationDialog,
            s = t.privateAccount,
            u = t.publicToPrivateRateLimitOverride,
            c = t.setErrorMessage,
            d = t.setLoading;
        return function(t) {
            return d != null && d(!0), c != null && c(null), t({
                privateAccount: s,
                type: "PRIVATE_ACCOUNT_UPDATE_REQUESTED"
            }), o("PolarisAPISetPrivateAccount").setPrivateAccount(s, u, i, l).then(function(r) {
                if (s && r.status === "ok" && r.has_private_public_switch_restriction) {
                    var i = r.privacy_rate_limit_dialog_message;
                    t({
                        message: i,
                        title: r.privacy_rate_limit_dialog_title,
                        type: "ACCOUNT_PRIVACY_PUBLIC_TO_PRIVATE_SWITCH_RATE_LIMITED"
                    }), d != null && d(!1), c != null && c(i), n != null && n();
                    return
                }
                if (!s && r.status === "ok" && r.has_private_public_switch_restriction) {
                    var l = r.privacy_rate_limit_dialog_message;
                    t({
                        message: l,
                        title: r.privacy_rate_limit_dialog_title,
                        type: "ACCOUNT_PRIVACY_PRIVATE_TO_PUBLIC_SWITCH_RATE_LIMITED"
                    }), d != null && d(!1), c != null && c(l), n != null && n();
                    return
                }
                r.status === "ok" ? (t({
                    privateAccount: s,
                    toast: {
                        text: o("InstagramGenericSettingStrings").GENERIC_SETTINGS_SAVED
                    },
                    type: "PRIVATE_ACCOUNT_UPDATE_SUCCEEDED"
                }), a != null && a()) : (t({
                    privateAccount: !s,
                    toast: {
                        actionHandler: function() {
                            return t(e({
                                privateAccount: s
                            }))
                        },
                        actionText: o("PolarisGenericStrings").RETRY_TEXT,
                        text: o("InstagramGenericSettingStrings").GENERIC_SETTINGS_ERROR
                    },
                    type: "PRIVATE_ACCOUNT_UPDATE_FAILED"
                }), d != null && d(!1), c != null && c(o("PolarisGenericStrings").GENERIC_ERROR_MESSAGE), n != null && n())
            }, function(a) {
                var i, l;
                d != null && d(!1);
                var u = ((i = a.responseObject) == null ? void 0 : i.spam) || !1;
                if (u) {
                    var m, p, _, f, g, h, y, C = (m = a.responseObject) == null ? void 0 : m.feedback_title,
                        b = (p = a.responseObject) == null ? void 0 : p.feedback_message,
                        v = (_ = a.responseObject) == null ? void 0 : _.feedback_url,
                        S = (f = a.responseObject) == null ? void 0 : f.feedback_action,
                        R = (g = a.responseObject) == null ? void 0 : g.feedback_appeal_label,
                        L = (h = a.responseObject) == null ? void 0 : h.restriction_enrollment_data,
                        E = (y = a.responseObject) == null ? void 0 : y.enforcement_transparency_instance_identifier;
                    t(o("PolarisSentryFeedbackActions").showSentryFeedback({
                        action: S,
                        enforcement_transparency_instance_identifier: E,
                        feedback_appeal_label: R,
                        message: b,
                        restriction_enrollment_data: L,
                        sourceOfAction: "set_private_account",
                        title: C,
                        url: v
                    })), c != null && c(b), n != null && n()
                }
                var k = (l = a.responseObject) == null ? void 0 : l.message;
                t({
                    privateAccount: !s,
                    toast: u ? void 0 : {
                        actionHandler: function() {
                            return t(e({
                                privateAccount: s
                            }))
                        },
                        actionText: o("PolarisGenericStrings").RETRY_TEXT,
                        text: k || o("InstagramGenericSettingStrings").GENERIC_SETTINGS_ERROR
                    },
                    type: "PRIVATE_ACCOUNT_UPDATE_FAILED"
                }), c != null && c(k || o("PolarisGenericStrings").GENERIC_ERROR_MESSAGE), n != null && n(), r("FBLogger")("ig_web").catching(a)
            })
        }
    }
    l.setPrivateAccount = e
}), 98)