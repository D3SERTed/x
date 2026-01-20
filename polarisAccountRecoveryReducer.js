__d("polarisAccountRecoveryReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        options: null,
        query: null,
        showAccountRecoveryModal: !1,
        targetUsername: null
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "SHOW_ACCOUNT_RECOVERY_MODAL":
                return babelHelpers.extends({}, t, {
                    query: n.query,
                    showAccountRecoveryModal: !0,
                    wasRecoveryEmailSentForBoostUser: n.wasRecoveryEmailSentForBoostUser
                });
            case "ACCOUNT_RECOVERY_MODAL_DISMISSED":
                return babelHelpers.extends({}, t, {
                    showAccountRecoveryModal: !1
                });
            case "ACCOUNT_RECOVERY_OPTIONS_FETCHED":
                return babelHelpers.extends({}, t, {
                    options: n.options,
                    query: n.query,
                    showAccountRecoveryModal: !0
                });
            case "ACCOUNT_RECOVERY_SET_TARGET_USERNAME":
                return babelHelpers.extends({}, t, {
                    targetUsername: n.targetUsername
                });
            case "FETCH_ACCOUNT_RECOVERY_OPTIONS_FAILED":
                return babelHelpers.extends({}, t, {
                    options: null,
                    showAccountRecoveryModal: !0
                });
            default:
                return t
        }
    }
    i.default = l
}), 66)