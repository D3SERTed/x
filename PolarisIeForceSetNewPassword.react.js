__d("PolarisIeForceSetNewPassword.react", ["fbt", "ix", "IGCoreImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSTextVariants.react", "PolarisAPIChangePassword", "PolarisAuthStrings", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisChallengeStrings", "PolarisExternalLink.react", "PolarisIGCoreButton.react", "PolarisIGCoreLabeledTextInput", "PolarisNavigationUtils", "PolarisPageMetadata.react", "PolarisProfileEditStrings", "PolarisReactRedux.react", "PolarisReportConstants", "PolarisRoutes", "nullthrows", "react"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = "ieForceSetNewPassword",
        m = s._( /*BTDS*/ "Suspicious Activity"),
        p = s._( /*BTDS*/ "Your Account Was Compromised"),
        _ = c.jsx(r("PolarisExternalLink.react"), {
            href: o("PolarisReportConstants").InstagramCommunityGuidelinesUrl,
            children: s._( /*BTDS*/ "Community Standards")
        }),
        f = s._( /*BTDS*/ "It looks like you shared your password with a service to help you get more likes or followers, which goes against our {community standards link}.", [s._param("community standards link", _)]),
        g = s._( /*BTDS*/ "Change your password to continue using Instagram. If you share your new password with one of these services, you may get blocked from following, liking or commenting."),
        h = s._( /*BTDS*/ "Change Password"),
        y = s._( /*BTDS*/ "Change your password to secure your account"),
        C = s._( /*BTDS*/ "Update your password to keep your account safe. You'll be logged out of all sessions except this one, so anyone trying to get into your account will no longer have access."),
        b = s._( /*BTDS*/ "Change Password"),
        v = (function(e) {
            function t(t) {
                var n;
                return n = e.call(this, t) || this, n.$1 = function() {
                    n.setState({
                        show_change_password_page: !0
                    })
                }, n.$2 = function(e) {
                    n.setState({
                        dirty: !0,
                        old_password: e.target.value
                    })
                }, n.$3 = function(e) {
                    n.setState({
                        dirty: !0,
                        new_password1: e.target.value
                    })
                }, n.$4 = function(e) {
                    n.setState({
                        dirty: !0,
                        new_password2: e.target.value
                    })
                }, n.$5 = function() {
                    o("PolarisNavigationUtils").openURL(o("PolarisRoutes").PASSWORD_RESET_PATH)
                }, n.$6 = function(e) {
                    return e.preventDefault(), o("PolarisAPIChangePassword").changePassword(n.state.old_password, n.state.new_password1, n.state.new_password2).then(function() {
                        o("PolarisNavigationUtils").openURLWithFullPageReload("/")
                    }, function(e) {
                        var t = e.responseText;
                        n.setState({
                            dirty: !1,
                            errors: [n.$7(t)]
                        })
                    })
                }, n.state = {
                    dirty: !1,
                    new_password1: t.new_password1,
                    new_password2: t.new_password2,
                    old_password: t.old_password,
                    show_change_password_page: !1
                }, n
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.$7 = function(t, n) {
                n === void 0 && (n = o("PolarisChallengeStrings").PASSWORD_CHANGE_UNKNOWN_ERROR);
                try {
                    var e = JSON.parse(t);
                    return [e.message.errors][0] || n
                } catch (e) {}
                return n
            }, n.$8 = function() {
                return !!(this.props.requestInFlight || this.state.errors && this.state.errors[0] && !this.state.dirty || this.state.old_password.length === 0 || this.state.new_password1.length === 0 || this.state.new_password2.length === 0)
            }, n.$9 = function() {
                var e;
                return c.jsxs(c.Fragment, {
                    children: [c.jsx(e = r("IGDSBox.react"), {
                        alignItems: "center",
                        marginTop: 8,
                        position: "relative",
                        children: c.jsx(r("IGCoreImage.react"), {
                            alt: s._( /*BTDS*/ "Force reset password icon"),
                            src: {
                                dark: u("162681"),
                                light: u("162680")
                            }
                        })
                    }), c.jsx(e, {
                        marginTop: 6,
                        position: "relative",
                        children: c.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
                            textAlign: "center",
                            children: p
                        })
                    }), c.jsx(e, {
                        marginTop: 6,
                        position: "relative",
                        children: c.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                            children: f
                        })
                    }), c.jsx(e, {
                        marginTop: 6,
                        position: "relative",
                        children: c.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                            children: g
                        })
                    }), c.jsx(e, {
                        marginTop: 6,
                        position: "relative",
                        children: c.jsx(r("IGDSButton.react"), {
                            display: "block",
                            isLoading: this.props.requestInFlight,
                            label: h,
                            onClick: this.$1,
                            size: "large"
                        })
                    })]
                })
            }, n.$10 = function() {
                var e;
                return c.jsxs(c.Fragment, {
                    children: [c.jsx(e = r("IGDSBox.react"), {
                        marginTop: 8,
                        position: "relative",
                        children: c.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
                            textAlign: "center",
                            children: y
                        })
                    }), c.jsx(e, {
                        marginTop: 6,
                        position: "relative",
                        children: c.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                            children: C
                        })
                    }), c.jsxs("form", {
                        method: "post",
                        onSubmit: this.$6,
                        children: [c.jsx(e, {
                            marginTop: 6,
                            position: "relative",
                            children: c.jsx(r("PolarisIGCoreLabeledTextInput"), {
                                name: "old_password",
                                onChange: this.$2,
                                placeholder: o("PolarisAuthStrings").OLD_PASSWORD,
                                type: "password",
                                value: this.state.old_password
                            })
                        }), c.jsx(e, {
                            marginTop: 4,
                            position: "relative",
                            children: c.jsx(r("PolarisIGCoreLabeledTextInput"), {
                                name: "new_password1",
                                onChange: this.$3,
                                placeholder: o("PolarisAuthStrings").NEW_PASSWORD,
                                type: "password",
                                value: this.state.new_password1
                            })
                        }), c.jsx(e, {
                            marginTop: 4,
                            position: "relative",
                            children: c.jsx(r("PolarisIGCoreLabeledTextInput"), {
                                name: "new_password2",
                                onChange: this.$4,
                                placeholder: o("PolarisAuthStrings").NEW_PASSWORD_CONFIRM,
                                type: "password",
                                value: this.state.new_password2
                            })
                        }), this.state.errors && this.state.errors[0] && !this.state.dirty && c.jsx(r("IGDSBox.react"), {
                            marginTop: 6,
                            position: "relative",
                            children: c.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                                color: "errorOrDestructive",
                                children: this.state.errors[0]
                            })
                        }), c.jsx(r("IGDSBox.react"), {
                            marginTop: 6,
                            position: "relative",
                            children: c.jsx(r("PolarisIGCoreButton.react"), {
                                disabled: this.$8(),
                                large: !0,
                                loading: this.props.requestInFlight,
                                type: "submit",
                                children: b
                            })
                        })]
                    }), c.jsx(r("IGDSBox.react"), {
                        marginTop: 6,
                        position: "relative",
                        children: c.jsx(r("IGDSButton.react"), {
                            display: "block",
                            label: o("PolarisProfileEditStrings").FORGOT_PASSWORD_BUTTON,
                            onClick: this.$5,
                            variant: "primary_link"
                        })
                    })]
                })
            }, n.render = function() {
                var e;
                return this.state.show_change_password_page ? e = this.$10() : e = this.$9(), c.jsxs(r("PolarisChallengeShell.react"), {
                    step: this.props.step,
                    children: [c.jsx(r("PolarisPageMetadata.react"), {
                        id: d,
                        title: m
                    }), c.jsx(r("IGDSBox.react"), {
                        marginBottom: 10,
                        marginEnd: 10,
                        marginStart: 10,
                        position: "relative",
                        children: e
                    })]
                })
            }, t
        })(c.Component);

    function S(e) {
        var t, n = e.challenge.challenge;
        return {
            errors: [],
            forwardUrl: r("nullthrows")(n == null || (t = n.navigation) == null ? void 0 : t.forward),
            new_password1: "",
            new_password2: "",
            old_password: "",
            requestInFlight: e.challenge.requestInFlight,
            step: r("nullthrows")(n == null ? void 0 : n.challengeType)
        }
    }
    var R = o("PolarisReactRedux.react").connect(S, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(v);
    l.default = R
}), 226)