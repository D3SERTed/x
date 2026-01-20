__d("PolarisSignupActions", ["invariant", "PolarisAPIGetUsernameSuggestions", "PolarisAPIRequestSignupSMSCode", "PolarisAPISignup", "PolarisAPIValidateSignupSMSCode", "PolarisAPIVerifyAge", "PolarisAgeCollectionHelpers", "PolarisAuthLimitedRegistrationHelpers", "PolarisAuthStrings", "PolarisConsentActions", "PolarisDateHelpers", "PolarisInstajax", "PolarisMachineID", "PolarisRegistrationLogger", "PolarisSignupAPI", "PolarisSignupActionConstants", "PolarisSignupActionSignup", "PolarisSignupDryRunExitError", "PolarisSignupGetAPISignupFields", "PolarisSignupSeamlessLogin", "PolarisSignupTypes", "PolarisToastActions", "PolarisUA", "Promise", "asyncToGeneratorRuntime", "isStringNullOrEmpty", "nullthrows", "polarisGetAppPlatform", "polarisIsPhoneNumber", "polarisLogAction", "polarisNormalizeSignupResponse", "polarisSignupSelectors", "vulture"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e;

    function u(e) {
        var t = e.eventName,
            n = e.formContents,
            r = e.referralSource,
            a = e.source,
            i = n.emailOrPhone,
            l = i != null ? y(i) : void 0;
        o("PolarisRegistrationLogger").logRegistrationEvent({
            contactpoint: n.emailOrPhone,
            contactpoint_type: l,
            containermodule: a,
            event_name: t,
            full_name: n.fullName,
            referral_source: r,
            username: n.username
        })
    }

    function c(e, t, n) {
        return function(r, a) {
            var i, l, u = a().auth,
                c = u.signup && u.signup.signupCredentials,
                d = (i = n != null ? n : c == null ? void 0 : c.username) != null ? i : "",
                m = (l = u.multiSignup) == null ? void 0 : l.referralSource;
            c || s(0, 51693), o("PolarisRegistrationLogger").logRegistrationEvent({
                confirmation_code: e,
                contactpoint: c.phoneNumber,
                contactpoint_type: "phone",
                containermodule: t,
                event_name: "confirmation_code_submit",
                full_name: c.fullName,
                referral_source: m,
                username: d
            });
            var p = babelHelpers.extends({}, c, {
                emailOrPhone: c.phoneNumber,
                smsCode: e,
                username: d
            });
            o("PolarisUA").isMobile(), r(o("PolarisSignupActionSignup").signup(p, t))
        }
    }

    function d(e, t, n) {
        return function(r) {
            o("PolarisAPIGetUsernameSuggestions").getUsernameSuggestions(e || "", t || "").then(function(n) {
                var o = n.suggestions;
                r({
                    forEmail: e,
                    forFullName: t,
                    suggestions: o,
                    type: "USERNAME_SUGGESTIONS_FETCHED"
                })
            }).catch(function() {
                o("PolarisRegistrationLogger").logRegistrationEvent({
                    contactpoint_type: n,
                    event_name: "username_suggestions_fetch_failed"
                }), r({
                    type: "USERNAME_SUGGESTIONS_FETCH_FAILED"
                })
            })
        }
    }

    function m(e, t) {
        return function(n, r) {
            n({
                focusedField: t,
                formContents: e,
                type: "SIGNUP_FORM_FOCUS_CHANGED"
            })
        }
    }
    var p, _ = ["username", "password", "emailOrPhone", "fullName"];

    function f(t) {
        var a = o("PolarisMachineID").getMID() || "";
        return function(i, l) {
            var u = l().auth.signup;
            u || s(0, 51714);
            var c = u.requestInFlight,
                d = u.signupResult,
                m = d ? d.fields.emailOrPhone && d.fields.emailOrPhone.value !== t.emailOrPhone : t.emailOrPhone !== void 0,
                f = d ? d.fields.fullName && d.fields.fullName.value !== t.fullName : t.fullName !== void 0,
                g = d == null ? t.username !== void 0 : d.fields.username && d.fields.username.value !== t.username,
                h = !Object.keys(t).some(function(e) {
                    return t[e]
                }),
                y = _,
                C = d ? y.some(function(e) {
                    return (d.fields[e] || {}).value !== t[e]
                }) : !h;
            if (C && !c) {
                p && (p.abort(), p = null), t.emailOrPhone != null || s(0, 51697);
                var b = r("polarisIsPhoneNumber")(t.emailOrPhone),
                    v = o("PolarisSignupGetAPISignupFields").getAPISignupFields(t, {
                        email: b ? void 0 : t.emailOrPhone,
                        phoneNumber: b ? t.emailOrPhone : void 0
                    });
                return b && (v.clientId = a), o("PolarisAPISignup").signupDryRun(v, function(e) {
                    p = e
                }).then(function(e) {
                    p = null, o("PolarisRegistrationLogger").logRegistrationEvent({
                        event_name: "signup_dryrun_success"
                    }), i({
                        formContents: t,
                        isInlineDryRun: !0,
                        result: o("polarisNormalizeSignupResponse").normalizeSignupResponse(e, t, !0),
                        type: "SIGNUP_DRY_RUN_RESULT_RECEIVED",
                        usernameSuggestions: (m != null && m || f || g ? e.username_suggestions : u == null ? void 0 : u.usernameSuggestions) || []
                    })
                }, function(e) {
                    var t, n = e instanceof o("PolarisInstajax").AjaxError ? (t = e.responseObject) == null ? void 0 : t.message : void 0;
                    o("PolarisRegistrationLogger").logRegistrationEvent({
                        error_message: n,
                        event_name: "signup_dryrun_failed"
                    })
                })
            }
            return (e || (e = n("Promise"))).resolve()
        }
    }

    function g(t) {
        return function(r) {
            return o("PolarisAPIVerifyAge").verifyAge(o("PolarisDateHelpers").dateStringToDateType(t)).then(function(o) {
                return o.eligible_to_register ? (r({
                    birthday: t,
                    type: "SIGNUP_AGE_VERIFICATION_SUCCEEDED"
                }), (e || (e = n("Promise"))).resolve()) : (e || (e = n("Promise"))).reject(new Error("failed to verify age"))
            }).catch(function(t) {
                return (e || (e = n("Promise"))).reject(t)
            })
        }
    }

    function h(t, r, a) {
        return function(i, l) {
            return t != null || s(0, 67032), o("PolarisAgeCollectionHelpers").maybeCooldownAgeAttempt(), o("PolarisAgeCollectionHelpers").isAgeBlockedFromSignup() ? (i(o("PolarisConsentActions").handleAgeSignupBlocked()), i(E()), i(a), (e || (e = n("Promise"))).resolve()) : (e || (e = n("Promise"))).resolve(i(g(t))).then(function(e) {
                i(r)
            }).catch(function() {
                o("PolarisAgeCollectionHelpers").incrementNumInvalidAgeAttempts(), o("PolarisAgeCollectionHelpers").saveAgeWrongAttemptSignal(t), o("PolarisAgeCollectionHelpers").isAgeBlockedFromSignup() && i(o("PolarisConsentActions").handleAgeSignupBlocked()), i(E()), i(a)
            })
        }
    }

    function y(e) {
        var t = r("polarisIsPhoneNumber")(e);
        return t ? "phone" : "email"
    }

    function C(t, a) {
        var i = o("PolarisMachineID").getMID() || "";
        return function(l) {
            var s = t.emailOrPhone;
            if (s == null) return r("polarisLogAction")("validationAttempt", {
                platform: o("polarisGetAppPlatform").getAppPlatform()
            }), o("PolarisSignupDryRunExitError").dryRunExitError();
            var c = r("polarisIsPhoneNumber")(s),
                d = y(s),
                m = {
                    platform: o("polarisGetAppPlatform").getAppPlatform(),
                    type: d
                };
            r("polarisLogAction")("validationAttempt", m), u({
                eventName: "form_submit",
                formContents: t,
                source: a
            });
            var _ = o("PolarisSignupGetAPISignupFields").getAPISignupFields(t, {
                clientId: i,
                email: c ? void 0 : t.emailOrPhone,
                fullName: t.fullName,
                phoneNumber: c ? t.emailOrPhone : void 0,
                seamlessLoginEnabled: "1"
            });
            return p && (p.abort(), p = null), n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                try {
                    var i = yield o("PolarisAPISignup").signupDryRun(_);
                    if (i.code === o("PolarisSignupActionConstants").VALID_CREDENTIALS_RESPONSE_CODE) return o("PolarisSignupSeamlessLogin").seamlessLogin(i, t, m, d, a, l), o("PolarisSignupDryRunExitError").dryRunExitError();
                    var s = o("polarisSignupSelectors").getAllErrorsFromSignupResponse(i.errors),
                        u = !1;
                    if (c ? u = o("polarisSignupSelectors").getErrorFromSignupResponse(s, "sms_code", {
                            isOnlyError: !0
                        }) : u = Object.keys(s).length === 0, !u && o("PolarisUA").isMobile() && o("polarisSignupSelectors").getErrorFromSignupResponse(s, "username", {
                            isOnlyError: !0
                        })) return (e || (e = n("Promise"))).resolve();
                    if (l({
                            formContents: t,
                            fromPhoneSignup: c,
                            result: o("polarisNormalizeSignupResponse").normalizeSignupResponse(i, t, !0),
                            type: "SIGNUP_DRY_RUN_RESULT_RECEIVED",
                            usernameSuggestions: i.username_suggestions || []
                        }), !u) {
                        r("polarisLogAction")("validationFailure", babelHelpers.extends({
                            fields: s
                        }, m));
                        var p = o("polarisNormalizeSignupResponse").normalizeSignupResponse(i, t);
                        for (var f in p.fields)
                            if (Object.prototype.hasOwnProperty.call(p.fields, f) && !(c && f === "sms_code")) {
                                var g = p.fields[f];
                                g.error && o("PolarisRegistrationLogger").logRegistrationEvent({
                                    contactpoint: t.emailOrPhone,
                                    contactpoint_type: d,
                                    containermodule: a,
                                    event_name: "form_input_error",
                                    full_name: t.fullName,
                                    input_error_type: g.errorCode,
                                    username: t.username
                                })
                            } return l({
                            result: p,
                            type: "SIGNUP_FAILED",
                            usernameSuggestions: i.username_suggestions
                        }), o("PolarisSignupDryRunExitError").dryRunExitError()
                    }
                    return c || r("polarisLogAction")("validationSuccess", m), (e || (e = n("Promise"))).resolve()
                } catch (e) {
                    var h, y = e instanceof o("PolarisInstajax").AjaxError ? (h = e.responseObject) == null ? void 0 : h.message : void 0;
                    return o("PolarisRegistrationLogger").logRegistrationEvent({
                        error_message: y,
                        event_name: "base_form_validation_failed"
                    }), o("PolarisSignupDryRunExitError").dryRunExitError()
                }
            })()
        }
    }

    function b(t, a) {
        var i = o("PolarisMachineID").getMID() || "",
            l = {
                platform: o("polarisGetAppPlatform").getAppPlatform(),
                type: "phone"
            },
            c = t.emailOrPhone;
        return c != null || s(0, 51691),
            function(s, d) {
                return n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    try {
                        var m, p = (m = d().auth.multiSignup) == null ? void 0 : m.referralSource,
                            _ = yield o("PolarisAPIRequestSignupSMSCode").requestSignupSMSCode(i, c, t.captcha);
                        if (_.require_captcha === !0) return s({
                            emailOrPhone: t.emailOrPhone || "",
                            type: "REQUEST_CAPTCHA"
                        }), u({
                            eventName: "captcha_required",
                            formContents: t,
                            referralSource: p,
                            source: a
                        }), (e || (e = n("Promise"))).resolve();
                        if (_.sms_sent === !0) return s({
                            clientId: i,
                            formContents: t,
                            type: "PHONE_SIGNUP_CODE_SENT"
                        }), r("polarisLogAction")("validationSuccess", l), u({
                            eventName: "confirmation_code_sent",
                            formContents: t,
                            referralSource: p,
                            source: a
                        }), (e || (e = n("Promise"))).resolve();
                        var f = _.errors || {},
                            g = Object.keys(f).map(function(e) {
                                return f[e][0]
                            })[0] || o("PolarisAuthStrings").ERROR_SIGNUP_UNKNOWN;
                        return s({
                            formContents: t,
                            message: g,
                            type: "PHONE_SIGNUP_CODE_REQUEST_FAILED"
                        }), r("polarisLogAction")("validationFailure", l), o("PolarisRegistrationLogger").logRegistrationEvent({
                            confirmation_error_type: "conf_code_not_sent",
                            contactpoint: t.emailOrPhone,
                            contactpoint_type: "phone",
                            containermodule: a,
                            error_message: JSON.stringify(f),
                            event_name: "confirmation_error",
                            full_name: t.fullName,
                            referral_source: p,
                            username: t.username
                        }), (e || (e = n("Promise"))).reject(new Error("phone signup code validation failure"))
                    } catch (i) {
                        var h = i instanceof o("PolarisInstajax").AjaxError ? i.responseObject : null,
                            y = (h == null ? void 0 : h.message) != null ? h == null ? void 0 : h.message : o("PolarisAuthStrings").ERROR_SIGNUP_UNKNOWN;
                        return s({
                            formContents: t,
                            message: y || o("PolarisAuthStrings").ERROR_SIGNUP_UNKNOWN,
                            type: "PHONE_SIGNUP_CODE_REQUEST_FAILED"
                        }), r("polarisLogAction")("validationFailure", l), o("PolarisRegistrationLogger").logRegistrationEvent({
                            confirmation_error_type: "conf_code_not_sent",
                            contactpoint: t.emailOrPhone,
                            contactpoint_type: "phone",
                            containermodule: a,
                            error_message: JSON.stringify(h),
                            event_name: "confirmation_error",
                            full_name: t.fullName,
                            username: t.username
                        }), (e || (e = n("Promise"))).reject(new Error("phone signup validation failure"))
                    }
                })()
            }
    }

    function v(t, r) {
        var a = o("PolarisMachineID").getMID() || "",
            i = t.emailOrPhone;
        return i != null || s(0, 51691),
            function(o) {
                return (e || (e = n("Promise"))).resolve(o(C(t, r))).then(function(e) {
                    o({
                        clientId: a,
                        formContents: t,
                        type: "PHONE_SIGNUP_CODE_REQUESTED"
                    }), o(b(t, r))
                }).catch(function(e) {
                    e && "_dryRunEarlyExit" in e
                })
            }
    }

    function S(e, t) {
        var a = e.emailOrPhone != null && r("polarisIsPhoneNumber")(e.emailOrPhone);
        return (function() {
            var r = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n, r) {
                if (a) {
                    var i = o("PolarisMachineID").getMID() || "",
                        l = e.emailOrPhone;
                    l != null || s(0, 51691), n({
                        clientId: i,
                        formContents: e,
                        type: "PHONE_SIGNUP_CODE_REQUESTED"
                    }), n(b(e, t))
                } else {
                    var u, c = e.emailOrPhone;
                    c != null || s(0, 51698), yield n(M(c, e.captcha)), ((u = r().signup.emailConfirmationCodeRequest) == null ? void 0 : u.require_captcha) !== !0 && n({
                        type: "SIGNUP_EMAIL_CONFIRMATION_STEP_REQUESTED"
                    })
                }
            });
            return function(e, t) {
                return r.apply(this, arguments)
            }
        })()
    }

    function R() {
        return function(e) {
            e({
                type: "SIGNUP_FORM_GO_BACK"
            })
        }
    }

    function L() {
        return {
            type: "SIGNUP_BIRTHDAY_PROCESSING"
        }
    }

    function E() {
        return {
            type: "SIGNUP_BIRTHDAY_FAILED"
        }
    }

    function k(e, t, n, r) {
        var a = e.birthday;
        a != null || s(0, 67031), u({
            eventName: "birthday_form_next_clicked",
            formContents: e,
            referralSource: r,
            source: t
        });
        var i = function(a) {
                u({
                    eventName: "age_verification_succeeded",
                    formContents: e,
                    referralSource: r,
                    source: t
                }), n(S(e, t))
            },
            l = function(a) {
                u({
                    eventName: "age_verification_failed",
                    formContents: e,
                    referralSource: r,
                    source: t
                }), o("PolarisAgeCollectionHelpers").isAgeBlockedFromSignup() || a({
                    errorMessage: o("PolarisAgeCollectionHelpers").WE_COULDNT_CREATE_AN_ACC,
                    type: "SIGNUP_ERROR"
                })
            };
        return n(h(a, i, l))
    }

    function I(t, a, i) {
        return i === void 0 && (i = {}),
            function(l, d) {
                var m, p, _ = o("PolarisMachineID").getMID(),
                    f = r("polarisIsPhoneNumber")((m = t == null ? void 0 : t.emailOrPhone) != null ? m : ""),
                    g = d();
                g.auth.signup != null || s(0, 756);
                var h = g.auth.signup.step,
                    y = (p = g.auth.multiSignup) == null ? void 0 : p.referralSource;
                switch (h) {
                    case o("PolarisSignupTypes").STEP.captcha:
                        return u({
                            eventName: "captcha_next_clicked",
                            formContents: t,
                            referralSource: y,
                            source: a
                        }), l(S(t, a));
                    case o("PolarisSignupTypes").STEP.birthday:
                        return k(t, a, l, y);
                    case o("PolarisSignupTypes").STEP.emailConfirmation:
                        return l(A(t, a, i));
                    case o("PolarisSignupTypes").STEP.phoneConfirmation: {
                        var b = g.signup.gdprRequired,
                            v = t.twofac;
                        return !r("isStringNullOrEmpty")(v) || s(0, 51694), b || o("PolarisUA").isMobile() || o("PolarisAuthLimitedRegistrationHelpers").shouldShowSouthKoreaTOS() ? l(x(v, a)) : l(c(v, a))
                    }
                    case o("PolarisSignupTypes").STEP.acceptTerms:
                        return l(T(f, g, t, a, i, _));
                    case o("PolarisSignupTypes").STEP.accountPrivacy:
                        return r("vulture")("NJrwr5YAtXa4DsWRQAqrC2zlvWk="), o("PolarisAuthLimitedRegistrationHelpers").shouldShowSouthKoreaTOS() ? l({
                            type: "SIGNUP_ACCEPT_TERMS_REQUESTED"
                        }) : l(T(f, g, t, a, i, _));
                    case o("PolarisSignupTypes").STEP.base:
                    default: {
                        if (t.birthday != null) {
                            var R = babelHelpers.extends({}, t, {
                                birthday: void 0
                            });
                            return (e || (e = n("Promise"))).resolve(l(C(R, a))).then(function() {
                                return k(t, a, l, y)
                            }).catch(function(e) {
                                e && "_dryRunEarlyExit" in e
                            })
                        }
                        return (e || (e = n("Promise"))).resolve(l(C(t, a))).then(function() {
                            return l({
                                type: "SIGNUP_BIRTHDAY_REQUESTED"
                            })
                        }).catch(function(e) {
                            e && "_dryRunEarlyExit" in e
                        })
                    }
                }
            }
    }

    function T(e, t, n, r, o, a) {
        return function(i) {
            i(D(e, t, n, r, o, a))
        }
    }

    function D(e, t, n, a, i, l) {
        return function(u, c) {
            var d = {};
            if (e) {
                var m, p = r("nullthrows")((m = t.auth.signup) == null ? void 0 : m.signupCredentials),
                    _ = t.signup.gdprRequired,
                    f = p.smsCode;
                !r("isStringNullOrEmpty")(f) || s(0, 51690), _ && (d.smsCode = f, d.emailOrPhone = p.phoneNumber)
            } else {
                var g, h, y = (g = (h = c().signup) == null ? void 0 : h.emailSignupCode) != null ? g : {},
                    C = y.signupCode;
                C != null || s(0, 51695), d.emailSignupCode = C
            }
            return u(o("PolarisSignupActionSignup").signup(babelHelpers.extends({}, n, d, {
                clientId: l
            }), a, i))
        }
    }

    function x(e, t) {
        var n = o("PolarisMachineID").getMID() || "";
        return function(a, i) {
            var l = i();
            l.auth.signup || s(0, 756);
            var u = r("nullthrows")(l.auth.signup.signupCredentials),
                c = r("nullthrows")(u.phoneNumber);
            return a({
                type: "PHONE_SIGNUP_CODE_VERIFICATION_REQUESTED"
            }), o("PolarisAPIValidateSignupSMSCode").validateSignupSMSCode(n, c, e).then(function(n) {
                if (n.verified)
                    if (a({
                            smsCode: e,
                            type: "PHONE_SIGNUP_CODE_VERIFICATION_SUCCEEDED"
                        }), o("PolarisRegistrationLogger").logRegistrationEvent({
                            contactpoint: c,
                            contactpoint_type: "phone",
                            event_name: "twofac_confirmation_code_success"
                        }), o("PolarisAuthLimitedRegistrationHelpers").shouldShowSouthKoreaTOS()) a({
                        type: "SIGNUP_ACCEPT_TERMS_REQUESTED"
                    });
                    else {
                        var i = l.signup.gdprRequired;
                        i && a(o("PolarisSignupActionSignup").signup(babelHelpers.extends({}, u, {
                            emailOrPhone: u.phoneNumber,
                            smsCode: e
                        }), t))
                    }
                else {
                    var r;
                    a({
                        message: n == null || (r = n.errors) == null || (r = r.nonce) == null ? void 0 : r[0],
                        type: "PHONE_SIGNUP_CODE_VERIFICATION_FAILED"
                    }), o("PolarisRegistrationLogger").logRegistrationEvent({
                        contactpoint: c,
                        contactpoint_type: "phone",
                        event_name: "form_input_error",
                        input_error_type: n.error_type
                    })
                }
            }, function(e) {
                a({
                    message: e.message,
                    type: "PHONE_SIGNUP_CODE_VERIFICATION_FAILED"
                }), o("PolarisRegistrationLogger").logRegistrationEvent({
                    contactpoint_type: "phone",
                    error_message: e.message,
                    event_name: "form_input_error",
                    input_error_type: "sms_verification_unknown_error"
                })
            })
        }
    }

    function $(e) {
        var t = o("PolarisMachineID").getMID() || "",
            n = {
                platform: o("polarisGetAppPlatform").getAppPlatform(),
                type: "phone"
            };
        return function(a, i) {
            var l = i();
            l.auth.signup || s(0, 756);
            var u = l.auth.signup.signupCredentials;
            u || s(0, 51696);
            var c = u.phoneNumber;
            c != null || s(0, 51699);
            var d = e != null ? e : c;
            return d !== c && (n.newNum = "1"), a({
                clientId: t,
                phoneNumber: d,
                type: "PHONE_SIGNUP_CODE_REREQUESTED"
            }), r("polarisLogAction")("signupSmsResendAttempt", n), o("PolarisRegistrationLogger").logRegistrationEvent({
                contactpoint: d,
                contactpoint_type: "phone",
                event_name: "request_new_code_click",
                full_name: u.fullName,
                username: u.username
            }), o("PolarisAPIRequestSignupSMSCode").requestSignupSMSCode(t, d).then(function(e) {
                if (e.require_captcha === !0) a({
                    emailOrPhone: d,
                    type: "REQUEST_CAPTCHA"
                }), o("PolarisRegistrationLogger").logRegistrationEvent({
                    contactpoint: d,
                    contactpoint_type: "phone",
                    event_name: "captcha_required",
                    full_name: u.fullName,
                    username: u.username
                });
                else if (e.sms_sent === !0) a({
                    clientId: t,
                    phoneNumber: d,
                    type: "PHONE_SIGNUP_CODE_RESENT"
                }), r("polarisLogAction")("signupSmsResendSuccess", n), o("PolarisRegistrationLogger").logRegistrationEvent({
                    contactpoint: d,
                    contactpoint_type: "phone",
                    event_name: "confirmation_code_sent",
                    full_name: u.fullName,
                    username: u.username
                });
                else {
                    var i = e.errors || {},
                        l = Object.keys(i).map(function(e) {
                            return i[e][0]
                        })[0] || o("PolarisAuthStrings").ERROR_SIGNUP_UNKNOWN;
                    a({
                        message: l,
                        type: "PHONE_SIGNUP_CODE_REREQUEST_FAILED"
                    }), r("polarisLogAction")("signupSmsResendFailure", n), o("PolarisRegistrationLogger").logRegistrationEvent({
                        confirmation_error_type: "conf_code_not_sent",
                        contactpoint: d,
                        contactpoint_type: "phone",
                        error_message: JSON.stringify(i),
                        event_name: "confirmation_error",
                        full_name: u.fullName,
                        username: u.username
                    })
                }
            }, function(e) {
                var t = e instanceof o("PolarisInstajax").AjaxError ? e.responseObject : null,
                    i = (t == null ? void 0 : t.message) != null ? t == null ? void 0 : t.message : o("PolarisAuthStrings").ERROR_SIGNUP_UNKNOWN;
                a({
                    message: i,
                    type: "PHONE_SIGNUP_CODE_REREQUEST_FAILED"
                }), r("polarisLogAction")("signupSmsResendFailure", n), o("PolarisRegistrationLogger").logRegistrationEvent({
                    confirmation_error_type: "conf_code_not_sent",
                    contactpoint: d,
                    contactpoint_type: "phone",
                    error_message: JSON.stringify(t),
                    event_name: "confirmation_error",
                    full_name: u.fullName,
                    username: u.username
                })
            })
        }
    }

    function P(t) {
        return function(r, a) {
            if (t === "changePhoneNumber") {
                var i = a();
                i.auth.signup || s(0, 756);
                var l = i.auth.signup.signupCredentials;
                l || s(0, 51696), o("PolarisRegistrationLogger").logRegistrationEvent({
                    contactpoint: l.phoneNumber,
                    contactpoint_type: "phone",
                    event_name: "change_phone_number_click",
                    full_name: l.fullName,
                    username: l.username
                })
            }
            return r({
                newStep: t,
                type: "PHONE_SIGNUP_STEP_SWITCHED"
            }), (e || (e = n("Promise"))).resolve()
        }
    }

    function N(e, t, n, r) {
        return n === void 0 && (n = null), r === void 0 && (r = !1),
            function(a) {
                return a({
                    type: "SIGNUP_CONFIRMATION_EMAIL_REQUESTED"
                }), o("PolarisSignupAPI").sendVerifyEmail({
                    captcha_token: n,
                    device_id: e,
                    email: t
                }).then(function(e) {
                    if (e.require_captcha === !0) {
                        o("PolarisRegistrationLogger").logRegistrationEvent({
                            contactpoint_type: "email",
                            event_name: "captcha_required"
                        }), a({
                            emailOrPhone: t,
                            type: "REQUEST_CAPTCHA"
                        }), a({
                            type: "SIGNUP_CONFIRMATION_EMAIL_RECAPTCHA"
                        });
                        return
                    }
                    return a({
                        type: "SIGNUP_CONFIRMATION_EMAIL_SUCCEEDED"
                    }), o("PolarisAuthStrings").emailConfirmationCodeSentToast(t)
                }, function(e) {
                    var t, n = (t = e.responseObject) != null ? t : {},
                        r = n.error_type,
                        i = n.message;
                    return a({
                        error: {
                            message: i,
                            type: r
                        },
                        type: "SIGNUP_CONFIRMATION_EMAIL_FAILED"
                    }), o("PolarisAuthStrings").ERROR_SENDING_EMAIL_CONFIRMATION_CODE_UNKNOWN
                }).then(function(e) {
                    r && a(o("PolarisToastActions").showToast({
                        text: e
                    }))
                })
            }
    }

    function M(e, t, r, a) {
        return t === void 0 && (t = null), r === void 0 && (r = !1), a === void 0 && (a = o("PolarisRegistrationLogger").logRegistrationEvent), (function() {
            var i = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n, i) {
                var l, s = (l = i().auth.multiSignup) == null ? void 0 : l.referralSource;
                a({
                    contactpoint: e,
                    contactpoint_type: "email",
                    event_name: "email_confirmation_send_attempt",
                    referral_source: s
                }), yield n(N(o("PolarisMachineID").getMID(), e, t, r));
                var u = i().signup.emailConfirmationCodeRequest;
                if ((u == null ? void 0 : u.require_captcha) !== !0) {
                    var c = u == null ? void 0 : u.error;
                    if (c == null) a({
                        contactpoint: e,
                        contactpoint_type: "email",
                        event_name: "email_confirmation_send_success",
                        referral_source: s
                    });
                    else {
                        var d;
                        a({
                            contactpoint: e,
                            contactpoint_type: "email",
                            error_message: (d = c.type) != null ? d : "",
                            event_name: "email_confirmation_send_error",
                            referral_source: s
                        })
                    }
                }
            });
            return function(e, t) {
                return i.apply(this, arguments)
            }
        })()
    }

    function w(e, t, r) {
        return (function() {
            var a = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n, a) {
                var i = a(),
                    l = i.signup.emailSignupCode;
                if (!((l == null ? void 0 : l.confirmationCode) === e && (l == null ? void 0 : l.email) === r && (l == null ? void 0 : l.signupCode) != null)) try {
                    var s = yield o("PolarisSignupAPI").checkEmailConfirmationCode({
                        code: e,
                        device_id: t,
                        email: r
                    });
                    n(F({
                        confirmationCode: e,
                        email: r,
                        error: null,
                        signupCode: s.signup_code
                    }))
                } catch (t) {
                    var u = t instanceof o("PolarisInstajax").AjaxError ? t.responseObject : null,
                        c = u == null ? void 0 : u.error_type,
                        d = u == null ? void 0 : u.message;
                    n(F({
                        confirmationCode: e,
                        email: r,
                        error: {
                            message: d != null ? d : "",
                            type: c != null ? c : ""
                        },
                        signupCode: null
                    }))
                }
            });
            return function(e, t) {
                return a.apply(this, arguments)
            }
        })()
    }

    function A(e, t, r) {
        return (function() {
            var a = n("asyncToGeneratorRuntime").asyncToGenerator(function*(n, a) {
                var i, l;
                e.emailOrPhone != null || s(0, 51680), e.emailConfirmationCode != null || s(0, 51682);
                var u = e.birthday;
                u != null || s(0, 56388);
                var c = e.emailOrPhone,
                    d = e.emailConfirmationCode,
                    m = o("PolarisMachineID").getMID(),
                    p = (i = a().auth.multiSignup) == null ? void 0 : i.referralSource;
                n({
                    type: "EMAIL_SIGNUP_CODE_REQUESTED"
                }), o("PolarisRegistrationLogger").logRegistrationEvent({
                    contactpoint: c,
                    event_name: "email_confirmation_code_attempt",
                    referral_source: p
                }), yield n(w(d, m, c));
                var _ = (l = a().signup) == null ? void 0 : l.emailSignupCode;
                if ((_ == null ? void 0 : _.signupCode) != null) {
                    var f = _.signupCode;
                    o("PolarisRegistrationLogger").logRegistrationEvent({
                        contactpoint: c,
                        event_name: "email_confirmation_code_success",
                        referral_source: p
                    }), o("PolarisAuthLimitedRegistrationHelpers").shouldShowSouthKoreaTOS() ? n({
                        type: "SIGNUP_ACCEPT_TERMS_REQUESTED"
                    }) : yield n(o("PolarisSignupActionSignup").signup(babelHelpers.extends({}, e, {
                        clientId: m,
                        emailSignupCode: f
                    }), t, r))
                } else if ((_ == null ? void 0 : _.error) != null) {
                    var g = _.error,
                        h = g.message,
                        y = g.type;
                    o("PolarisRegistrationLogger").logRegistrationEvent({
                        contactpoint: c,
                        contactpoint_type: "email",
                        error_message: h,
                        event_name: "form_input_error",
                        input_error_type: y,
                        referral_source: p
                    });
                    var C = y === "invalid_nonce" ? h : o("PolarisAuthStrings").ERROR_CONFIRMING_EMAIL_CONFIRMATION_CODE_UNKNOWN;
                    n({
                        errorMessage: C,
                        type: "EMAIL_SIGNUP_CODE_FAILED"
                    })
                }
            });
            return function(e, t) {
                return a.apply(this, arguments)
            }
        })()
    }

    function F(e) {
        return {
            signupCode: e,
            type: "SIGNUP_SET_EMAIL_SIGNUP_CODE"
        }
    }

    function O() {
        return {
            type: "SHOW_REGULATORY_CONSENT_MODAL"
        }
    }

    function B() {
        return {
            type: "REGULATORY_CONSENT_MODAL_DISMISSED"
        }
    }

    function W() {
        return {
            type: "SIGNUP_ADS_FREE_SUBSCRIPTION_EXISTS"
        }
    }
    l.signupWithPhoneCode = c, l.fetchUsernameSuggestions = d, l.changeSignupFormFocus = m, l.performDryRun = f, l.validateSignupAgeAndContinue = h, l.validateBaseSignupFormAndMaybeLogin = C, l.validateFormAndRequestSMSCode = v, l.requestContactpointConfirmationCode = S, l.returnToBaseSignupForm = R, l.processBirthday = L, l.failBirthday = E, l.validateFormAndContinue = I, l.verifySMSCode = x, l.rerequestSMSCode = $, l.switchPhoneSignupStep = P, l.requestConfirmationEmail = N, l.requestConfirmationEmailWithLogging = M, l.verifyEmailConfirmationCode = w, l.submitEmailConfirmationForm = A, l.setEmailSignupCode = F, l.setShowRegulatoryConsentModal = O, l.setDismissRegulatoryConsentModal = B, l.setSignupAdsFreeSubscriptionExists = W
}), 98)