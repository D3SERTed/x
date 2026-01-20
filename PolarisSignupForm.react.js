__d("PolarisSignupForm.react", ["invariant", "CometRouteURL", "IGCoreDialog.react", "PolarisAcceptTermsOfUseForm.react", "PolarisAccountPrivacyForm.react", "PolarisAgeCollectionHelpers", "PolarisAuthStrings", "PolarisBirthdaySignupForm.react", "PolarisCaptchaSignupForm.react", "PolarisEmailConfirmationForm.react", "PolarisFBConnectHelpers", "PolarisFBConnectStatus", "PolarisGenericStrings", "PolarisLoggedOutCtaClickLogger", "PolarisPhoneSignupForm.react", "PolarisReactRedux.react", "PolarisRegistrationLogger", "PolarisRoutes", "PolarisSignupActions", "PolarisSignupTypes", "PolarisSlimSignupForm.react", "PolarisUA", "polarisIsEligibleForFacebookLogin", "react", "vulture"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = (function(e) {
            function t(t) {
                var n;
                return n = e.call(this, t) || this, n.$1 = function() {
                    o("PolarisRegistrationLogger").logRegistrationEvent({
                        containermodule: n.props.pageIdentifier,
                        event_name: "fbconnect_click",
                        fb_userid: n.props.fbUserID,
                        fbconnect_status: n.props.fbConnectedStatus
                    });
                    var e = o("PolarisRoutes").FXCAL_DISCLOSURE_PATH;
                    o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("fb_connect", "auth_form", n.props.pageIdentifier), o("PolarisFBConnectHelpers").redirectToFBOAuth(e, "signupPage")
                }, n.state = {
                    showFacebookLogin: r("polarisIsEligibleForFacebookLogin")()
                }, n
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.componentDidMount = function() {
                var e = o("CometRouteURL").getWindowURLParams() || {},
                    t = e.hide_fb_signup;
                t && this.setState({
                    showFacebookLogin: !1
                })
            }, n.$2 = function() {
                return o("PolarisUA").isDesktop() && !1
            }, n.render = function() {
                switch (this.props.step) {
                    case o("PolarisSignupTypes").STEP.emailConfirmation:
                        return u.jsx(r("PolarisEmailConfirmationForm.react"), {
                            onSubmit: this.props.onSignup,
                            pageIdentifier: this.props.pageIdentifier,
                            requestInFlight: this.props.requestInFlight,
                            shouldShowRedesignedSignup: this.props.shouldShowRedesignedSignup,
                            signupNonSpecificError: this.props.signupNonSpecificError,
                            style: this.props.style
                        });
                    case o("PolarisSignupTypes").STEP.phoneConfirmation:
                        return u.jsx(r("PolarisPhoneSignupForm.react"), {
                            onSubmit: this.props.onSignup,
                            pageIdentifier: this.props.pageIdentifier,
                            requestInFlight: this.props.requestInFlight,
                            shouldShowRedesignedSignup: this.props.shouldShowRedesignedSignup,
                            signupResult: this.props.signupResult,
                            usernameSuggestions: this.props.usernameSuggestions
                        });
                    case o("PolarisSignupTypes").STEP.birthday:
                        return u.jsxs(u.Fragment, {
                            children: [u.jsx(r("PolarisBirthdaySignupForm.react"), {
                                onBirthdayEntered: this.props.onBirthdayEntered,
                                onSignup: this.props.onSignup,
                                pageIdentifier: this.props.pageIdentifier,
                                requestInFlight: this.props.requestInFlight,
                                shouldShowBirthdayTransparency: this.props.shouldShowBirthdayTransparency,
                                shouldShowRedesignedSignup: this.props.shouldShowRedesignedSignup,
                                signupNonSpecificError: this.props.signupNonSpecificError,
                                style: this.props.style
                            }), this.props.signupAgeSpecificError != null && u.jsx(o("IGCoreDialog.react").IGCoreDialog, {
                                onModalClose: this.props.onClearAgeError,
                                title: o("PolarisAgeCollectionHelpers").WE_COULDNT_CREATE_AN_ACC,
                                children: u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                                    onClick: this.props.onClearAgeError,
                                    children: o("PolarisGenericStrings").OK_TEXT
                                })
                            })]
                        });
                    case o("PolarisSignupTypes").STEP.accountPrivacy:
                        return r("vulture")("CSF1e4Q94Qx1U5d393aPFU3T8yY="), u.jsx(r("PolarisAccountPrivacyForm.react"), {
                            buttonLabel: o("PolarisGenericStrings").NEXT,
                            defaultedToPrivate: !1,
                            handleNext: function() {},
                            subtitle: o("PolarisAuthStrings").ACCOUNT_PRIVACY_SUBHEADER_TEXT
                        });
                    case o("PolarisSignupTypes").STEP.acceptTerms:
                        return u.jsx(r("PolarisAcceptTermsOfUseForm.react"), {
                            onSignup: this.props.onSignup,
                            requestInFlight: this.props.requestInFlight,
                            signupNonSpecificError: this.props.signupNonSpecificError,
                            style: this.props.style
                        });
                    case o("PolarisSignupTypes").STEP.captcha:
                        return u.jsx(r("PolarisCaptchaSignupForm.react"), {
                            onSignup: this.props.onSignup,
                            requestInFlight: this.props.requestInFlight,
                            signupNonSpecificError: this.props.signupNonSpecificError,
                            style: this.props.style
                        });
                    case o("PolarisSignupTypes").STEP.base:
                    default: {
                        var e = this.$2() || !this.state.showFacebookLogin;
                        return u.jsxs(u.Fragment, {
                            children: [u.jsx(r("PolarisSlimSignupForm.react"), {
                                canUsePhone: !0,
                                errorNonce: this.props.errorNonce,
                                fbConnectedStatus: this.props.fbConnectedStatus,
                                fbUserID: this.props.fbUserID,
                                focusedFields: this.props.focusedFields,
                                gdprRequired: this.props.gdprRequired,
                                hideFBOption: e,
                                hideHeader: this.props.hideHeader,
                                needEmailOrPhone: !0,
                                onBirthdayEntered: this.props.onBirthdayEntered,
                                onSignupFocusChange: this.props.onSignupFocusChange,
                                onSignupWithFBClick: this.$1,
                                onSubmit: this.props.onSignup,
                                pageIdentifier: this.props.pageIdentifier,
                                requestInFlight: this.props.requestInFlight,
                                shouldAutoPickUsername: this.props.shouldAutoPickUsername,
                                shouldEnableShortFirstStep: this.props.shouldEnableShortFirstStep,
                                shouldShowBirthdayStepInBaseForm: this.props.shouldShowBirthdayStepInBaseForm,
                                shouldShowRedesignedSignup: this.props.shouldShowRedesignedSignup,
                                signupNonSpecificError: this.props.signupNonSpecificError,
                                signupResult: this.props.signupResult,
                                usernameSuggestions: this.props.usernameSuggestions
                            }), this.props.signupAgeSpecificError != null && this.props.shouldShowBirthdayStepInBaseForm === !0 && u.jsx(o("IGCoreDialog.react").IGCoreDialog, {
                                onModalClose: this.props.onClearAgeError,
                                title: o("PolarisAgeCollectionHelpers").WE_COULDNT_CREATE_AN_ACC,
                                children: u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                                    onClick: this.props.onClearAgeError,
                                    children: o("PolarisGenericStrings").OK_TEXT
                                })
                            })]
                        })
                    }
                }
            }, t
        })(u.Component);

    function d(e, t) {
        var n, r = e.auth,
            a = r.login && r.login.submissionCount || r.signup && r.signup.submissionCount || 0,
            i = r.signup && r.signup.requestInFlight || t.requestInFlight;
        return {
            errorNonce: a,
            fbConnectedStatus: e.fb.status,
            fbEligible: e.fb.status !== o("PolarisFBConnectStatus").STATUS.ineligible,
            fbUserID: e == null || (n = e.fb) == null || (n = n.authResponse) == null ? void 0 : n.userID,
            focusedFields: r.signup && r.signup.signupFocusedField,
            gdprRequired: e.signup.gdprRequired,
            requestInFlight: i,
            signupAgeSpecificError: r.signup && r.signup.signupAgeSpecificError,
            signupNonSpecificError: r.signup && r.signup.signupNonSpecificError,
            signupResult: r.signup && r.signup.signupResult,
            step: r.signup && r.signup.step || o("PolarisSignupTypes").STEP.base,
            usernameSuggestions: r.signup && r.signup.usernameSuggestions || []
        }
    }

    function m(e, t) {
        return {
            onBirthdayEntered: function() {
                e(o("PolarisSignupActions").processBirthday())
            },
            onClearAgeError: function() {
                e({
                    errorMessage: void 0,
                    type: "SIGNUP_ERROR"
                })
            },
            onSignup: function(r) {
                r.emailOrPhone != null || s(0, 51567), e(o("PolarisSignupActions").validateFormAndContinue(r, t.pageIdentifier))
            },
            onSignupFocusChange: function(n, r) {
                e(o("PolarisSignupActions").changeSignupFormFocus(n, r)), e(o("PolarisSignupActions").performDryRun(n))
            }
        }
    }
    var p = o("PolarisReactRedux.react").connect(d, m)(c);
    l.default = p
}), 98)