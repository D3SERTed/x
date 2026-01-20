__d("PolarisConsentActions", ["invariant", "FBLogger", "PolarisAPIFetchParentalConsent", "PolarisAPIFetchUnconsentedConsents", "PolarisAPISendParentalConsentEmail", "PolarisAPISkipParentalConsent", "PolarisAPIUpdateConsentDob", "PolarisAPIUpdateConsentState", "PolarisAPIUpdateNewUserConsent", "PolarisAgeCollectionHelpers", "PolarisConsentLogger", "PolarisConsentStrings.react", "PolarisConsentTypes", "PolarisEmailValidator", "PolarisGenericStrings", "PolarisIsLoggedIn", "PolarisNavigationUtils", "PolarisRoutes", "PolarisSignupActionSignup", "Promise", "browserHistory_DO_NOT_USE", "nullthrows"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e;

    function u(e, t, n) {
        if (n === void 0 && (n = o("PolarisConsentStrings.react").CONSENTS_FINISHED_TEXT), e.screen_key && e.screen_key === o("PolarisConsentTypes").ConsentScreenKeys.FINISHED) {
            if (o("PolarisConsentLogger").logConsentFlowFinished(v(babelHelpers.extends({}, t, {
                    isNewUserFlow: !1
                }))), t.entrypointType === o("PolarisConsentTypes").ConsentEntrypoints.BLOCK) {
                var r = o("browserHistory_DO_NOT_USE").getQuery(o("browserHistory_DO_NOT_USE").browserHistory);
                r.next ? r.next.startsWith("instagram://") ? o("browserHistory_DO_NOT_USE").redirect(r.next) : o("PolarisNavigationUtils").redirectToNextParam() : o("browserHistory_DO_NOT_USE").browserHistory.push("/")
            }
            return {
                toast: {
                    text: n
                }
            }
        }
        return {}
    }

    function c() {
        return function(e, t) {
            e({
                type: "LOAD_TERMS_UNBLOCK_PAGE"
            }), o("PolarisConsentLogger").logConsentView(babelHelpers.extends({}, v(babelHelpers.extends({}, t().consent, {
                isNewUserFlow: !1
            })), {
                stage: "gdpr_block_screen"
            }))
        }
    }

    function d(e) {
        return function(t, n) {
            e === o("PolarisConsentTypes").ConsentEntrypoints.BLOCK && o("PolarisConsentLogger").logConsentAction(babelHelpers.extends({}, v(babelHelpers.extends({}, n().consent, {
                isNewUserFlow: !1
            })), {
                action: "next",
                stage: "gdpr_block_screen"
            })), t({
                entrypointType: e,
                type: "FETCH_CONSENTS_REQUESTED"
            }), o("PolarisConsentLogger").logConsentFlowEntry(v(babelHelpers.extends({}, n().consent, {
                isNewUserFlow: !1
            })));
            var a = e === o("PolarisConsentTypes").ConsentEntrypoints.REG ? o("PolarisAPIFetchParentalConsent").fetchParentalConsent : o("PolarisAPIFetchUnconsentedConsents").fetchUnconsentedConsents;
            return a().then(function(e) {
                t({
                    consents: e.contents,
                    primaryButtonText: e.primary_button_text,
                    screenKey: e.screen_key,
                    tosVersion: e.tos_version,
                    type: "FETCH_CONSENTS_SUCCESS"
                })
            }).catch(function(o) {
                r("FBLogger")("ig_web", "consent_fetch_failed").catching(o).warn("failed to fetch consents %s for entrypoint %s", JSON.stringify(n().consent), e), t({
                    type: "FETCH_CONSENTS_FAILED"
                })
            })
        }
    }

    function m(t) {
        return function(r, a) {
            if (t.screen_key === o("PolarisConsentTypes").ConsentScreenKeys.FINISHED || t.screen_key === o("PolarisConsentTypes").ConsentScreenKeys.PARENTAL_CONSENT) {
                var i = a().signup.signupCredentials;
                i || s(0, 50425), o("PolarisConsentLogger").logConsentFlowFinished(v(babelHelpers.extends({}, a().consent, {
                    isNewUserFlow: !0
                }))), r(y());
                var l = {};
                return t.screen_key === o("PolarisConsentTypes").ConsentScreenKeys.PARENTAL_CONSENT && (l.forceRedirectUrl = "" + o("PolarisRoutes").TERMS_START_PATH + o("PolarisConsentTypes").ConsentEntrypoints.REG), r(o("PolarisSignupActionSignup").signup(babelHelpers.extends({}, i, {
                    emailOrPhone: i.emailOrPhone != null && i.emailOrPhone !== "" ? i.emailOrPhone : i.phoneNumber != null && i.phoneNumber !== "" ? i.phoneNumber : i.email,
                    gdpr_s: t.gdpr_s
                }), "gdpr", l))
            } else t.screen_key === o("PolarisConsentTypes").ConsentScreenKeys.UNDER_13 && o("PolarisAgeCollectionHelpers").incrementNumInvalidAgeAttempts();
            return (e || (e = n("Promise"))).resolve()
        }
    }

    function p() {
        return function(e) {
            e({
                entrypointType: o("PolarisConsentTypes").ConsentEntrypoints.REG,
                type: "FETCH_CONSENTS_REQUESTED"
            }), e({
                consents: {},
                primaryButtonText: o("PolarisGenericStrings").OK_TEXT,
                screenKey: o("PolarisConsentTypes").ConsentScreenKeys.UNDER_13,
                type: "FETCH_CONSENTS_SUCCESS"
            })
        }
    }

    function _(e) {
        return function(t, n) {
            var r = !o("PolarisIsLoggedIn").isLoggedIn(),
                a = n().consent,
                i = a.gdpr_s,
                l = a.screenKey;
            return l || s(0, 50424), t({
                type: "UPDATE_CONSENT_REQUESTED"
            }), r ? o("PolarisAPIUpdateNewUserConsent").updateNewUserConsent({
                gdpr_s: i,
                updates: e
            }, l).then(function(e) {
                t(m(e)), t({
                    consents: e.contents,
                    gdpr_s: e.gdpr_s,
                    primaryButtonText: e.primary_button_text,
                    screenKey: e.screen_key,
                    tosVersion: e.tos_version,
                    type: "UPDATE_CONSENT_SUCCESS"
                })
            }).catch(function() {
                t({
                    type: "UPDATE_CONSENT_FAILED"
                })
            }) : o("PolarisAPIUpdateConsentState").updateConsentState(e, l).then(function(e) {
                t(babelHelpers.extends({
                    consents: e.contents,
                    primaryButtonText: e.primary_button_text,
                    screenKey: e.screen_key,
                    tosVersion: e.tos_version,
                    type: "UPDATE_CONSENT_SUCCESS"
                }, u(e, n().consent)))
            }).catch(function() {
                t({
                    type: "UPDATE_CONSENT_FAILED"
                })
            })
        }
    }

    function f(e) {
        return function(t, n) {
            var r = !o("PolarisIsLoggedIn").isLoggedIn(),
                a = n().consent,
                i = a.gdpr_s,
                l = a.screenKey;
            return l || s(0, 50424), t({
                type: "UPDATE_CONSENT_DOB_REQUESTED"
            }), r ? o("PolarisAPIUpdateNewUserConsent").updateNewUserConsent({
                dob: e,
                gdpr_s: i
            }, l).then(function(e) {
                t(m(e)), t({
                    consents: e.contents,
                    gdpr_s: e.gdpr_s,
                    primaryButtonText: e.primary_button_text,
                    screenKey: e.screen_key,
                    tosVersion: e.tos_version,
                    type: "UPDATE_CONSENT_DOB_SUCCESS"
                })
            }).catch(function(e) {
                t({
                    errorMessage: e.message,
                    type: "UPDATE_CONSENT_DOB_FAILED"
                })
            }) : o("PolarisAPIUpdateConsentDob").updateConsentDob(e, l).then(function(e) {
                t(babelHelpers.extends({
                    consents: e.contents,
                    primaryButtonText: e.primary_button_text,
                    screenKey: e.screen_key,
                    tosVersion: e.tos_version,
                    type: "UPDATE_CONSENT_DOB_SUCCESS"
                }, u(e, n().consent)))
            }).catch(function(e) {
                t({
                    errorMessage: e.message,
                    type: "UPDATE_CONSENT_DOB_FAILED"
                })
            })
        }
    }

    function g(t) {
        return function(a, i) {
            var l = i().consent,
                c = l.screenKey,
                d = l.sessionId;
            return c || s(0, 50424), a({
                type: "SEND_PARENTAL_CONSENT_EMAIL_REQUESTED"
            }), r("PolarisEmailValidator")(t) ? o("PolarisAPISendParentalConsentEmail").sendParentalConsentEmail(t, c).then(function(e) {
                o("PolarisConsentLogger").logConsentEmailSuccess({
                    module: "instagram_terms_flow",
                    session_id: d
                }), a(babelHelpers.extends({
                    consents: e.contents,
                    primaryButtonText: e.primary_button_text,
                    screenKey: e.screen_key,
                    tosVersion: e.tos_version,
                    type: "SEND_PARENTAL_CONSENT_EMAIL_SUCCESS"
                }, u(e, i().consent, o("PolarisConsentStrings.react").EMAIL_SENT_CONSENTS_FINISHED_TEXT)))
            }).catch(function(e) {
                a({
                    errorMessage: e.message,
                    type: "SEND_PARENTAL_CONSENT_EMAIL_FAILED"
                }), o("PolarisConsentLogger").logConsentEmailFailure({
                    module: "instagram_terms_flow",
                    reason: e.message,
                    session_id: d
                })
            }) : (o("PolarisConsentLogger").logConsentEmailFailure({
                module: "instagram_terms_flow",
                reason: o("PolarisConsentStrings.react").INVALID_EMAIL_TEXT,
                session_id: d
            }), a({
                errorMessage: o("PolarisConsentStrings.react").INVALID_EMAIL_TEXT,
                type: "SEND_PARENTAL_CONSENT_EMAIL_FAILED"
            }), (e || (e = n("Promise"))).resolve())
        }
    }

    function h() {
        return function(e, t) {
            var n = t().consent.screenKey;
            return n || s(0, 50424), e({
                type: "SKIP_PARENTAL_CONSENT_REQUESTED"
            }), o("PolarisAPISkipParentalConsent").skipParentalConsent(n).then(function(n) {
                e(babelHelpers.extends({
                    consents: n.contents,
                    primaryButtonText: n.primary_button_text,
                    screenKey: n.screen_key,
                    tosVersion: n.tos_version,
                    type: "SKIP_PARENTAL_CONSENT_SUCCESS"
                }, u(n, t().consent)))
            }).catch(function(t) {
                e({
                    errorMessage: t.message,
                    type: "SKIP_PARENTAL_CONSENT_FAILED"
                })
            })
        }
    }

    function y() {
        return {
            type: "CLOSE_CONSENT_MODAL"
        }
    }

    function C(e) {
        return {
            email: e,
            type: "PARENTAL_EMAIL_FIELD_CHANGE"
        }
    }

    function b(e) {
        return {
            dob: e,
            type: "DOB_FIELD_CHANGE"
        }
    }

    function v(e) {
        return {
            entry_point: r("nullthrows")(e.entrypointType),
            module: "instagram_terms_flow",
            session_id: r("nullthrows")(e.sessionId),
            user_state: e.isNewUserFlow ? "new" : "existing"
        }
    }
    l.loadTermsUnblockPage = c, l.loadConsents = d, l.checkNewUserStatus = m, l.handleAgeSignupBlocked = p, l.updateConsent = _, l.updateConsentDob = f, l.sendParentalConsentEmail = g, l.skipParentalConsent = h, l.closeConsentModal = y, l.parentEmailFieldChange = C, l.dobFieldChange = b, l.getDataForLogger = v
}), 98)