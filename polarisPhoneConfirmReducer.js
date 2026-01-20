__d("polarisPhoneConfirmReducer", ["vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        phoneNumber: null,
        requestInFlight: !1,
        returnUrl: null,
        showPhoneForm: !1
    };

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "INITIALIZE_FORM":
                return babelHelpers.extends({}, t, {
                    showPhoneForm: n.showPhoneForm
                });
            case "PHONE_CONFIRM_SMS_CODE_REQUESTED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !0
                });
            case "PHONE_CONFIRM_SMS_CODE_SENT":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !1,
                    showPhoneForm: !1
                });
            case "PHONE_CONFIRM_SMS_CODE_SEND_FAILED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !1
                });
            case "PHONE_CONFIRM_SMS_CODE_SUBMITTED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !0
                });
            case "PHONE_CONFIRM_SMS_CODE_VERIFY_SUCCESS":
            case "PHONE_CONFIRM_SMS_CODE_VERIFY_FAILED":
                return babelHelpers.extends({}, t, {
                    requestInFlight: !1
                });
            case "SHOW_PHONE_FORM":
                return babelHelpers.extends({}, t, {
                    showPhoneForm: !0
                });
            case "UPDATE_PHONE_NUMBER":
                return r("vulture")("TOCPCHDudbTady6rdhKLSwzAmSA="), babelHelpers.extends({}, t, {
                    phoneNumber: n.phoneNumber
                });
            case "UPDATE_RETURN_URL":
                return r("vulture")("O54uEZTlS6iX_lKGaiPYG9oTufM="), babelHelpers.extends({}, t, {
                    returnUrl: n.returnUrl
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.phoneConfirmReducer = s
}), 98)