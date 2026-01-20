__d("PolarisSignupActionSignup", ["invariant", "PolarisAPILogin", "PolarisAPISignup", "PolarisAuthStrings", "PolarisConsentTypes", "PolarisInstajax", "PolarisOneTapLogin", "PolarisQueryParams", "PolarisRedirectHelper", "PolarisRegistrationLogger", "PolarisSignupActionConstants", "PolarisSignupActions", "PolarisSignupGetAPISignupFields", "PolarisSignupQPL", "PolarisSignupSeamlessLogin", "PolarisUA", "Promise", "asyncToGeneratorRuntime", "gkx", "mapObject", "nullthrows", "performance", "polarisGetAppPlatform", "polarisIsPhoneNumber", "polarisLogAction", "polarisNormalizeSignupResponse", "polarisSignupSelectors", "qex", "trackFBRegistrationConversion"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d = 6e4,
        m = function(t) {
            return new(c || (c = n("Promise")))(function(e) {
                return window.setTimeout(e, t)
            })
        };

    function p(t, a, i) {
        i === void 0 && (i = {});
        var l = {
            platform: o("polarisGetAppPlatform").getAppPlatform(),
            source: a
        };
        t.emailOrPhone != null || s(0, 51697);
        var c = r("polarisIsPhoneNumber")(t.emailOrPhone);
        l.type = c ? "phone" : "email", "captcha" in t && (l.captcha = "yes");
        var p = t.emailOrPhone != null ? c ? "phone" : "email" : null,
            _ = o("PolarisSignupGetAPISignupFields").getAPISignupFields(t, {
                captcha: t.captcha,
                email: c ? void 0 : t.emailOrPhone,
                phoneNumber: c ? t.emailOrPhone : void 0,
                seamlessLoginEnabled: "1"
            });
        return t.smsCode && (_.smsCode = t.smsCode), t.clientId && (_.clientId = t.clientId), t.gdpr_s && (_.gdpr_s = t.gdpr_s), t.phoneId != null && (_.phoneId = t.phoneId), t.fbToken != null && (_.fbToken = t.fbToken),
            function(s, f) {
                var g, h, y = (e || (e = r("performance"))).now(),
                    C = f(),
                    b = C.auth,
                    v = C.signup;
                r("PolarisSignupQPL").isActive() || r("PolarisSignupQPL").start(), r("PolarisSignupQPL").addPointSignupAttempt(), _.tosVersion = v.tosVersion || o("PolarisConsentTypes").TosVersion.DEFAULT, ((g = v.emailSignupCode) == null ? void 0 : g.signupCode) != null && (_.emailSignupCode = v.emailSignupCode.signupCode);
                var S = (h = f().auth.multiSignup) == null ? void 0 : h.referralSource,
                    R = b.multiSignup ? o("PolarisRegistrationLogger").logMultiStepRegistrationEvent : o("PolarisRegistrationLogger").logRegistrationEvent;
                r("polarisLogAction")("signupAttempt", l), c || o("PolarisRegistrationLogger").logRegistrationEvent({
                    contactpoint: t.emailOrPhone,
                    contactpoint_type: p,
                    containermodule: a,
                    event_name: "form_submit",
                    full_name: t.fullName,
                    referral_source: S,
                    username: t.username
                }), s({
                    type: "SIGNUP_ATTEMPTED"
                }), R({
                    contactpoint: t.emailOrPhone,
                    contactpoint_type: p,
                    containermodule: a,
                    event_name: "signup_attempted",
                    full_name: t.fullName,
                    referral_source: S,
                    username: t.username
                });
                var L = f().auth.next,
                    E = function(n) {
                        if (n.account_created === !0) {
                            if (r("PolarisSignupQPL").endSuccess(), s({
                                    type: "SIGNUP_SUCCEEDED"
                                }), n.user_id != null && (l.ig_userid = n.user_id), r("polarisLogAction")("signupSuccess", l), R({
                                    contactpoint: t.emailOrPhone,
                                    contactpoint_type: p,
                                    containermodule: a,
                                    event_name: "account_creation_success",
                                    full_name: t.fullName,
                                    ig_userid: n.user_id,
                                    referral_source: S,
                                    username: t.username
                                }), n.login_nonce != null) {
                                var e;
                                o("PolarisOneTapLogin").addLoginNonce((e = r("nullthrows"))(n.user_id), String(e(n.login_nonce)), e(n.username), e(n.profile_picture_url))
                            }
                            var u = n.show_privacy_page;
                            i.forceRedirectUrl != null ? o("PolarisRedirectHelper").redirectAfterSignup(i.forceRedirectUrl, !1, u) : L ? o("PolarisRedirectHelper").redirectAfterSignup(L, !1, u) : o("PolarisRedirectHelper").redirectAfterSignup("/", !1, u), r("trackFBRegistrationConversion")();
                            return
                        }
                        if (R({
                                contactpoint: t.emailOrPhone,
                                contactpoint_type: p,
                                containermodule: a,
                                error_message: JSON.stringify(n.errors),
                                event_name: "account_creation_rejection",
                                full_name: t.fullName,
                                ig_userid: n.user_id,
                                referral_source: S,
                                username: t.username
                            }), n.code === o("PolarisSignupActionConstants").VALID_CREDENTIALS_RESPONSE_CODE) {
                            r("PolarisSignupQPL").endCancelSeamlessLogin(), o("PolarisSignupSeamlessLogin").seamlessLogin(n, t, l, p, a, s);
                            return
                        }
                        var d = o("polarisNormalizeSignupResponse").normalizeSignupResponse(n, t);
                        if (n.errors && "phone_autoconfirm" in n.errors) {
                            o("PolarisRegistrationLogger").logRegistrationEvent({
                                contactpoint: t.emailOrPhone,
                                contactpoint_type: p,
                                containermodule: a,
                                event_name: "account_creation_sms_fallback",
                                full_name: t.fullName,
                                referral_source: S,
                                username: t.username
                            }), s(o("PolarisSignupActions").validateFormAndRequestSMSCode(t, a)), r("PolarisSignupQPL").endCancelSmsFallback();
                            return
                        }
                        var m = o("polarisSignupSelectors").getAllErrorsFromSignupResponse(n.errors);
                        r("polarisLogAction")("signupFailure", babelHelpers.extends({
                            fields: m
                        }, l)), r("PolarisSignupQPL").endFailureFormValidationError();
                        for (var _ in d.fields)
                            if (Object.prototype.hasOwnProperty.call(d.fields, _)) {
                                var f = d.fields[_];
                                f.error && R({
                                    contactpoint: t.emailOrPhone,
                                    contactpoint_type: p,
                                    containermodule: a,
                                    event_name: "form_input_error",
                                    full_name: t.fullName,
                                    input_error_type: f.errorCode,
                                    referral_source: S,
                                    username: t.username
                                })
                            } var g = "form_validation_error";
                        d.otherError != null && c && (R({
                            confirmation_error_type: d.otherErrorCode,
                            contactpoint: t.emailOrPhone,
                            contactpoint_type: p,
                            containermodule: a,
                            event_name: "confirmation_error",
                            full_name: t.fullName,
                            referral_source: S,
                            username: t.username
                        }), g = "confirmation_error" + (d.otherErrorCode != null ? "_" + d.otherErrorCode : "")), R({
                            account_creation_error_type: g,
                            contactpoint: t.emailOrPhone,
                            contactpoint_type: p,
                            containermodule: a,
                            event_name: "account_creation_error",
                            full_name: t.fullName,
                            referral_source: S,
                            username: t.username
                        }), b.multiSignup ? s({
                            result: d,
                            type: "MULTI_SIGNUP_FAILED"
                        }) : s({
                            result: d,
                            type: "SIGNUP_FAILED",
                            usernameSuggestions: n.username_suggestions
                        })
                    },
                    k = (function() {
                        var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n) {
                            for (var a = (e || (e = r("performance"))).now(); a - y < d;) {
                                try {
                                    var i = yield o("PolarisAPILogin").login(t, n, o("PolarisOneTapLogin").queryParamStringWithOneTapInfo(o("PolarisQueryParams").parseQueryParams()));
                                    if (i.authenticated) return r("PolarisSignupQPL").endSuccess(), s({
                                        type: "SIGNUP_SUCCEEDED"
                                    }), (i == null ? void 0 : i.userId) != null && (l.ig_userid = i.userId), r("polarisLogAction")("signupSuccess", l), o("PolarisRedirectHelper").redirectAfterSignup("/", !1, !1), !0;
                                    yield m(5e3)
                                } catch (e) {
                                    yield m(5e3)
                                }
                                a = (e || (e = r("performance"))).now()
                            }
                            return !1
                        });
                        return function(n, r) {
                            return t.apply(this, arguments)
                        }
                    })(),
                    I = (function() {
                        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                            r("polarisLogAction")("signupFailure", l);
                            var n, i = "error_unknown";
                            if (e instanceof o("PolarisInstajax").AjaxError) {
                                var c, d;
                                if (n = (c = e.responseText) != null ? c : void 0, ((d = e.responseObject) == null ? void 0 : d.error_type) != null) {
                                    var m;
                                    i = (m = e.responseObject) == null ? void 0 : m.error_type
                                } else e.statusCode === 429 && (i = "rate_limit_error");
                                (e.statusCode === 572 || e.statusCode === 0) && (i = "signup_killed_timeout")
                            }
                            var _ = t.password,
                                f = t.username;
                            if (f != null && _ != null && i === "signup_killed_timeout") {
                                var g = r("qex")._("957") === !0,
                                    h = o("PolarisUA").isMobile() && !g;
                                if (!h) {
                                    var y = yield k(f, _);
                                    if (y) return
                                }
                            }
                            r("PolarisSignupQPL").endFailure(n != null ? n : "account_creation_error"), R({
                                account_creation_error_type: i,
                                contactpoint: t.emailOrPhone,
                                contactpoint_type: p,
                                containermodule: a,
                                error_message: n != null ? n : void 0,
                                event_name: "account_creation_error",
                                full_name: t.fullName,
                                referral_source: S,
                                username: t.username
                            });
                            var C = {
                                fields: (u || (u = r("mapObject")))(t, function(e, t) {
                                    return {
                                        value: e
                                    }
                                }),
                                otherError: o("PolarisAuthStrings").ERROR_SIGNUP_UNKNOWN,
                                wasDryRun: !1
                            };
                            b.multiSignup ? s({
                                result: C,
                                type: "MULTI_SIGNUP_FAILED"
                            }) : s({
                                formContents: t,
                                result: C,
                                type: "SIGNUP_FAILED",
                                usernameSuggestions: null
                            })
                        });
                        return function(n) {
                            return e.apply(this, arguments)
                        }
                    })();
                return o("PolarisAPISignup").signup(_).then(E, I)
            }
    }

    function _(e, t, n) {
        if (!r("gkx")("2717")) return function() {
            n()
        };
        e.emailOrPhone != null || s(0, 51697);
        var a = r("polarisIsPhoneNumber")(e.emailOrPhone),
            i = o("PolarisSignupGetAPISignupFields").getAPISignupFields(e, {
                captcha: e.captcha,
                email: a ? void 0 : e.emailOrPhone,
                phoneNumber: a ? e.emailOrPhone : void 0,
                seamlessLoginEnabled: "1"
            });
        return function(r, l) {
            return o("PolarisAPISignup").signupDryRun(i).then(function(i) {
                var s, u = o("polarisNormalizeSignupResponse").normalizeSignupResponse(i, e, !0),
                    c = l(),
                    d = c.auth,
                    m = d.multiSignup ? o("PolarisRegistrationLogger").logMultiStepRegistrationEvent : o("PolarisRegistrationLogger").logRegistrationEvent,
                    p = e.emailOrPhone != null ? a ? "phone" : "email" : null;
                if (u.fields.fullName.error != null || ((s = u.fields.password) == null ? void 0 : s.error) != null) {
                    var _, f, g = (_ = l().auth.multiSignup) == null ? void 0 : _.referralSource;
                    if (u.fields.fullName.errorCode != null && m({
                            contactpoint: e.emailOrPhone,
                            contactpoint_type: p,
                            containermodule: t,
                            event_name: "form_input_error",
                            full_name: u.fields.fullName.value || "",
                            input_error_type: u.fields.fullName.errorCode,
                            referral_source: g,
                            username: e.username
                        }), ((f = u.fields.password) == null ? void 0 : f.errorCode) != null) {
                        var h;
                        m({
                            contactpoint: e.emailOrPhone,
                            contactpoint_type: p,
                            containermodule: t,
                            event_name: "form_input_error",
                            full_name: u.fields.fullName.value || "",
                            input_error_type: (h = u.fields.password) == null ? void 0 : h.errorCode,
                            referral_source: g,
                            username: e.username
                        })
                    }
                    r({
                        result: u,
                        type: "MULTI_SIGNUP_NAME_PASSWORD_VERIFICATION_FAILED"
                    })
                } else n()
            }).catch(function() {
                n()
            })
        }
    }
    l.signup = p, l.signupDryRunNamePassword = _
}), 98)