__d("polarisMultiSignupReducer", ["PolarisMultiSignupConstants", "PolarisMultiSignupTypes", "nullthrows", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
        accountExists: !1,
        accountPrivacySelected: (e = o("PolarisMultiSignupConstants")).INITIAL_NULL_FIELD_VALUE,
        birthday: e.INITIAL_NULL_FIELD_VALUE,
        captchaToken: e.INITIAL_NULL_FIELD_VALUE,
        contactPointType: o("PolarisMultiSignupTypes").CONTACT_POINT_TYPE.phone,
        countryCode: null,
        email: e.INITIAL_FIELD_VALUE,
        emailConfirmationCode: e.INITIAL_FIELD_VALUE,
        existingEmail: e.INITIAL_NULL_FIELD_VALUE,
        formattedPhoneNumber: null,
        fullName: e.INITIAL_FIELD_VALUE,
        password: e.INITIAL_FIELD_VALUE,
        phone: e.INITIAL_FIELD_VALUE,
        referralSource: null,
        showAccountExistsModal: !1,
        showLoginRedirectModal: !1,
        signupError: null,
        signupRequestInFlight: !1,
        succeeded: !1,
        twofac: e.INITIAL_FIELD_VALUE,
        username: e.INITIAL_FIELD_VALUE,
        usernameSuggestions: null,
        validatingForm: !1
    };

    function u(e, t) {
        var n, a;
        switch (e === void 0 && (e = s), t.type) {
            case "SIGNUP_ATTEMPTED":
                return babelHelpers.extends({}, e, {
                    signupRequestInFlight: !0
                });
            case "MULTI_SIGNUP_ENTERED":
                return babelHelpers.extends({}, e, {
                    countryCode: t.countryCode,
                    email: {
                        dirty: !1,
                        errorMessage: "",
                        value: ""
                    },
                    next: (n = t.next) != null ? n : "/",
                    phone: {
                        dirty: !1,
                        errorMessage: "",
                        value: ""
                    },
                    referralSource: t.referralSource
                });
            case "MULTI_SIGNUP_COUNTRY_CODE_CHANGED":
                return babelHelpers.extends({}, e, {
                    countryCode: t.countryCode
                });
            case "MULTI_SIGNUP_CONTACT_POINT_SWITCHED":
                return babelHelpers.extends({}, e, {
                    contactPointType: t.newContactPointType
                });
            case "MULTI_STEP_FORM_NEXT_CLICKED":
                return babelHelpers.extends({}, e, {
                    validatingForm: !0
                });
            case "MULTI_STEP_FORM_LOADED":
                return babelHelpers.extends({}, e, {
                    validatingForm: !1
                });
            case "MULTI_STEP_FORM_FIELD_CHANGED":
                return babelHelpers.extends({}, e, (a = {}, a[t.fieldName] = babelHelpers.extends({}, e[t.fieldName], {
                    dirty: !0,
                    value: t.value
                }), a));
            case "PHONE_FORM_VALIDATION_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    phone: babelHelpers.extends({}, e.phone, {
                        dirty: !0
                    }),
                    validatingForm: !1
                });
            case "PHONE_FORM_VALIDATION_FAILED":
                return babelHelpers.extends({}, e, {
                    phone: babelHelpers.extends({}, e.phone, {
                        dirty: !1,
                        errorMessage: t.errorMessage
                    }),
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_PHONE_CODE_REQUEST_FAILED":
                return babelHelpers.extends({}, e, {
                    phone: babelHelpers.extends({}, e.phone, {
                        dirty: !1,
                        errorMessage: t.errorMessage
                    }),
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_NEW_PHONE_CODE_REQUEST_FAILED":
                return babelHelpers.extends({}, e, {
                    twofac: babelHelpers.extends({}, e.twofac, {
                        dirty: !1,
                        errorMessage: t.errorMessage
                    }),
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_PHONE_CODE_SENT":
                return babelHelpers.extends({}, e, {
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_EMAIL_CONFIRMATION_CODE_REQUESTED":
                return babelHelpers.extends({}, e, {
                    validatingForm: !0
                });
            case "MULTI_SIGNUP_EMAIL_CONFIRMATION_CODE_SENT":
                return babelHelpers.extends({}, e, {
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_EMAIL_CONFIRMATION_CODE_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    emailConfirmationCode: babelHelpers.extends({}, e.emailConfirmationCode, {
                        dirty: !0
                    }),
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_EMAIL_CONFIRMATION_CODE_FAILED":
                return babelHelpers.extends({}, e, {
                    emailConfirmationCode: babelHelpers.extends({}, e.emailConfirmationCode, {
                        dirty: !1,
                        errorMessage: t.errorMessage
                    }),
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_EMAIL_VERIFICATION_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    email: babelHelpers.extends({}, e.email, {
                        dirty: !0
                    }),
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_EMAIL_VERIFICATION_FAILED":
                return babelHelpers.extends({}, e, {
                    email: babelHelpers.extends({}, e.email, {
                        dirty: !1,
                        errorMessage: t.errorMessage
                    }),
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_PHONE_CODE_REQUESTED":
                return babelHelpers.extends({}, e, {
                    formattedPhoneNumber: t.formattedPhoneNumber,
                    validatingForm: t.validatingForm
                });
            case "MULTI_SIGNUP_CODE_VERIFICATION_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    twofac: babelHelpers.extends({}, e.twofac, {
                        dirty: !0
                    }),
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_CODE_VERIFICATION_FAILED":
                return babelHelpers.extends({}, e, {
                    twofac: babelHelpers.extends({}, e.twofac, {
                        dirty: !1,
                        errorMessage: t.errorMessage
                    }),
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_AGE_VERIFICATION_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    birthday: babelHelpers.extends({}, e.birthday, {
                        dirty: !1
                    }),
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_AGE_VERIFICATION_FAILED":
                return babelHelpers.extends({}, e, {
                    birthday: babelHelpers.extends({}, e.birthday, {
                        dirty: !0
                    }),
                    signupError: babelHelpers.extends({
                        showDialog: t.errorDialog != null
                    }, t.errorDialog != null ? {
                        errorConfirmation: t.errorDialog.errorConfirmation,
                        errorMessage: t.errorDialog.errorMessage,
                        errorTitle: t.errorDialog.errorTitle,
                        fieldName: o("PolarisMultiSignupTypes").FIELD_NAME.birthday
                    } : Object.freeze({})),
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_USERNAME_SUGGESTIONS_FETCHED":
                return babelHelpers.extends({}, e, {
                    username: babelHelpers.extends({}, e.username, {
                        dirty: !0,
                        value: t.suggestions[0]
                    }),
                    usernameSuggestions: t.suggestions,
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_USERNAME_SUGGESTIONS_FETCH_FAILED":
                return babelHelpers.extends({}, e, {
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_USERNAME_REFRESHED": {
                r("vulture")("zqGfJdFR1fn5cgFScPbDYyko_wo=");
                var i = e,
                    l = i.username,
                    u = r("nullthrows")(e.usernameSuggestions),
                    m = u.indexOf(l.value);
                return babelHelpers.extends({}, e, {
                    username: babelHelpers.extends({}, l, {
                        dirty: !0,
                        value: u[++m] || u[0]
                    })
                })
            }
            case "MULTI_SIGNUP_ACCOUNT_PRIVACY_SELECTION_UPDATED":
                return r("vulture")("sJGohYqe1fxkszQ8ZHcYwxEKDWY="), babelHelpers.extends({}, e, {
                    accountPrivacySelected: {
                        dirty: !1,
                        errorMessage: "",
                        value: t.selected
                    },
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_CAPTCHA_SOLVED":
                return babelHelpers.extends({}, e, {
                    captchaToken: {
                        dirty: !1,
                        errorMessage: "",
                        value: t.captchaToken
                    },
                    validatingForm: !1
                });
            case "MULTI_SIGNUP_FAILED": {
                var p;
                if (t.result.otherError != null && t.result.otherError !== "") return babelHelpers.extends({}, e, {
                    signupError: {
                        showDialog: !0
                    },
                    signupRequestInFlight: !1,
                    validatingForm: !1
                });
                var _ = r("nullthrows")(c(t.result)),
                    f = _[0],
                    g = _[1];
                return babelHelpers.extends({}, e, (p = {}, p[f] = babelHelpers.extends({}, e[f], {
                    dirty: !1,
                    errorMessage: g.error
                }), p.signupError = {
                    errorMessage: g.error,
                    fieldName: f,
                    showDialog: !0
                }, p.signupRequestInFlight = !1, p.validatingForm = !1, p))
            }
            case "MULTI_SIGNUP_NAME_PASSWORD_VERIFICATION_FAILED": {
                var h, y, C = r("nullthrows")(d(t.result));
                return babelHelpers.extends({}, e, {
                    fullName: {
                        dirty: !1,
                        errorMessage: (h = C.get("fullName")) == null ? void 0 : h.error,
                        value: e.fullName.value
                    },
                    password: {
                        dirty: !1,
                        errorMessage: (y = C.get("password")) == null ? void 0 : y.error,
                        value: e.password.value
                    },
                    signupRequestInFlight: !1,
                    validatingForm: !1
                })
            }
            case "SIGNUP_ERROR_CONFIRMED":
                return babelHelpers.extends({}, e, {
                    signupError: babelHelpers.extends({}, e.signupError, {
                        showDialog: !1
                    })
                });
            case "SIGNUP_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    succeeded: !0
                });
            default:
                return e
        }
    }

    function c(e) {
        for (var t of Object.entries(e.fields)) {
            var n = t[0],
                r = t[1];
            if (r = r, n = n, r && r.error != null && r.error !== "" && r.validated !== !0) return [n, r]
        }
        return null
    }

    function d(e) {
        var t = new Map;
        for (var n of Object.keys(o("PolarisMultiSignupTypes").FIELD_NAME))
            if (Object.prototype.hasOwnProperty.call(e.fields, n)) {
                var r = e.fields[n];
                r && r.error != null && r.error !== "" && r.validated !== !0 && t.set(n, r)
            } return t
    }
    l.default = u
}), 98)