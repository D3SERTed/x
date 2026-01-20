__d("PolarisIPViolationAppealChallenge.react", ["IGDSBox.react", "IGDSButton.react", "IGDSCheckbox.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeBulletList.react", "PolarisChallengeShell.react", "PolarisEmailValidator", "PolarisIGCoreTextInput.react", "PolarisIPViolationChallengeConstants", "PolarisIPViolationDMCAInfo.react", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisUA", "nullthrows", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = "ipViolationAppealChallenge",
        c = {
            APPEAL: "1"
        },
        d = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                    address: "",
                    appealContents: new Set([]),
                    email: "",
                    emailValid: !0,
                    firstCheckboxSelected: !1,
                    fullname: "",
                    phone: "",
                    reason: "",
                    secondCheckboxSelected: !1,
                    signature: ""
                }, t.$4 = function() {
                    t.props.onProceedChallenge(t.props.forwardUrl, t.props.step, {
                        address: t.state.address,
                        appeal_contents: JSON.stringify(Array.from(t.state.appealContents)),
                        choice: c.APPEAL,
                        email: t.state.email,
                        fullname: t.state.fullname,
                        phone: t.state.phone,
                        reason: t.state.reason
                    })
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.$1 = function(t) {
                this.setState(function(e) {
                    if (t === "firstCheckbox") return {
                        firstCheckboxSelected: !e.firstCheckboxSelected
                    };
                    if (t === "secondCheckbox") return {
                        secondCheckboxSelected: !e.secondCheckboxSelected
                    }
                })
            }, n.$2 = function(t, n) {
                var e;
                this.setState((e = {}, e[n] = t.target.value, e))
            }, n.$3 = function(t) {
                this.setState({
                    email: t.target.value
                }), r("PolarisEmailValidator")(t.target.value) ? this.setState({
                    emailValid: !0
                }) : this.setState({
                    emailValid: !1
                })
            }, n.$5 = function() {
                return s.jsx(r("IGDSBox.react"), {
                    position: "relative",
                    width: "100%",
                    children: s.jsx(r("IGDSButton.react"), {
                        display: "block",
                        isDisabled: !this.$6() || this.props.requestInFlight,
                        label: o("PolarisIPViolationChallengeConstants").SUBMIT_APPEAL_BUTTON,
                        onClick: this.$4
                    })
                })
            }, n.$6 = function() {
                return !(!this.state.firstCheckboxSelected || !this.state.secondCheckboxSelected || !this.state.emailValid || this.state.fullname === "" || this.state.email === "" || this.state.reason === "" || this.state.signature === "" || this.props.isDMCAAppeal && (this.state.address === "" || this.state.phone === "") || this.state.appealContents.size === 0)
            }, n.render = function() {
                var e = this;
                return s.jsx(r("PolarisChallengeShell.react"), {
                    customizedButton: this.$5(),
                    desktopButtonHeight: 3,
                    hideLanguageSwitcher: !0,
                    hideSwitchAccountsButton: !0,
                    showDesktopResetButton: !0,
                    step: this.props.step,
                    children: s.jsxs(r("IGDSBox.react"), {
                        margin: 4,
                        position: "relative",
                        children: [s.jsx(r("PolarisPageMetadata.react"), {
                            id: u,
                            title: o("PolarisIPViolationChallengeConstants").APPEAL_PAGE_TITLE
                        }), s.jsx(r("IGDSBox.react"), {
                            direction: "column",
                            flex: "grow",
                            margin: 4,
                            marginTop: 4,
                            position: "relative",
                            children: s.jsx(r("IGDSBox.react"), {
                                position: "relative",
                                children: s.jsx(o("IGDSTextVariants.react").IGDSTextHeadline2, {
                                    textAlign: "center",
                                    children: this.props.ipGuidelineTitle
                                })
                            })
                        }), s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                            color: "secondaryText",
                            children: this.props.ipGuidelineFirstHeader
                        }), this.props.isDMCAAppeal && s.jsx(r("PolarisIPViolationDMCAInfo.react"), {}), s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                            color: "secondaryText",
                            children: this.props.ipGuidelineSecondHeader
                        }), s.jsx(r("IGDSBox.react"), {
                            marginBottom: 4,
                            marginTop: 4,
                            position: "relative",
                            children: s.jsx(r("IGDSCheckbox.react"), {
                                isChecked: this.state.firstCheckboxSelected === !0,
                                label: o("PolarisIPViolationChallengeConstants").FIRST_CHECKBOX_TEXT,
                                onChange: function() {
                                    e.$1("firstCheckbox")
                                },
                                size: 16,
                                zeroPadding: !0
                            }, "secondButton")
                        }), s.jsx(r("IGDSBox.react"), {
                            marginBottom: 2,
                            position: "relative",
                            children: s.jsx(r("PolarisIGCoreTextInput.react"), {
                                backgroundColor: "transparent",
                                name: "fullnameText",
                                onChange: function(n) {
                                    e.$2(n, "fullname")
                                },
                                placeholder: o("PolarisIPViolationChallengeConstants").FULLNAME_INPUT_PLACEHOLDER,
                                value: this.state.fullname
                            })
                        }), s.jsx(r("IGDSBox.react"), {
                            marginBottom: 2,
                            position: "relative",
                            children: s.jsx(r("PolarisIGCoreTextInput.react"), {
                                backgroundColor: "transparent",
                                hasError: !this.state.emailValid,
                                name: "emailText",
                                onChange: function(n) {
                                    e.$3(n)
                                },
                                placeholder: o("PolarisIPViolationChallengeConstants").EMAIL_INPUT_PLACEHOLDER,
                                value: this.state.email
                            })
                        }), s.jsx(r("IGDSBox.react"), {
                            marginBottom: 2,
                            position: "relative",
                            children: s.jsx(r("PolarisIGCoreTextInput.react"), {
                                backgroundColor: "transparent",
                                name: "addressText",
                                onChange: function(n) {
                                    e.$2(n, "address")
                                },
                                placeholder: o("PolarisIPViolationChallengeConstants").ADDRESS_INPUT_PLACEHOLDER,
                                value: this.state.address
                            })
                        }), s.jsx(r("IGDSBox.react"), {
                            marginBottom: 2,
                            position: "relative",
                            children: s.jsx(r("PolarisIGCoreTextInput.react"), {
                                backgroundColor: "transparent",
                                name: "phoneText",
                                onChange: function(n) {
                                    e.$2(n, "phone")
                                },
                                placeholder: o("PolarisIPViolationChallengeConstants").PHONE_NUMBER_INPUT_PLACEHOLDER,
                                value: this.state.phone
                            })
                        }), s.jsx(r("IGDSBox.react"), {
                            marginTop: 4,
                            position: "relative",
                            children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                                color: "secondaryText",
                                zeroMargin: !0,
                                children: o("PolarisIPViolationChallengeConstants").CONFIRM_CONTENT_TEXT
                            })
                        }), s.jsxs(r("IGDSBox.react"), {
                            marginBottom: 2,
                            position: "relative",
                            children: [s.jsx(r("IGDSBox.react"), {
                                marginBottom: 2,
                                position: "relative",
                                children: s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                                    color: "secondaryText",
                                    zeroMargin: !0,
                                    children: this.props.textFieldInfo
                                })
                            }), s.jsx("textarea", {
                                className: "x1md70p1 x19gtwsn xhpglom x1xp9za0 x1fqc88y x1fqc64z xs83zq4 xt6ovg4 x1ru8ea5 x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x5n08af x1hf5bfh x1jchvi3 x1yrsyyn x2vl965 x10b6aqq xe2zdcy x288g5",
                                onChange: function(n) {
                                    e.$2(n, "reason")
                                },
                                placeholder: o("PolarisIPViolationChallengeConstants").APPEAL_REASON_INPUT_PLACEHOLDER,
                                value: this.state.reason
                            })]
                        }), s.jsx(r("PolarisChallengeBulletList.react"), {
                            items: this.props.ipGuidelineFooter
                        }), s.jsx(r("IGDSBox.react"), {
                            marginBottom: 4,
                            marginTop: 4,
                            position: "relative",
                            children: s.jsx(r("IGDSCheckbox.react"), {
                                isChecked: this.state.secondCheckboxSelected === !0,
                                label: this.props.confirmationCheckboxText,
                                onChange: function() {
                                    e.$1("secondCheckbox")
                                },
                                size: 16,
                                zeroPadding: !0
                            }, "secondCheckbox")
                        }), s.jsx(r("IGDSBox.react"), {
                            marginBottom: 2,
                            position: "relative",
                            children: s.jsx(r("PolarisIGCoreTextInput.react"), {
                                backgroundColor: "transparent",
                                name: "signatureText",
                                onChange: function(n) {
                                    e.$2(n, "signature")
                                },
                                placeholder: o("PolarisIPViolationChallengeConstants").SIGNATURE_INPUT_PLACEHOLDER,
                                value: this.state.signature
                            })
                        }), o("PolarisUA").isMobile() && s.jsx(r("IGDSBox.react"), {
                            alignItems: "center",
                            border: !0,
                            bottom: !0,
                            color: "primaryBackground",
                            direction: "column",
                            justifyContent: "center",
                            left: !0,
                            position: "fixed",
                            right: !0,
                            width: "100%",
                            children: this.$5()
                        })]
                    })
                })
            }, t
        })(s.Component);

    function m(e) {
        var t, n, o = e.challenge.challenge,
            a = r("nullthrows")(o == null ? void 0 : o.fields);
        return {
            confirmationCheckboxText: a == null ? void 0 : a.confirmation_checkbox_text,
            forwardUrl: r("nullthrows")(o == null || (t = o.navigation) == null ? void 0 : t.forward),
            ipGuidelineFirstHeader: a == null ? void 0 : a.ip_guideline_first_header,
            ipGuidelineFooter: a == null ? void 0 : a.ip_guideline_footer,
            ipGuidelineSecondHeader: a == null ? void 0 : a.ip_guideline_second_header,
            ipGuidelineTitle: a == null ? void 0 : a.ip_guideline_title,
            isDMCAAppeal: a == null ? void 0 : a.is_dmca_appeal,
            requestInFlight: !!(e != null && (n = e.challenge) != null && n.requestInFlight),
            responsibleContent: a == null ? void 0 : a.responsible_contents,
            step: r("nullthrows")(o == null ? void 0 : o.challengeType),
            textFieldInfo: a == null ? void 0 : a.text_field_info
        }
    }
    var p = o("PolarisReactRedux.react").connect(m, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(d);
    l.default = p
}), 98)