__d("PolarisAccountRecoveryActions", ["PolarisAPISendAccountRecoveryEmail", "PolarisAPISendAccountRecoverySms", "PolarisAuthStrings", "PolarisInstajax", "PolarisToastActions", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e instanceof o("PolarisInstajax").AjaxError && e.message ? e.message : o("PolarisAuthStrings").SEND_ACCOUNT_RECOVERY_LINK_FAILED_TEXT
    }

    function s() {
        return function(e, t) {
            e({
                type: "ACCOUNT_RECOVERY_MODAL_DISMISSED"
            })
        }
    }

    function u() {
        return function(t, n) {
            t({
                type: "ACCOUNT_RECOVERY_MODAL_DISMISSED"
            });
            var a = n(),
                i = a.auth.accountRecovery,
                l = i == null ? void 0 : i.query;
            o("PolarisAPISendAccountRecoveryEmail").sendAccountRecoveryEmail(r("nullthrows")(l)).then(function(e) {
                t(o("PolarisToastActions").showToast({
                    persistOnNavigate: !0,
                    text: e.toast_message
                }))
            }).catch(function(n) {
                t(o("PolarisToastActions").showToast({
                    persistOnNavigate: !0,
                    text: e(n)
                }))
            })
        }
    }

    function c() {
        return function(t, n) {
            t({
                type: "ACCOUNT_RECOVERY_MODAL_DISMISSED"
            });
            var a = n(),
                i = a.auth.accountRecovery,
                l = i == null ? void 0 : i.query;
            o("PolarisAPISendAccountRecoverySms").sendAccountRecoverySms(r("nullthrows")(l)).then(function(e) {
                t(o("PolarisToastActions").showToast({
                    persistOnNavigate: !0,
                    text: e.toast_message
                }))
            }).catch(function(n) {
                t(o("PolarisToastActions").showToast({
                    persistOnNavigate: !0,
                    text: e(n)
                }))
            })
        }
    }
    l.closeAccountRecoveryModal = s, l.sendAccontRecoveryEmail = u, l.sendAccountRecoverySms = c
}), 98)