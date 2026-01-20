__d("polarisConsentReducer", ["PolarisConsentConstants", "PolarisConsentTypes", "uuidv4", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        consents: {},
        dob: {
            dirty: !0,
            errorMessage: "",
            value: null
        },
        email: {
            dirty: !0,
            errorMessage: "",
            value: ""
        },
        entrypointType: null,
        ipFingerprintingDismissed: !1,
        isLoading: !1,
        isModalOpen: !1,
        isUpdating: !1,
        primaryButtonText: "",
        screenKey: null,
        sessionId: "",
        tosVersion: void 0
    };

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "LOAD_TERMS_UNBLOCK_PAGE":
                return babelHelpers.extends({}, t, {
                    entrypointType: o("PolarisConsentTypes").ConsentEntrypoints.BLOCK,
                    sessionId: r("uuidv4")()
                });
            case "CLOSE_CONSENT_MODAL":
                return babelHelpers.extends({}, t, {
                    isModalOpen: !1
                });
            case "FETCH_CONSENTS_REQUESTED":
                return babelHelpers.extends({}, t, {
                    entrypointType: t.entrypointType || n.entrypointType,
                    isLoading: !0,
                    isModalOpen: !0,
                    sessionId: t.sessionId || r("uuidv4")()
                });
            case "FETCH_CONSENTS_SUCCESS":
            case "UPDATE_CONSENT_SUCCESS":
            case "UPDATE_CONSENT_DOB_SUCCESS":
            case "SEND_PARENTAL_CONSENT_EMAIL_SUCCESS":
            case "SKIP_PARENTAL_CONSENT_SUCCESS": {
                var a, i;
                if (n.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.FINISHED && n.type !== "FETCH_CONSENTS_SUCCESS") return e;
                var l = (a = t) == null || (a = a.dob) == null ? void 0 : a.value,
                    s = n == null || (i = n.consents) == null ? void 0 : i.dob;
                return babelHelpers.extends({}, t, {
                    consents: babelHelpers.extends({}, t.consents, n.consents),
                    dob: babelHelpers.extends({}, t.dob, {
                        dirty: !0,
                        value: l === null && s ? o("PolarisConsentConstants").getInitialDate(s.age) : l
                    }),
                    gdpr_s: n.gdpr_s,
                    isLoading: !1,
                    isUpdating: !1,
                    primaryButtonText: n.primaryButtonText,
                    screenKey: n.screenKey,
                    tosVersion: n.tosVersion
                })
            }
            case "FETCH_CONSENTS_FAILED":
                return babelHelpers.extends({}, t, {
                    isLoading: !1
                });
            case "UPDATE_CONSENT_REQUESTED":
            case "UPDATE_CONSENT_DOB_REQUESTED":
            case "SEND_PARENTAL_CONSENT_EMAIL_REQUESTED":
            case "SKIP_PARENTAL_CONSENT_REQUESTED":
                return babelHelpers.extends({}, t, {
                    isUpdating: !0
                });
            case "UPDATE_CONSENT_FAILED":
                return babelHelpers.extends({}, t, {
                    isUpdating: !1
                });
            case "UPDATE_CONSENT_DOB_FAILED":
                return babelHelpers.extends({}, t, {
                    dob: babelHelpers.extends({}, t.dob, {
                        dirty: !1,
                        errorMessage: n.errorMessage
                    }),
                    isUpdating: !1
                });
            case "SEND_PARENTAL_CONSENT_EMAIL_FAILED":
            case "SKIP_PARENTAL_CONSENT_FAILED":
                return babelHelpers.extends({}, t, {
                    email: babelHelpers.extends({}, t.email, {
                        dirty: !1,
                        errorMessage: n.errorMessage
                    }),
                    isUpdating: !1
                });
            case "DOB_FIELD_CHANGE":
                return babelHelpers.extends({}, t, {
                    dob: babelHelpers.extends({}, t.dob, {
                        dirty: !0,
                        value: n.dob
                    })
                });
            case "PARENTAL_EMAIL_FIELD_CHANGE":
                return r("vulture")("fPYPvvibhVwz5bHteN9d8djrPiI="), babelHelpers.extends({}, t, {
                    email: babelHelpers.extends({}, t.email, {
                        dirty: !0,
                        value: n.email
                    })
                });
            case "IP_FINGERPRINTING_DISMISSED":
                return babelHelpers.extends({}, t, {
                    ipFingerprintingDismissed: !0
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.consentReducer = s
}), 98)