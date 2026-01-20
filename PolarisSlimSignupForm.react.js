__d("PolarisSlimSignupForm.react", ["cx", "fbt", "IGDSBox.react", "IGDSSpinner.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisAgeCollectionHelpers", "PolarisAuthConstants", "PolarisAuthLimitedRegistrationHelpers", "PolarisAuthStrings", "PolarisBirthdaysAdditionalInfoModal.react", "PolarisDOBFieldSelect.react", "PolarisDateHelpers", "PolarisDateStrings", "PolarisEmailDomainHelpers", "PolarisFastLink.react", "PolarisGenericStrings", "PolarisIGCoreButton.react", "PolarisLinkBuilder", "PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutUpsellStrings", "PolarisMultiSignupEmailSuggestionDialog.react", "PolarisOrBar.react", "PolarisRegistrationLogger", "PolarisRelayEnvironment", "PolarisSlimSignupUsernameSuggestions.react", "PolarisSlimTextInput.react", "PolarisTermsPrivacyPolicyBlurb.react", "PolarisUA", "PolarisWebStorage", "fetchPolarisLoggedOutExperiment", "gkx", "joinClasses", "nullthrows", "polarisIsPhoneNumber", "polarisSignupSelectors", "promiseDone", "react", "whitelistObjectKeys"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = ["username", "password", "emailOrPhone", "fullName", "optIntoOneTap"],
        m = (function(e) {
            function t(t) {
                var n, a, i, l, s, u, c;
                c = e.call(this, t) || this, c.$5 = function() {
                    c.setState({
                        emailSuggestion: null
                    })
                }, c.$6 = function(e) {
                    c.setState({
                        emailOrPhone: e,
                        emailSuggestion: null
                    }, function() {
                        c.$7()
                    })
                }, c.$8 = function() {
                    var e, t = c.props.usernameSuggestions.indexOf((e = c.state.username) != null ? e : "");
                    c.setState({
                        username: c.props.usernameSuggestions[++t] || c.props.usernameSuggestions[0]
                    }), o("PolarisRegistrationLogger").logRegistrationEvent({
                        containermodule: c.props.pageIdentifier,
                        event_name: "suggested_username_refreshed"
                    })
                }, c.$9 = function(e) {
                    var t, n = e.target,
                        r = n.name,
                        o = n.value;
                    c.setState((t = {}, t[r] = o, t))
                }, c.$10 = function() {
                    var e = c.state.isPasswordHidden;
                    c.setState({
                        isPasswordHidden: !e
                    }), e ? o("PolarisRegistrationLogger").logRegistrationEvent({
                        containermodule: c.props.pageIdentifier,
                        event_name: "show_password_clicked"
                    }) : o("PolarisRegistrationLogger").logRegistrationEvent({
                        containermodule: c.props.pageIdentifier,
                        event_name: "hide_password_clicked"
                    })
                }, c.$11 = function(e) {
                    e.relatedTarget instanceof HTMLElement && c.$1 && c.$1.contains(e.relatedTarget) || c.$4(c.state, null)
                }, c.$12 = function(e, t) {
                    var n = e.target.name;
                    c.$4(c.state, n), t && o("PolarisRegistrationLogger").logRegistrationEvent({
                        containermodule: c.props.pageIdentifier,
                        event_name: t
                    })
                }, c.$14 = function(e) {
                    var t;
                    e.preventDefault();
                    var n = c.state.emailOrPhone;
                    if (o("PolarisRegistrationLogger").logRegistrationEvent({
                            containermodule: c.props.pageIdentifier,
                            event_name: "base_form_next_clicked"
                        }), n != null && !r("polarisIsPhoneNumber")(n)) {
                        var a = o("PolarisEmailDomainHelpers").getSuggestedEmail(n);
                        if (a != null) {
                            c.setState({
                                emailSuggestion: a
                            });
                            return
                        }
                    }
                    var i = (t = c.props.signupResult) == null || (t = t.fields) == null || (t = t.username) == null ? void 0 : t.error;
                    if (i !== void 0 || c.state.username == null || c.state.username === "") {
                        c.setState({
                            shouldShowUsername: !0
                        });
                        return
                    }
                    c.$7()
                }, c.$15 = function(e) {
                    e.keyCode === 13 && c.$14(e)
                }, c.$22 = function(e) {
                    c.setState({
                        username: e
                    })
                }, c.$23 = function() {
                    var e = c.props.pageIdentifier;
                    o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("login", "auth_form", e)
                }, c.$25 = function(e) {
                    c.setState({
                        birthday: e
                    }), o("PolarisRegistrationLogger").logRegistrationEvent({
                        containermodule: c.props.pageIdentifier,
                        event_name: "birthday_interaction"
                    })
                }, c.$26 = function() {
                    c.setState({
                        showBirthdayAdditionalInfo: !0
                    })
                }, c.$27 = function() {
                    c.setState({
                        showBirthdayAdditionalInfo: !1
                    })
                };
                var d = {
                    birthday: ((n = t.signupResult) == null || (n = n.fields) == null || (n = n.birthday) == null ? void 0 : n.value) != null ? o("PolarisDateHelpers").dateToDateType(new Date(t.signupResult.fields.birthday.value)) : o("PolarisDateHelpers").getOneYearAgoDateType(),
                    emailOrPhone: ((a = t.signupResult) == null || (a = a.fields) == null || (a = a.emailOrPhone) == null ? void 0 : a.value) || "",
                    emailSuggestion: null,
                    fullName: (i = (l = (s = t.signupResult) == null || (s = s.fields) == null || (s = s.fullName) == null ? void 0 : s.value) != null ? l : t.initialFullName) != null ? i : "",
                    isPasswordHidden: !0,
                    optIntoOneTap: !1,
                    shouldShowUsername: t.shouldAutoPickUsername !== !0,
                    showBirthdayAdditionalInfo: !1,
                    username: ((u = t.signupResult) == null || (u = u.fields) == null || (u = u.username) == null ? void 0 : u.value) || ""
                };
                if (c.props.needEmailOrPhone) {
                    var m, p, _;
                    d.emailOrPhone = (m = (p = (_ = t.signupResult) == null || (_ = _.fields) == null || (_ = _.emailOrPhone) == null ? void 0 : _.value) != null ? p : c.props.prefillPhoneNumber) != null ? m : ""
                }
                return c.props.needPassword && (d.password = ""), c.state = d, c.$2 = {}, c.$3 = !1, c
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.componentDidMount = function() {
                var e = this.props.pageIdentifier === "fbSignupPage" ? "fb_signup_form_load" : "form_load";
                o("PolarisRegistrationLogger").logRegistrationEvent({
                    containermodule: this.props.pageIdentifier,
                    event_name: e,
                    fb_userid: this.props.fbUserID,
                    fbconnect_status: this.props.fbConnectedStatus
                })
            }, n.componentDidUpdate = function(t, n) {
                var e, r = this.props;
                ((e = this.state.username) != null ? e : "").length === 0 && this.props.usernameSuggestions.length === 0 && r.usernameSuggestions.length >= 1 && this.setState({
                    username: r.usernameSuggestions[0]
                });
                var o = this.state;
                t.usernameSuggestions.length === 0 && r.usernameSuggestions.length >= 1 && n.username !== o.username && this.$4(o, "username")
            }, n.focusUsername = function() {
                r("nullthrows")(this.$2.username).focus()
            }, n.$4 = function(t, n) {
                var e = this.props.onSignupFocusChange;
                if (e) {
                    var o = r("whitelistObjectKeys")(t, d);
                    e(o, n)
                }
            }, n.$13 = function() {
                var e, t, n, a, i;
                if (this.props.requestInFlight || this.props.shouldShowBirthdayStepInBaseForm === !0 && o("PolarisAgeCollectionHelpers").isDOBInputAttemptDisabled(this.state.birthday)) return !0;
                var l = (e = this.props.signupResult) == null ? void 0 : e.fields,
                    s = l == null || (t = l.emailOrPhone) == null ? void 0 : t.error,
                    u = l == null || (n = l.username) == null ? void 0 : n.error,
                    c = l == null || (a = l.password) == null ? void 0 : a.error,
                    d = l == null || (i = l.fullName) == null ? void 0 : i.error;
                if (s !== void 0 || this.state.shouldShowUsername && u !== void 0 || c !== void 0 || d !== void 0) {
                    r("promiseDone")(r("fetchPolarisLoggedOutExperiment")(r("PolarisRelayEnvironment"), {
                        name: "ig_web_desktop_signup_disable_next_button_on_error"
                    }));
                    var m = r("gkx")("16475") === !0;
                    return m
                }
                var p = this.props,
                    _ = p.needEmailOrPhone,
                    f = p.needPassword,
                    g = this.state,
                    h = g.emailOrPhone,
                    y = g.password,
                    C = g.username;
                return o("polarisSignupSelectors").getSubmitDisabled({
                    needEmailOrPhone: _,
                    needPassword: f
                }, {
                    emailOrPhone: h,
                    password: y,
                    username: C
                }, this.state.shouldShowUsername)
            }, n.$7 = function() {
                var e, t = r("whitelistObjectKeys")(this.state, d);
                this.props.shouldShowBirthdayStepInBaseForm === !0 && (t.birthday = o("PolarisDateHelpers").dateTypeToString(this.state.birthday), this.props.onBirthdayEntered && this.props.onBirthdayEntered()), (e = r("PolarisWebStorage").getSessionStorage()) == null || e.setItem("nux_username", String(!this.state.shouldShowUsername)), this.$3 = !0, this.props.onSubmit(t)
            }, n.$16 = function(t) {
                var e;
                return !!(this.props.signupResult && (e = this.props.signupResult.fields[t]) != null && e.validated)
            }, n.$17 = function(t) {
                var e, n = (e = this.props.signupResult) == null ? void 0 : e.fields;
                if (t === "emailOrPhone") {
                    var r;
                    return (n == null || (r = n.emailOrPhone) == null ? void 0 : r.value) !== this.state.emailOrPhone
                } else if (t === "username") {
                    var o;
                    return (n == null || (o = n.username) == null ? void 0 : o.value) !== this.state.username
                } else if (t === "password") {
                    var a;
                    return (n == null || (a = n.password) == null ? void 0 : a.value) !== this.state.password
                }
                return !1
            }, n.$18 = function(t) {
                var e = this.props,
                    n = e.focusedFields,
                    r = e.signupResult,
                    o = r == null ? void 0 : r.wasDryRun,
                    a = !o;
                if (n) {
                    var i = n.current === t,
                        l = n.previous.indexOf(t) > -1,
                        s = !i && l,
                        u = this.$17(t) === !1;
                    a = (s || i) && u
                }
                if (a) {
                    var c;
                    return r == null || (c = r.fields) == null || (c = c[t]) == null ? void 0 : c.error
                }
                return null
            }, n.$19 = function(t) {
                return c.jsx("div", {
                    className: "_aaht",
                    children: c.jsx("p", {
                        "aria-atomic": "true",
                        id: o("PolarisAuthConstants").SLIM_SIGNUP_FORM_ALERT_ID,
                        role: "alert",
                        children: t
                    })
                })
            }, n.$20 = function() {
                return o("PolarisUA").isMobile() ? o("PolarisAuthStrings").FB_CONTINUE_BUTTON_TEXT : o("PolarisAuthStrings").FB_LOGIN_BUTTON_TEXT
            }, n.$21 = function(t) {
                var e = this.props.hideHeader;
                if (e) return null;
                var n = t === !0 ? o("PolarisLoggedOutUpsellStrings").DEFAULT_TITLE_SIGN_UP : o("PolarisAuthStrings").SIGN_UP_VALUE_PROP_WITHOUT_GRADIENT;
                return o("PolarisUA").isMobile() ? c.jsx("div", {
                    className: "_aahx",
                    children: c.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                        color: "secondaryText",
                        textAlign: "center",
                        zeroMargin: !0,
                        children: n
                    })
                }) : c.jsx("div", {
                    className: "_aahw",
                    children: t === !0 ? c.jsx(r("IGDSBox.react"), {
                        marginBottom: 2,
                        marginTop: 1,
                        children: c.jsx(r("IGDSText.react"), {
                            color: "primaryText",
                            size: "headline2",
                            textAlign: "center",
                            weight: "semibold",
                            children: n
                        })
                    }) : c.jsx(o("IGDSTextVariants.react").IGDSTextSection, {
                        color: "secondaryText",
                        textAlign: "center",
                        zeroMargin: !0,
                        children: n
                    })
                })
            }, n.$24 = function() {
                return this.props.shouldShowRedesignedSignup !== !0 ? null : c.jsx(r("PolarisFastLink.react"), {
                    href: o("PolarisLinkBuilder").buildLoginLink("", {
                        source: "auth_switcher"
                    }),
                    onClick: this.$23,
                    children: c.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                        color: "primaryButton",
                        textAlign: "center",
                        children: u._( /*BTDS*/ "Log in with existing account")
                    })
                })
            }, n.$28 = function() {
                return this.props.shouldShowBirthdayStepInBaseForm !== !0 ? null : c.jsxs(c.Fragment, {
                    children: [c.jsx(r("IGDSBox.react"), {
                        marginBottom: 2,
                        marginStart: 11,
                        marginTop: 3,
                        position: "relative",
                        children: c.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
                            color: "primaryText",
                            textAlign: "start",
                            children: o("PolarisAuthStrings").BIRTHDAY_TEXT
                        })
                    }), c.jsx(r("IGDSBox.react"), {
                        marginBottom: 2,
                        marginStart: 11,
                        marginTop: 2,
                        position: "relative",
                        children: c.jsx(r("PolarisDOBFieldSelect.react"), {
                            align: "start",
                            date: this.state.birthday,
                            onDateChange: this.$25,
                            shouldShowRedesignedSignup: !0
                        })
                    }), c.jsx(r("IGDSBox.react"), {
                        position: "relative",
                        children: c.jsx(r("IGDSBox.react"), {
                            marginBottom: 2,
                            marginStart: 2,
                            paddingX: 7,
                            position: "relative",
                            children: c.jsxs(o("IGDSTextVariants.react").IGDSTextBody2, {
                                color: "secondaryText",
                                textAlign: "center",
                                children: [o("PolarisDateStrings").BIRTHDAY_DISCLAIMER_TEXT, c.jsx(r("PolarisIGCoreButton.react"), {
                                    borderless: !0,
                                    onClick: this.$26,
                                    children: c.jsx(o("IGDSTextVariants.react").IGDSTextBody2, {
                                        color: "primaryButton",
                                        children: o("PolarisGenericStrings").LEARN_MORE
                                    })
                                })]
                            })
                        })
                    })]
                })
            }, n.render = function() {
                var e, t, n = this,
                    a = this.props,
                    i = a.canUsePhone,
                    l = a.shouldShowRedesignedSignup,
                    s = a.signupNonSpecificError,
                    d = a.signupResult,
                    m = this.state.shouldShowUsername,
                    p = !!(this.props.usernameSuggestions.length && (!this.props.needEmailOrPhone || this.state.emailOrPhone)),
                    _ = d == null ? void 0 : d.otherError;
                s != null && (_ = s);
                var f = _ != null && (d == null ? void 0 : d.wasDryRun) === !0,
                    g = this.$18("emailOrPhone"),
                    h = this.$18("fullName"),
                    y = this.$18("username"),
                    C = this.$18("password"),
                    b = l === !0 ? "_aueq" : o("PolarisUA").isMobile() ? "_aahv" : "_aahy",
                    v = (d == null || (e = d.fields.username) == null ? void 0 : e.errorCode) == null || (d == null || (t = d.fields.username) == null ? void 0 : t.errorCode) === "username_is_taken";
                return c.jsxs("div", {
                    className: r("joinClasses")(this.props.className, "_aahz"),
                    "data-testid": void 0,
                    children: [this.state.emailSuggestion != null ? c.jsx(r("PolarisMultiSignupEmailSuggestionDialog.react"), {
                        emailSuggestion: this.state.emailSuggestion,
                        onClose: this.$5,
                        onSelection: this.$6,
                        originalEmail: r("nullthrows")(this.state.emailOrPhone)
                    }) : null, c.jsxs("form", {
                        className: r("joinClasses")("_aah-", l === !0 ? "_auep" : null),
                        method: "post",
                        onBlur: this.$11,
                        onSubmit: this.$14,
                        ref: function(t) {
                            return n.$1 = t
                        },
                        children: [this.$21(l === !0), !this.props.hideFBOption && c.jsxs(c.Fragment, {
                            children: [c.jsx(r("IGDSBox.react"), {
                                marginBottom: 2,
                                marginEnd: 10,
                                marginStart: 10,
                                marginTop: 2,
                                position: "relative",
                                children: c.jsxs(r("PolarisIGCoreButton.react"), {
                                    onClick: this.props.onSignupWithFBClick,
                                    showLegacyPrimaryColor: l === !0,
                                    children: [c.jsx("span", {
                                        className: (l !== !0 ? "_9zlu" : "") + " _aah_"
                                    }), this.$20()]
                                })
                            }), c.jsx("div", {
                                className: (l !== !0 ? "_aai0" : "") + (l === !0 ? " _aueu" : ""),
                                children: c.jsx(r("PolarisOrBar.react"), {
                                    shouldShowRedesignedSignup: l === !0
                                })
                            })]
                        }), this.props.needEmailOrPhone && c.jsx(r("PolarisSlimTextInput.react"), {
                            accepted: this.$16("emailOrPhone"),
                            "aria-describedby": g != null && !f ? o("PolarisAuthConstants").SLIM_SIGNUP_FORM_ALERT_ID : void 0,
                            "aria-label": i ? o("PolarisAuthStrings").EMAIL_OR_PHONE : o("PolarisAuthStrings").EMAIL,
                            "aria-required": "true",
                            autoCapitalize: "off",
                            autoComplete: "tel",
                            autoCorrect: "off",
                            className: b,
                            errorMessage: g,
                            hasError: !!g,
                            isInputFocused: !0,
                            isRedesignedSignupFieldInput: l,
                            name: "emailOrPhone",
                            onChange: this.$9,
                            onFocus: function(t) {
                                return n.$12(t, "contactpoint_interaction")
                            },
                            onKeyDown: this.$15,
                            placeholder: i ? o("PolarisAuthStrings").EMAIL_OR_PHONE : o("PolarisAuthStrings").EMAIL,
                            ref: function(t) {
                                return n.$2.emailOrPhone = t
                            },
                            value: this.state.emailOrPhone
                        }), this.props.needPassword && c.jsx(r("PolarisSlimTextInput.react"), {
                            accepted: this.$16("password"),
                            "aria-describedby": C != null && !f ? o("PolarisAuthConstants").SLIM_SIGNUP_FORM_ALERT_ID : void 0,
                            "aria-label": o("PolarisAuthStrings").PASSWORD,
                            "aria-required": "true",
                            autoCapitalize: "off",
                            autoComplete: "new-password",
                            autoCorrect: "off",
                            className: b,
                            errorMessage: C,
                            hasError: !!C,
                            isInputFocused: !0,
                            isPasswordHidden: this.state.isPasswordHidden,
                            isRedesignedSignupFieldInput: l,
                            name: "password",
                            onChange: this.$9,
                            onFocus: function(t) {
                                return n.$12(t, "password_interaction")
                            },
                            onKeyDown: this.$15,
                            onPasswordToggle: this.$10,
                            placeholder: o("PolarisAuthStrings").PASSWORD,
                            ref: function(t) {
                                return n.$2.password = t
                            },
                            showPasswordToggleLink: !!this.state.password,
                            type: this.state.isPasswordHidden ? "password" : "text",
                            value: this.state.password
                        }), this.props.shouldEnableShortFirstStep === !0 ? null : c.jsx(r("PolarisSlimTextInput.react"), {
                            accepted: this.$16("fullName"),
                            "aria-describedby": h != null && !f ? o("PolarisAuthConstants").SLIM_SIGNUP_FORM_ALERT_ID : void 0,
                            "aria-label": o("PolarisAuthStrings").FULL_NAME,
                            "aria-required": "false",
                            autoCapitalize: "sentences",
                            autoCorrect: "off",
                            className: b,
                            errorMessage: h,
                            hasError: !!h,
                            isInputFocused: !0,
                            isRedesignedSignupFieldInput: l,
                            name: "fullName",
                            onChange: this.$9,
                            onFocus: function(t) {
                                return n.$12(t, "name_interaction_full_name")
                            },
                            onKeyDown: this.$15,
                            placeholder: o("PolarisAuthStrings").FULL_NAME,
                            ref: function(t) {
                                return n.$2.fullName = t
                            },
                            value: this.state.fullName
                        }), m && c.jsx(r("PolarisSlimTextInput.react"), {
                            accepted: this.$16("username"),
                            "aria-describedby": y != null && !f ? o("PolarisAuthConstants").SLIM_SIGNUP_FORM_ALERT_ID : void 0,
                            "aria-label": o("PolarisAuthStrings").USERNAME,
                            "aria-required": "true",
                            autoCapitalize: "off",
                            autoCorrect: "off",
                            canRefresh: p,
                            className: b,
                            errorMessage: y,
                            hasError: !!y,
                            isInputFocused: !0,
                            isRedesignedSignupFieldInput: l,
                            maxLength: 30,
                            name: "username",
                            omitErrorMarginBottom: v,
                            onChange: this.$9,
                            onFocus: function(t) {
                                return n.$12(t, "username_interaction")
                            },
                            onKeyDown: this.$15,
                            onRefresh: this.$8,
                            placeholder: o("PolarisAuthStrings").USERNAME,
                            ref: function(t) {
                                return n.$2.username = t
                            },
                            value: this.state.username
                        }), v && c.jsx(r("IGDSBox.react"), {
                            alignContent: "center",
                            marginStart: 1,
                            children: c.jsx(r("PolarisSlimSignupUsernameSuggestions.react"), {
                                emailOrPhone: this.state.emailOrPhone,
                                onUsernameUpdate: this.$22,
                                pageIdentifier: this.props.pageIdentifier,
                                shouldShowUsername: m,
                                username: this.state.username,
                                usernameSuggestions: this.props.usernameSuggestions
                            })
                        }), this.$28(), o("PolarisUA").isDesktop() && c.jsx(r("PolarisTermsPrivacyPolicyBlurb.react"), {
                            className: "_aai1",
                            cpeOnly: o("PolarisAuthLimitedRegistrationHelpers").shouldShowSouthKoreaTOS()
                        }), c.jsxs("div", {
                            children: [c.jsx(r("IGDSBox.react"), {
                                marginBottom: l === !0 ? 3 : 2,
                                marginEnd: 10,
                                marginStart: 10,
                                marginTop: 2,
                                position: "relative",
                                children: c.jsx(r("PolarisIGCoreButton.react"), {
                                    disabled: this.$13(),
                                    onClick: this.$14,
                                    type: "submit",
                                    children: !this.props.gdprRequired && o("PolarisUA").isDesktop() ? u._( /*BTDS*/ "Sign up") : u._( /*BTDS*/ "Next")
                                })
                            }), this.props.requestInFlight ? c.jsx(r("IGDSSpinner.react"), {
                                position: "absolute"
                            }) : null]
                        }), this.$24(), _ && !f && this.$19(_)]
                    }), this.state.showBirthdayAdditionalInfo && c.jsx(r("PolarisBirthdaysAdditionalInfoModal.react"), {
                        onClose: this.$27
                    })]
                })
            }, t
        })(c.Component);
    m.defaultProps = {
        hideFBOption: !1,
        hideHeader: !1,
        needPassword: !0
    }, l.default = m
}), 226)