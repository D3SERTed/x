__d("PolarisSmsSentPopupPage.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisNavigationUtils", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisRoutes", "PolarisUA", "nullthrows", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "SmsSentPopupPage",
        d = s._( /*BTDS*/ "OK"),
        m = (function(e) {
            function t(t) {
                var n;
                return n = e.call(this, t) || this, n.$1 = function() {
                    o("PolarisNavigationUtils").openURLWithFullPageReload(o("PolarisRoutes").PASSWORD_RESET_PATH)
                }, n
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.render = function() {
                var e = this.props.phoneNumber !== "",
                    t = e ? s._( /*BTDS*/ "SMS sent") : s._( /*BTDS*/ "SMS sent error"),
                    n = e ? s._( /*BTDS*/ "We sent an SMS to {phoneNumber} with a link to get back into your account.", [s._param("phoneNumber", u.jsx(r("IGDSText.react"), {
                        weight: "semibold",
                        children: this.props.phoneNumber
                    }))]) : s._( /*BTDS*/ "With an invalid phone number, we failed to send an SMS to you.");
                return u.jsxs(r("PolarisChallengeShell.react"), {
                    hideLanguageSwitcher: !0,
                    hideSwitchAccountsButton: !0,
                    showDesktopNavLogoutLink: !o("PolarisUA").isMobile(),
                    showMobileLogoutButton: !0,
                    step: this.props.step,
                    children: [u.jsx(r("PolarisPageMetadata.react"), {
                        id: c,
                        title: "SMS sent"
                    }), u.jsxs(r("IGDSBox.react"), {
                        flex: "grow",
                        marginEnd: "auto",
                        marginStart: "auto",
                        position: "relative",
                        children: [u.jsx(r("IGDSBox.react"), {
                            marginBottom: 6,
                            marginEnd: 10,
                            marginStart: 10,
                            marginTop: 10,
                            position: "relative",
                            children: u.jsx(o("IGDSTextVariants.react").IGDSTextSection, {
                                textAlign: "center",
                                children: t
                            })
                        }), u.jsx(r("IGDSBox.react"), {
                            marginBottom: 6,
                            marginEnd: 10,
                            marginStart: 10,
                            marginTop: 0,
                            position: "relative",
                            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                                color: "secondaryText",
                                textAlign: "center",
                                children: n
                            })
                        }), u.jsx(r("IGDSBox.react"), {
                            marginBottom: 8,
                            marginEnd: 10,
                            marginStart: 10,
                            marginTop: 0,
                            position: "relative",
                            children: u.jsx(r("IGDSButton.react"), {
                                display: "block",
                                label: d,
                                onClick: this.$1,
                                variant: "primary_link"
                            })
                        })]
                    })]
                })
            }, t
        })(u.Component);

    function p(e) {
        var t, n, o = e.challenge.challenge;
        return {
            challenge_context: r("nullthrows")(o == null ? void 0 : o.challenge_context),
            errors: o == null ? void 0 : o.errors,
            forwardUrl: r("nullthrows")(o == null || (t = o.navigation) == null ? void 0 : t.forward),
            phoneNumber: r("nullthrows")(o == null ? void 0 : o.fields).phone_number,
            requestInFlight: !!(e != null && (n = e.challenge) != null && n.requestInFlight),
            step: r("nullthrows")(o == null ? void 0 : o.challengeType)
        }
    }
    var _ = o("PolarisReactRedux.react").connect(p, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(m);
    l.default = _
}), 226)