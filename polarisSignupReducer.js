__d("polarisSignupReducer", ["PolarisConsentTypes", "PolarisSignupTypes", "mapObject", "polarisNormalizeSignupResponse"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
        adsFreeSubscriptionExists: !1,
        emailConfirmationCodeRequest: null,
        emailSignupCode: null,
        fbOAuth: void 0,
        fbProfile: void 0,
        gdprRequired: !1,
        lastFBAccessToken: void 0,
        phoneSignupConfirmStep: null,
        regulatoryConsentModalShown: !1,
        requestInFlight: !1,
        resentResetCode: !1,
        signupAgeSpecificError: void 0,
        signupCredentials: null,
        signupFocusedField: {
            current: null,
            previous: []
        },
        signupNonSpecificError: void 0,
        signupResult: void 0,
        smsCode: void 0,
        step: o("PolarisSignupTypes").getFirstStep(),
        stickyError: !1,
        submissionCount: 0,
        tosVersion: o("PolarisConsentTypes").TosVersion.DEFAULT,
        usernameSuggestions: void 0
    };

    function u(e, t) {
        var n;
        switch (e === void 0 && (e = s), t.type) {
            case "FB_INFO_FAILED_TO_FETCH":
                return babelHelpers.extends({}, e, {
                    fbProfile: {
                        error: !0,
                        result: void 0
                    }
                });
            case "FB_INFO_FETCHED":
                return babelHelpers.extends({}, e, {
                    fbProfile: {
                        error: !1,
                        id: t.id,
                        result: {
                            email: t.email,
                            name: t.name,
                            phone: t.phone,
                            profilePictureUrl: t.profilePictureUrl
                        }
                    }
                });
            case "FB_SIGNUP_OAUTH_RECEIVED":
                return babelHelpers.extends({}, s, {
                    fbOAuth: t.response,
                    lastFBAccessToken: t.response.accessToken
                });
            case "FB_CONNECT_STATUS_RECEIVED":
                return babelHelpers.extends({}, e, {
                    lastFBAccessToken: (n = t.authResponse) == null ? void 0 : n.accessToken
                });
            case "FB_SIGNUP_OAUTH_LANDED":
                return babelHelpers.extends({}, e, {
                    fbOAuth: t.response
                });
            case "FB_LOGIN_ATTEMPTED":
                return t.skipped ? babelHelpers.extends({}, e) : babelHelpers.extends({}, e, {
                    requestInFlight: !0
                });
            case "FB_LOGIN_FAILED":
                return t.skipped ? babelHelpers.extends({}, e) : babelHelpers.extends({}, e, {
                    requestInFlight: !1
                });
            case "LOGIN_OR_SIGNUP_PAGE_LOADED":
                return babelHelpers.extends({}, s, {
                    gdprRequired: t.gdprRequired,
                    signupResult: s.signupResult,
                    step: o("PolarisSignupTypes").getFirstStep(),
                    tosVersion: t.tosVersion
                });
            case "LANDING_PAGE_LOADED":
                return babelHelpers.extends({}, e, {
                    gdprRequired: t.gdprRequired,
                    tosVersion: t.tosVersion
                });
            case "MULTI_STEP_SIGNUP_PAGE_LOADED":
                return babelHelpers.extends({}, e, {
                    gdprRequired: t.gdprRequired,
                    tosVersion: t.tosVersion
                });
            case "SET_TOS_VERSION":
                return babelHelpers.extends({}, e, {
                    tosVersion: t.tosVersion
                });
            case "SIGNUP_FORM_GO_BACK": {
                var r;
                if (e.signupResult != null && e.signupResult.fields != null) {
                    var a = babelHelpers.extends({}, e.signupResult.fields, {
                        birthday: o("polarisNormalizeSignupResponse").emptyFieldResult,
                        password: o("polarisNormalizeSignupResponse").emptyFieldResult,
                        username: e.signupResult.fields.username
                    });
                    r = babelHelpers.extends({}, e.signupResult, {
                        fields: a
                    })
                }
                return babelHelpers.extends({}, e, {
                    signupCredentials: babelHelpers.extends({}, e.signupCredentials, {
                        birthday: void 0,
                        password: void 0
                    }),
                    signupResult: r,
                    step: o("PolarisSignupTypes").STEP.base
                })
            }
            case "SIGNUP_FORM_FOCUS_CHANGED":
            case "FB_SIGNUP_FORM_FOCUS_CHANGED":
                return c(e, t.focusedField);
            case "SIGNUP_DRY_RUN_RESULT_RECEIVED":
                return p(e, t);
            case "FB_SIGNUP_DRY_RUN_RESULT_RECEIVED":
                return p(e, t);
            case "SIGNUP_ATTEMPTED":
            case "FB_SIGNUP_ATTEMPTED":
            case "PHONE_SIGNUP_CODE_REQUESTED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !0,
                    stickyError: !1
                });
            case "SIGNUP_ERROR":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !1,
                    signupAgeSpecificError: t.errorMessage
                });
            case "SIGNUP_FAILED":
                return m(e, t);
            case "FB_SIGNUP_FAILED":
                return m(e, t);
            case "PHONE_SIGNUP_CODE_REQUEST_FAILED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !1,
                    signupNonSpecificError: t.message,
                    signupResult: null,
                    submissionCount: e.submissionCount + 1
                });
            case "PHONE_SIGNUP_CODE_SENT":
                return babelHelpers.extends({}, e, {
                    phoneSignupConfirmStep: "enterCode",
                    requestInFlight: !1,
                    signupCredentials: {
                        birthday: t.formContents.birthday,
                        clientId: t.clientId,
                        fullName: t.formContents.fullName,
                        optIntoOneTap: t.formContents.optIntoOneTap,
                        password: t.formContents.password || "",
                        phoneNumber: t.formContents.emailOrPhone || "",
                        username: t.formContents.username
                    },
                    step: o("PolarisSignupTypes").STEP.phoneConfirmation
                });
            case "PHONE_SIGNUP_STEP_SWITCHED":
                return babelHelpers.extends({}, e, {
                    phoneSignupConfirmStep: t.newStep,
                    resentResetCode: !1
                });
            case "PHONE_SIGNUP_CODE_REREQUESTED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !0,
                    stickyError: !1
                });
            case "PHONE_SIGNUP_CODE_REREQUEST_FAILED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !1,
                    signupNonSpecificError: t.message,
                    submissionCount: e.submissionCount + 1
                });
            case "PHONE_SIGNUP_CODE_RESENT":
                return babelHelpers.extends({}, e, {
                    phoneSignupConfirmStep: "enterCode",
                    requestInFlight: !1,
                    resentResetCode: !0,
                    signupCredentials: babelHelpers.extends({}, e.signupCredentials, {
                        phoneNumber: t.phoneNumber
                    })
                });
            case "PHONE_SIGNUP_CODE_VERIFICATION_FAILED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !1,
                    signupNonSpecificError: t.message
                });
            case "PHONE_SIGNUP_CODE_VERIFICATION_REQUESTED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !0
                });
            case "PHONE_SIGNUP_CODE_VERIFICATION_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !1,
                    signupCredentials: babelHelpers.extends({}, e.signupCredentials, {
                        smsCode: t.smsCode
                    }),
                    signupNonSpecificError: void 0
                });
            case "SIGNUP_BIRTHDAY_REQUESTED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !1,
                    step: o("PolarisSignupTypes").STEP.birthday
                });
            case "SIGNUP_BIRTHDAY_PROCESSING":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !0
                });
            case "SIGNUP_BIRTHDAY_FAILED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !1
                });
            case "SIGNUP_EMAIL_CONFIRMATION_STEP_REQUESTED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !1,
                    step: o("PolarisSignupTypes").STEP.emailConfirmation
                });
            case "SIGNUP_ACCEPT_TERMS_REQUESTED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !1,
                    step: o("PolarisSignupTypes").STEP.acceptTerms
                });
            case "REQUEST_CAPTCHA": {
                var i;
                if (e.signupResult != null && e.signupResult.fields != null) {
                    var l = {
                            error: void 0,
                            errorCode: void 0,
                            validated: !0,
                            value: t.emailOrPhone
                        },
                        u = babelHelpers.extends({}, e.signupResult.fields, {
                            emailOrPhone: l
                        });
                    i = babelHelpers.extends({}, e.signupResult, {
                        fields: u
                    })
                }
                return babelHelpers.extends({}, e, {
                    requestInFlight: !1,
                    signupResult: i,
                    step: o("PolarisSignupTypes").STEP.captcha
                })
            }
            case "USERNAME_SUGGESTIONS_FETCHED":
                return babelHelpers.extends({}, e, {
                    usernameSuggestions: t.suggestions
                });
            case "USERNAME_SUGGESTIONS_FETCH_FAILED":
                return babelHelpers.extends({}, e, {
                    usernameSuggestions: []
                });
            case "SIGNUP_AGE_VERIFICATION_SUCCEEDED": {
                var d;
                if (e.signupResult != null && e.signupResult.fields != null) {
                    var _ = {
                            error: void 0,
                            errorCode: void 0,
                            validated: !0,
                            value: t.birthday
                        },
                        f = babelHelpers.extends({}, e.signupResult.fields, {
                            birthday: _
                        });
                    d = babelHelpers.extends({}, e.signupResult, {
                        fields: f
                    })
                }
                return babelHelpers.extends({}, e, {
                    signupResult: d
                })
            }
            case "SIGNUP_CONFIRMATION_EMAIL_REQUESTED":
                return babelHelpers.extends({}, e, {
                    emailConfirmationCodeRequest: {
                        error: null,
                        inProgress: !0,
                        require_captcha: !1
                    },
                    emailSignupCode: null
                });
            case "SIGNUP_CONFIRMATION_EMAIL_SUCCEEDED":
                return babelHelpers.extends({}, e, {
                    emailConfirmationCodeRequest: {
                        error: null,
                        inProgress: !1,
                        require_captcha: !1
                    }
                });
            case "SIGNUP_CONFIRMATION_EMAIL_FAILED":
                return babelHelpers.extends({}, e, {
                    emailConfirmationCodeRequest: {
                        error: t.error,
                        inProgress: !1,
                        require_captcha: !1
                    }
                });
            case "SIGNUP_CONFIRMATION_EMAIL_RECAPTCHA":
                return babelHelpers.extends({}, e, {
                    emailConfirmationCodeRequest: {
                        error: null,
                        inProgress: !1,
                        require_captcha: !0
                    }
                });
            case "SIGNUP_SET_EMAIL_SIGNUP_CODE":
                return babelHelpers.extends({}, e, {
                    emailSignupCode: t.signupCode
                });
            case "EMAIL_SIGNUP_CODE_REQUESTED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !0
                });
            case "EMAIL_SIGNUP_CODE_FAILED":
                return babelHelpers.extends({}, e, {
                    requestInFlight: !1,
                    signupNonSpecificError: t.errorMessage
                });
            case "SHOW_REGULATORY_CONSENT_MODAL":
                return babelHelpers.extends({}, e, {
                    regulatoryConsentModalShown: !0
                });
            case "REGULATORY_CONSENT_MODAL_DISMISSED":
                return babelHelpers.extends({}, e, {
                    regulatoryConsentModalShown: !1
                });
            case "SIGNUP_ADS_FREE_SUBSCRIPTION_EXISTS":
                return babelHelpers.extends({}, e, {
                    adsFreeSubscriptionExists: !0
                });
            default:
                return e
        }
    }

    function c(e, t) {
        var n = e.signupFocusedField.previous;
        return t != null && n.indexOf(t) === -1 && (n = [].concat(n, [t])), babelHelpers.extends({}, e, {
            signupFocusedField: {
                current: t,
                previous: n
            },
            stickyError: !1
        })
    }

    function d(t, n, o) {
        var a = t.signupFocusedField,
            i = !!t.signupResult,
            l = n.wasDryRun;
        return babelHelpers.extends({}, n, {
            fields: (e || (e = r("mapObject")))(n.fields, function(e, t) {
                if (e == null) return null;
                var n = a.current === t,
                    r = a.previous.indexOf(t) !== -1,
                    s = e.validated === !0 && e.value === "",
                    u = n || !r && !i,
                    c = n || !r;
                return s === !0 || l && (o ? c : u) ? {
                    value: e.value
                } : e
            })
        })
    }

    function m(e, t) {
        return babelHelpers.extends({}, _(e, t.result, t.usernameSuggestions, !1), {
            requestInFlight: !1,
            stickyError: !0,
            submissionCount: e.submissionCount + 1
        })
    }

    function p(e, t) {
        if (t.type === "SIGNUP_DRY_RUN_RESULT_RECEIVED" && t.fromPhoneSignup === !0) {
            var n = babelHelpers.extends({}, t, {
                result: babelHelpers.extends({}, t.result, {
                    wasDryRun: !1
                })
            });
            return m(e, n)
        }
        return e.requestInFlight || e.stickyError ? e : _(e, t.result, t.usernameSuggestions, t.isInlineDryRun === !0)
    }

    function _(e, t, n, r) {
        return babelHelpers.extends({}, e, {
            signupNonSpecificError: t.otherError,
            signupResult: d(e, t, r),
            usernameSuggestions: n || e.usernameSuggestions
        })
    }
    l.INITIAL_STATE = s, l.signupReducer = u
}), 98)