__d("polarisTwoFactorReducer", ["invariant", "PolarisAuthStrings"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        eligibleForMultipleTotp: !1,
        fromFB: !1,
        fromFxAuth: !1,
        identifier: "string",
        isInSowaExperience: !1,
        lastCodeSentAt: 0,
        lastFourDigits: "string",
        maskedPhoneNumber: "string",
        message: null,
        requestInFlight: !1,
        showTrustedDevice: !1,
        smsTwoFactorOn: !1,
        totpTwoFactorOn: !1,
        username: "string"
    };

    function u(e, t) {
        return e || s(0, 51531, t), e
    }

    function c(e, t) {
        switch (e === void 0 && (e = null), t.type) {
            case "TWO_FACTOR_CHALLENGE_RECEIVED":
                return {
                    eligibleForMultipleTotp: t.eligibleForMultipleTotp, fromFB: t.fromFB, fromFxAuth: t.fromFxAuth, identifier: t.identifier, isInSowaExperience: t.isInSowaExperience, lastCodeSentAt: t.totpTwoFactorOn ? null : t.timeReceived, lastFourDigits: t.lastFourDigits, maskedPhoneNumber: t.maskedPhoneNumber, message: null, requestInFlight: !1, showTrustedDevice: t.showTrustedDevice, smsTwoFactorOn: t.smsTwoFactorOn, totpTwoFactorOn: t.totpTwoFactorOn, username: t.username
                };
            case "TWO_FACTOR_VERIFY_ATTEMPTED":
                return babelHelpers.extends({}, u(e, t.type), {
                    requestInFlight: !0
                });
            case "TWO_FACTOR_VERIFY_FAILED":
                return babelHelpers.extends({}, u(e, t.type), {
                    message: {
                        isError: !0,
                        text: t.message
                    },
                    requestInFlight: !1
                });
            case "TWO_FACTOR_VERIFY_SUCCEEDED":
                return e;
            case "TWO_FACTOR_CODE_REQUESTED":
                return e;
            case "TWO_FACTOR_CODE_REQUEST_FAILED":
                return babelHelpers.extends({}, u(e, t.type), {
                    message: {
                        isError: !0,
                        text: t.message
                    }
                });
            case "TWO_FACTOR_CODE_SENT": {
                var n = u(e, t.type),
                    r = t.verificationMethod === "SMS";
                return babelHelpers.extends({}, n, {
                    identifier: t.identifier,
                    lastCodeSentAt: t.timeSent,
                    message: {
                        isError: !1,
                        text: a(r, n.lastCodeSentAt != null)
                    }
                })
            }
            default:
                return e
        }

        function a(e, t) {
            return t ? e ? o("PolarisAuthStrings").TWOFAC_CODE_RESENT_TEXT : o("PolarisAuthStrings").TWOFAC_WHATSAPP_CODE_RESENT_TEXT : e ? o("PolarisAuthStrings").TWOFAC_CODE_SENT_TEXT : o("PolarisAuthStrings").TWOFAC_WHATSAPP_CODE_SENT_TEXT
        }
    }
    l.INITIAL_STATE = e, l.twoFactorReducer = c
}), 98)