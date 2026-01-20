__d("PolarisChallengePage.react", ["InstagramODS", "PolarisAcceptHelpBloksPage.react", "PolarisAcknowledgePage.react", "PolarisAddBirthdayPage.react", "PolarisBlockSensitiveChangesPage.react", "PolarisChallengeActions", "PolarisEmailConfirmationWaiting.react", "PolarisEmailSentPopupPage.react", "PolarisEscalationAppealPage.react", "PolarisEscalationInformationalPage.react", "PolarisEscalationInformationalRepeatPage.react", "PolarisForceAppUpgradeBloksPage.react", "PolarisForceAppUpgradePage.react", "PolarisGenericIXTWWWBloksScreen.react", "PolarisGraphChallenge.react", "PolarisHLandSIGPLegacyForceSetNewPasswordPage.react", "PolarisHLandSIGPVerifyEmailCodePage.react", "PolarisHLandSIGPVerifySMSCodePage.react", "PolarisHPIInformationalPage.react", "PolarisHackedLockChildrenAccountPage.react", "PolarisHackedLockInfoPage.react", "PolarisHackedLockReviewContactPointChangePage.react", "PolarisHackedLockSelectContactPage.react", "PolarisIDVerificationRedirectToAppPage.react", "PolarisIGAdvancedProtectionPage.react", "PolarisIPViolationAppealChallenge.react", "PolarisIPViolationPage.react", "PolarisIeForceSetNewPassword.react", "PolarisLinkedAccountsSelectionPage.react", "PolarisMTAccountReviewAccountInfoPage.react", "PolarisMetaSecurityCheckupPage.react", "PolarisPBDBlockingPage.react", "PolarisPageMetadata.react", "PolarisReCaptchaPage.react", "PolarisReactRedux.react", "PolarisRestrictedReCaptchaPage.react", "PolarisReviewLinkedAccountsPage.react", "PolarisScrapingWarningPage.react", "PolarisSentryFeedbackDialog.react", "PolarisSmsSentPopupPage.react", "PolarisSubmitEmail.react", "PolarisSubmitPhoneNumber.react", "PolarisTwoFactorEnforcementPage.react", "PolarisUFACBlockingPage.react", "PolarisUFACWWWBloksScreen.react", "PolarisUHLChangePasswordPage.react", "PolarisUHLContactPointCodePage.react", "PolarisUHLEmailCodePage.react", "PolarisUHLLinkedFBAccountPage.react", "PolarisUHLLinkedFBPagePage.react", "PolarisUHLPhoneNumberCodePage.react", "PolarisUHLReviewProfilePage.react", "PolarisUHLSelectContactPage.react", "PolarisUHLSubmitNewEmailPage.react", "PolarisUHLSubmitNewPhoneNumberPage.react", "PolarisUpdateEmailChallengePage.react", "PolarisUpdateRiskyContactpointPage.react", "PolarisVerifySMSCode.react", "PolarisVulnerablePasswordResetPage.react", "PolarisXFACIGMemorializationChallengePage.react", "nullthrows", "polarisLogUnimplementedChallenge", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect,
        c = 60 * 1e3;

    function d(e) {
        var t = o("react-compiler-runtime").c(11),
            n = e.challenge,
            a = e.onLogout,
            i = e.onProceed,
            l = e.onReplay,
            c = e.onReset,
            d = e.requestInFlight,
            m, p;
        if (t[0] !== n.challengeType || t[1] !== n.extraData ? (m = function() {
                n.extraData && n.extraData.__typename === "GraphChallengePage" ? r("InstagramODS").incr("web.challenge.GraphChallengePage") : r("polarisLogUnimplementedChallenge")(n.challengeType)
            }, p = [n.challengeType, n.extraData], t[0] = n.challengeType, t[1] = n.extraData, t[2] = m, t[3] = p) : (m = t[2], p = t[3]), u(m, p), n.extraData && n.extraData.__typename === "GraphChallengePage") {
            var _;
            return t[4] !== n || t[5] !== a || t[6] !== i || t[7] !== l || t[8] !== c || t[9] !== d ? (_ = s.jsx(r("PolarisGraphChallenge.react"), {
                challenge: n,
                onLogout: a,
                onProceed: i,
                onReplay: l,
                onReset: c,
                requestInFlight: d
            }), t[4] = n, t[5] = a, t[6] = i, t[7] = l, t[8] = c, t[9] = d, t[10] = _) : _ = t[10], _
        }
        return null
    }
    var m = (function(e) {
        function t() {
            for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
            return t = e.call.apply(e, [this].concat(r)) || this, t.$1 = function(e) {
                t.props.onReplay(e, c, t.props.lastReplayTime)
            }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.render = function() {
            if (this.props.challenge && this.props.challenge.challengeType && !this.props.challenge.extraData) {
                switch (this.props.challenge.challengeType) {
                    case "EmailConfirmationWaitingForm":
                        return s.jsx(r("PolarisEmailConfirmationWaiting.react"), {});
                    case "SubmitEmailForm":
                    case "SubmitEmailFormWithEmailConfirmation":
                        return s.jsx(r("PolarisSubmitEmail.react"), {});
                    case "SubmitPhoneNumberForm":
                    case "SubmitPhoneNumberFormWithEmailConfirmation":
                        return s.jsx(r("PolarisSubmitPhoneNumber.react"), {});
                    case "VerifySMSCodeForm":
                    case "VerifySMSCodeFormForSMSCaptcha":
                    case "VerifySMSCodeFormWithEmailConfirmation":
                        return s.jsx(r("PolarisVerifySMSCode.react"), {});
                    case "IeForceSetNewPasswordForm":
                        return s.jsx(r("PolarisIeForceSetNewPassword.react"), {});
                    case "EscalationChallengeInformationalForm":
                        return s.jsx(r("PolarisEscalationInformationalPage.react"), {});
                    case "EscalationChallengeAppealForm":
                        return s.jsx(r("PolarisEscalationAppealPage.react"), {});
                    case "EscalationChallengeInformationalRepeatForm":
                        return s.jsx(r("PolarisEscalationInformationalRepeatPage.react"), {});
                    case "HPIInformationalForm":
                    case "UnclearProfileInformationalForm":
                        return s.jsx(r("PolarisHPIInformationalPage.react"), {});
                    case "ForceAppUpgradeForm":
                        return s.jsx(r("PolarisForceAppUpgradePage.react"), {
                            pageID: "challenge"
                        });
                    case "IPViolationChallengeForm":
                        return s.jsx(r("PolarisIPViolationPage.react"), {});
                    case "IPViolationChallengeAppealForm":
                        return s.jsx(r("PolarisIPViolationAppealChallenge.react"), {});
                    case "UFACBlockingForm":
                        return s.jsx(r("PolarisUFACBlockingPage.react"), {});
                    case "UFACWWWBloksScreen":
                        return s.jsx(r("PolarisUFACWWWBloksScreen.react"), {});
                    case "RecaptchaChallengeForm":
                        return s.jsx(r("PolarisReCaptchaPage.react"), {});
                    case "RecaptchaRestrictChallengeForm":
                        return s.jsx(r("PolarisRestrictedReCaptchaPage.react"), {});
                    case "IDVIntroForm":
                    case "IDCaptchaForm":
                    case "SelfieCaptchaChallengeForm":
                        return s.jsx(r("PolarisIDVerificationRedirectToAppPage.react"), {});
                    case "IGMemorializationXFACScreen":
                        return s.jsx(r("PolarisXFACIGMemorializationChallengePage.react"), {});
                    case "UHLSelectContactForm":
                        return s.jsx(r("PolarisUHLSelectContactPage.react"), {});
                    case "VerifyContactPointChallengeCodeForm":
                        return s.jsx(r("PolarisUHLContactPointCodePage.react"), {});
                    case "SubmitNewEmailForm":
                        return s.jsx(r("PolarisUHLSubmitNewEmailPage.react"), {});
                    case "SubmitNewPhoneNumberForm":
                        return s.jsx(r("PolarisUHLSubmitNewPhoneNumberPage.react"), {});
                    case "PhoneNumberConfirmationCodeForm":
                        return s.jsx(r("PolarisUHLPhoneNumberCodePage.react"), {});
                    case "EmailConfirmationCodeForm":
                        return s.jsx(r("PolarisUHLEmailCodePage.react"), {});
                    case "LinkedFBAccountForm":
                        return s.jsx(r("PolarisUHLLinkedFBAccountPage.react"), {});
                    case "LinkedFBPageForm":
                        return s.jsx(r("PolarisUHLLinkedFBPagePage.react"), {});
                    case "InsecureUHLSetNewPasswordForm":
                        return s.jsx(r("PolarisUHLChangePasswordPage.react"), {});
                    case "ReviewProfileInfoForm":
                        return s.jsx(r("PolarisUHLReviewProfilePage.react"), {});
                    case "GenericIXTWWWBloksScreen":
                        return s.jsx(r("PolarisGenericIXTWWWBloksScreen.react"), {});
                    case "SmsSentPopupForm":
                        return s.jsx(r("PolarisSmsSentPopupPage.react"), {});
                    case "EmailSentPopupForm":
                        return s.jsx(r("PolarisEmailSentPopupPage.react"), {});
                    case "ScrapingWarningForm":
                        return s.jsx(r("PolarisScrapingWarningPage.react"), {});
                    case "AddBirthdayWebForm":
                    case "AddBirthdayForm":
                        return s.jsx(r("PolarisAddBirthdayPage.react"), {});
                    case "SelectContactPointRecoveryForm":
                        return s.jsx(r("PolarisHackedLockSelectContactPage.react"), {});
                    case "ReviewContactPointChangeForm":
                        return s.jsx(r("PolarisHackedLockReviewContactPointChangePage.react"), {});
                    case "AcknowledgeForm":
                        return s.jsx(r("PolarisAcknowledgePage.react"), {});
                    case "ChildAccountInformationalForm":
                        return s.jsx(r("PolarisHackedLockChildrenAccountPage.react"), {});
                    case "VulnerablePasswordForm":
                        return s.jsx(r("PolarisVulnerablePasswordResetPage.react"), {});
                    case "HLandSIGPVerifySMSCodeForm":
                        return s.jsx(r("PolarisHLandSIGPVerifySMSCodePage.react"), {});
                    case "HLandSIGPVerifyEmailCodeForm":
                        return s.jsx(r("PolarisHLandSIGPVerifyEmailCodePage.react"), {});
                    case "HLandSIGPLegacyForceSetNewPasswordForm":
                        return s.jsx(r("PolarisHLandSIGPLegacyForceSetNewPasswordPage.react"), {});
                    case "ForceAppUpgradeBloksForm":
                        return s.jsx(r("PolarisForceAppUpgradeBloksPage.react"), {});
                    case "BlockSensitiveChangesForm":
                        return s.jsx(r("PolarisBlockSensitiveChangesPage.react"), {});
                    case "TwoFactorEnforcementForm":
                        return s.jsx(r("PolarisTwoFactorEnforcementPage.react"), {});
                    case "ReviewLinkedAccountsForm":
                        return s.jsx(r("PolarisReviewLinkedAccountsPage.react"), {});
                    case "LinkedAccountsSelectionForm":
                        return s.jsx(r("PolarisLinkedAccountsSelectionPage.react"), {});
                    case "UpdateEmailChallengeForm":
                        return s.jsx(r("PolarisUpdateEmailChallengePage.react"), {});
                    case "PBDBlockingForm":
                        return s.jsx(r("PolarisPBDBlockingPage.react"), {});
                    case "HLInfoForm":
                        return s.jsx(r("PolarisHackedLockInfoPage.react"), {});
                    case "MtAccountReviewAccountInfoForm":
                        return s.jsx(r("PolarisMTAccountReviewAccountInfoPage.react"), {});
                    case "IGProtectEnrollmentForm":
                        return s.jsx(r("PolarisIGAdvancedProtectionPage.react"), {});
                    case "MetaSecurityCheckupForm":
                        return s.jsx(r("PolarisMetaSecurityCheckupPage.react"), {});
                    case "UpdateRiskyContactpointForm":
                        return s.jsx(r("PolarisUpdateRiskyContactpointPage.react"), {});
                    default:
                        break
                }
                if (this.props.challenge.challengeType === "AcceptOfferedHelpForm") return s.jsx(r("PolarisAcceptHelpBloksPage.react"), {})
            }
            return s.jsxs("section", {
                className: "x1qjc9v5 x1rxbfg9 x5c1r0q x972fbf x10w94by x1qhh985 x14e42zd x9f619 x5n08af x78zum5 xdt5ytf x2lah0s xln7xf2 x1f6kntn x1nhvcw1 x1fc57z9 xdj266r x14z9mp xat24cr x1lziwak x1us19tq x6ikm8r xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x2b8uid x11njtxf xh8yej3",
                children: [s.jsx(r("PolarisPageMetadata.react"), {
                    id: "challenge"
                }), s.jsxs("div", {
                    className: "xamitd3 xf0tjw5 x1r8uery x1iyjqo2 xs83m0k x1hnf3xg x1aitheg x11t971q x1vqf2jv xat24cr xrclju7 xvc5jky x1mii41c xlyvco1 x161sli9 xw6azw6 xh8yej3",
                    children: [s.jsx(d, {
                        challenge: this.props.challenge,
                        onLogout: this.props.onLogout,
                        onProceed: this.props.onProceedChallenge,
                        onReplay: this.$1,
                        onReset: this.props.onReset,
                        requestInFlight: this.props.requestInFlight
                    }), s.jsx(r("PolarisSentryFeedbackDialog.react"), {})]
                })]
            })
        }, t
    })(s.Component);

    function p(e) {
        return {
            challenge: r("nullthrows")(e.challenge.challenge),
            lastReplayTime: e.challenge.lastReplayTime,
            requestInFlight: e.challenge.requestInFlight
        }
    }
    var _ = o("PolarisReactRedux.react").connect(p, {
            onLogout: o("PolarisChallengeActions").logout,
            onProceedChallenge: o("PolarisChallengeActions").proceedChallenge,
            onReplay: o("PolarisChallengeActions").replayChallenge,
            onReset: o("PolarisChallengeActions").resetChallenge
        })(m),
        f = _;
    l.default = f
}), 98)