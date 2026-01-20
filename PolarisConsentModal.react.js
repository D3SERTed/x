__d("PolarisConsentModal.react", ["cx", "invariant", "FBLogger", "IGCoreDialog.react", "IGCoreModal.react", "IGDSBox.react", "IGDSButton.react", "IGDSCircleCheckPanoOutlineIcon.react", "IGDSLockOutline96Icon.react", "IGDSRadioButton.react", "IGDSRadioButtonGroup.react", "IGDSSpinner.react", "PolarisAgeCollectionHelpers", "PolarisAuthStrings", "PolarisConfirmDialog.react", "PolarisConsentActions", "PolarisConsentConstants", "PolarisConsentLogger", "PolarisConsentStrings.react", "PolarisConsentTypes", "PolarisDOBFieldSelect.react", "PolarisDateHelpers", "PolarisExternalLink.react", "PolarisExternalRoutes", "PolarisGenericStrings", "PolarisIGCoreModalHeader.react", "PolarisIsLoggedIn", "PolarisNavigationUtils", "PolarisReactRedux.react", "PolarisSlimTextInput.react", "PolarisUA", "emptyFunction", "isStringNullOrEmpty", "joinClasses", "nullthrows", "react", "react-compiler-runtime", "vulture"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = ["optional_paragraphs", "paragraphs"],
        c = ["screenKey"],
        d, m = d || (d = o("react"));

    function p(e) {
        return {
            entry_point: r("nullthrows")(e.entrypointType),
            module: "instagram_terms_flow",
            session_id: r("nullthrows")(e.sessionId),
            user_state: e.isNewUserFlow ? "new" : "existing"
        }
    }

    function _(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.style,
            r = e.text;
        switch (n) {
            case "bulletpoint": {
                var a;
                t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
                    className: "x1roi4f4 x1fhwpqd xtaz4m5 xdj266r x11t971q x1e56ztr xyqm7xq xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf"
                }, t[0] = a) : a = t[0];
                var i;
                return t[1] !== r ? (i = m.jsx("ul", babelHelpers.extends({}, a, {
                    children: m.jsx("li", {
                        children: r
                    })
                })), t[1] = r, t[2] = i) : i = t[2], i
            }
            case "paragraph":
            default: {
                var l;
                return t[3] !== r ? (l = m.jsx("span", {
                    className: "_aa6o",
                    children: r
                }), t[3] = r, t[4] = l) : l = t[4], l
            }
        }
    }

    function f(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.buttonText,
            a = e.disabled,
            i = e.onClick,
            l = !!a,
            s;
        return t[0] !== n || t[1] !== i || t[2] !== l ? (s = m.jsx(r("IGDSBox.react"), {
            margin: 3,
            position: "relative",
            children: m.jsx(r("IGDSButton.react"), {
                fullWidth: !0,
                isDisabled: l,
                label: n,
                onClick: i,
                size: "large"
            })
        }), t[0] = n, t[1] = i, t[2] = l, t[3] = s) : s = t[3], s
    }

    function g(e) {
        var t = o("react-compiler-runtime").c(15),
            n = e.bodyWrapperClass,
            a = e.consent_key,
            i = e.headline,
            l = e.paragraphs,
            s;
        t[0] !== i ? (s = m.jsx("header", {
            className: "_aa6p",
            children: i
        }), t[0] = i, t[1] = s) : s = t[1];
        var u;
        t[2] !== n ? (u = r("joinClasses")("_aa6q", n), t[2] = n, t[3] = u) : u = t[3];
        var c;
        if (t[4] !== a || t[5] !== l) {
            var d;
            t[7] !== a ? (d = function(t, n) {
                return m.createElement(_, babelHelpers.extends({}, t, {
                    key: a + ".paragraph." + n
                }))
            }, t[7] = a, t[8] = d) : d = t[8], c = l.map(d), t[4] = a, t[5] = l, t[6] = c
        } else c = t[6];
        var p;
        t[9] !== u || t[10] !== c ? (p = m.jsx("div", {
            className: u,
            children: c
        }), t[9] = u, t[10] = c, t[11] = p) : p = t[11];
        var f;
        return t[12] !== s || t[13] !== p ? (f = m.jsxs(m.Fragment, {
            children: [s, p]
        }), t[12] = s, t[13] = p, t[14] = f) : f = t[14], f
    }

    function h(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.handleOpenHelpCenter,
            r = e.handleOtherOptionsExit,
            a;
        t[0] !== n ? (a = m.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            onClick: n,
            children: o("PolarisConsentStrings.react").OPEN_HELP_CENTER_TITLE
        }), t[0] = n, t[1] = a) : a = t[1];
        var i;
        t[2] !== r ? (i = m.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
            onClick: r,
            children: o("PolarisGenericStrings").CANCEL_TEXT
        }), t[2] = r, t[3] = i) : i = t[3];
        var l;
        return t[4] !== r || t[5] !== a || t[6] !== i ? (l = m.jsxs(o("IGCoreDialog.react").IGCoreDialog, {
            onModalClose: r,
            children: [a, i]
        }), t[4] = r, t[5] = a, t[6] = i, t[7] = l) : l = t[7], l
    }
    var y = "ageBucketSection",
        C = [o("PolarisConsentTypes").ConsentScreenKeys.TOS, o("PolarisConsentTypes").ConsentScreenKeys.TOS_AND_TWO_AGE_BUTTON, o("PolarisConsentTypes").ConsentScreenKeys.TOS_AND_THREE_AGE_BUTTON],
        b = [o("PolarisConsentTypes").ConsentScreenKeys.TOS_AND_THREE_AGE_BUTTON, o("PolarisConsentTypes").ConsentScreenKeys.AGE_CONSENT_THREE_BUTTON],
        v = (function(t) {
            function n() {
                for (var e, n = arguments.length, a = new Array(n), i = 0; i < n; i++) a[i] = arguments[i];
                return e = t.call.apply(t, [this].concat(a)) || this, e.state = {
                    ageBucket: null,
                    parentalConsentEntered: !1,
                    showAgeUnderageConfirm: !1,
                    showCloseConfirm: !1,
                    showDobUnderageConfirm: !1,
                    showOtherOptionsMenu: !1
                }, e.onClose = function() {
                    e.$2("dismiss"), e.setState({
                        showAgeUnderageConfirm: !1,
                        showCloseConfirm: !1,
                        showDobUnderageConfirm: !1,
                        showOtherOptionsMenu: !1
                    }), e.props.onCloseModal(), o("PolarisUA").isMobile() && document.body != null && (document.body.style.overflow = "auto")
                }, e.$3 = function() {
                    e.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.FINISHED || e.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.ALREADY_FINISHED || e.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.PARENTAL_CONSENT ? e.onClose() : e.setState({
                        showCloseConfirm: !0
                    })
                }, e.$4 = function() {
                    e.setState({
                        showCloseConfirm: !1
                    })
                }, e.$5 = function(t) {
                    e.props.onDobFieldChange(t)
                }, e.$6 = function(t) {
                    var n = t.target;
                    n instanceof HTMLInputElement && e.props.onEmailFieldChange(n.value)
                }, e.$7 = function(t) {
                    e.setState({
                        ageBucket: t
                    })
                }, e.$8 = function() {
                    e.setState({
                        showOtherOptionsMenu: !0
                    })
                }, e.$9 = function() {
                    e.setState({
                        showOtherOptionsMenu: !1
                    })
                }, e.$10 = function() {
                    o("PolarisNavigationUtils").openURLWithFullPageReload(o("PolarisConsentConstants").OTHER_OPTIONS_LINK, {
                        openInNewTab: !0
                    }), e.$2("link_click", {
                        click_point: o("PolarisConsentConstants").OTHER_OPTIONS_LINK
                    }), e.setState({
                        showOtherOptionsMenu: !1
                    })
                }, e.$11 = function() {
                    e.$2("next"), e.setState({
                        parentalConsentEntered: !0
                    })
                }, e.$12 = function(t) {
                    t.preventDefault(), e.state.ageBucket === o("PolarisConsentTypes").ConsentAgeBuckets.UNDER_13 && b.includes(e.props.screenKey) && !e.props.isNewUserFlow ? (e.$2("next", {
                        age_selection: r("nullthrows")(e.state.ageBucket)
                    }), e.setState({
                        showAgeUnderageConfirm: !0
                    })) : e.$13()
                }, e.$13 = function() {
                    var t = {};
                    C.includes(e.props.screenKey) && (t[o("PolarisConsentTypes").ConsentKeys.TOS_CONSENT_KEY] = o("PolarisConsentTypes").ConsentStates.CONSENTED), e.props.screenKey !== o("PolarisConsentTypes").ConsentScreenKeys.TOS && (t[o("PolarisConsentTypes").ConsentKeys.AGE_CONSENT_KEY] = e.state.ageBucket === o("PolarisConsentTypes").ConsentAgeBuckets.ABOVE_18 ? o("PolarisConsentTypes").ConsentStates.CONSENTED : e.state.ageBucket === o("PolarisConsentTypes").ConsentAgeBuckets.UNDER_13 ? o("PolarisConsentTypes").ConsentStates.BLOCKING : o("PolarisConsentTypes").ConsentStates.WITHDRAWN), e.props.onUpdateConsent(t), e.$2("next", {
                        age_selection: e.state.ageBucket
                    }), e.setState({
                        showAgeUnderageConfirm: !1
                    })
                }, e.$14 = function() {
                    e.$2("cancel", {
                        age_selection: r("nullthrows")(e.state.ageBucket)
                    }), e.setState({
                        showAgeUnderageConfirm: !1
                    })
                }, e.$15 = function() {
                    var t;
                    e.$2("next"), e.props.onUpdateConsent((t = {}, t[o("PolarisConsentTypes").ConsentKeys.EXISTING_USER_CONSENT_KEY] = o("PolarisConsentTypes").ConsentStates.CONSENTED, t))
                }, e.$16 = function(t) {
                    t.preventDefault();
                    var n = new Date,
                        a = new Date(n.getFullYear() - o("PolarisConsentConstants").MIN_INSTAGRAM_AGE, n.getMonth(), n.getDate()),
                        i = o("PolarisDateHelpers").dateTypeToDate(r("nullthrows")(e.props.dob.value)),
                        l = o("PolarisDateHelpers").dateTypeToIsoStringForLogging(r("nullthrows")(e.props.dob.value));
                    i >= a && e.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.DOB && !e.props.isNewUserFlow ? (e.$2("next", {
                        age_selection: l
                    }), e.setState({
                        showDobUnderageConfirm: !0
                    })) : e.$17()
                }, e.$17 = function(t) {
                    t && t.preventDefault(), e.props.dob.value || u(0, 63795);
                    var n = o("PolarisDateHelpers").dateTypeToIsoStringForLogging(e.props.dob.value);
                    e.setState({
                        showDobUnderageConfirm: !1
                    }), e.$2("next", {
                        age_selection: n
                    }), e.props.onUpdateDob(r("nullthrows")(e.props.dob.value))
                }, e.$18 = function() {
                    e.props.dob.value || u(0, 63795);
                    var t = o("PolarisDateHelpers").dateTypeToIsoStringForLogging(e.props.dob.value);
                    e.$2("cancel", {
                        age_selection: t
                    }), e.setState({
                        showDobUnderageConfirm: !1
                    })
                }, e.$19 = function() {
                    e.$2("next"), e.props.email.value != null || u(0, 63796), e.props.onSendParentalConsentEmail(e.props.email.value)
                }, e.$20 = function() {
                    e.$2("link_click", {
                        click_point: o("PolarisExternalRoutes").NEW_LEGAL_TERMS_PATH
                    })
                }, e.$21 = function() {
                    e.$2("link_click", {
                        click_point: o("PolarisExternalRoutes").INSTAGRAM_PRIVACY_POLICY_PATH
                    })
                }, e.$22 = function() {
                    var t, n = (t = e.props.redirectUrl) != null ? t : "/";
                    e.onClose(), o("PolarisNavigationUtils").openURLWithFullPageReload(n)
                }, e.$31 = function() {
                    e.$2("skip"), e.props.onSkipParentalConsent()
                }, babelHelpers.assertThisInitialized(e) || babelHelpers.assertThisInitialized(e)
            }
            babelHelpers.inheritsLoose(n, t);
            var a = n.prototype;
            return a.componentDidUpdate = function(t, n) {
                (this.props.screenKey && t.screenKey !== this.props.screenKey || this.state.parentalConsentEntered !== n.parentalConsentEntered) && o("PolarisConsentLogger").logConsentView(babelHelpers.extends({}, p(this.props), {
                    stage: this.$1()
                }))
            }, a.$1 = function() {
                return this.state.showDobUnderageConfirm ? "dob_dialog" : this.state.showAgeUnderageConfirm ? "age_dialog" : this.state.showCloseConfirm ? "dismiss_dialog" : this.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.PARENTAL_CONSENT ? this.state.parentalConsentEntered ? "parental_contact" : "parental_approval" : this.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.UNDER_13 ? "underage" : this.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.ALREADY_FINISHED ? o("PolarisConsentTypes").ConsentScreenKeys.FINISHED : r("nullthrows")(this.props.screenKey)
            }, a.$2 = function(t, n) {
                var e = this.$1(),
                    r = {};
                (n == null ? void 0 : n.age_selection) != null && (r.age_selection = n.age_selection), (n == null ? void 0 : n.click_point) != null && (r.click_point = n.click_point), o("PolarisConsentLogger").logConsentAction(babelHelpers.extends({}, p(this.props), {
                    action: t,
                    stage: e
                }, r))
            }, a.$23 = function() {
                var t = r("nullthrows")(this.props.consents[o("PolarisConsentTypes").ConsentKeys.TOS_CONSENT_KEY]),
                    n = t.optional_paragraphs,
                    a = t.paragraphs,
                    i = babelHelpers.objectWithoutPropertiesLoose(t, e),
                    l = [].concat(a);
                return this.state.ageBucket && this.state.ageBucket !== o("PolarisConsentTypes").ConsentAgeBuckets.ABOVE_18 && n && n.length > 0 && l.splice(1, 0, n[0]), m.jsxs("div", {
                    children: [m.jsx(g, babelHelpers.extends({
                        paragraphs: l
                    }, i)), this.props.tosVersion === o("PolarisConsentTypes").TosVersion.EU ? m.jsx("div", {
                        className: "_aa6r",
                        children: m.jsx(r("PolarisExternalLink.react"), {
                            href: o("PolarisExternalRoutes").NEW_LEGAL_TERMS_PATH,
                            onClick: this.$20,
                            children: o("PolarisConsentStrings.react").TERMS_LINK_TEXT
                        })
                    }) : m.jsx("div", {
                        className: "_aa6s",
                        children: m.jsx(o("PolarisConsentStrings.react").RowTermsPrivacyPolicyLinkTextFixed, {
                            linkClassName: "_aa6t"
                        })
                    })]
                })
            }, a.$24 = function() {
                return m.jsxs("div", {
                    id: y,
                    children: [m.jsx(g, babelHelpers.extends({}, this.props.consents[o("PolarisConsentTypes").ConsentKeys.AGE_CONSENT_KEY])), m.jsxs(r("IGDSRadioButtonGroup.react"), {
                        name: "ageRadio",
                        onChange: this.$7,
                        selectedValue: this.state.ageBucket,
                        children: [m.jsx(r("IGDSRadioButton.react"), {
                            label: o("PolarisConsentStrings.react").DOB_ABOVE_18_RADIO_OPTION,
                            value: o("PolarisConsentTypes").ConsentAgeBuckets.ABOVE_18
                        }), m.jsx(r("IGDSRadioButton.react"), {
                            label: o("PolarisConsentStrings.react").DOB_UNDER_18_RADIO_OPTION,
                            value: o("PolarisConsentTypes").ConsentAgeBuckets.UNDER_18
                        })]
                    })]
                })
            }, a.$25 = function() {
                var e;
                return m.jsxs("div", {
                    id: y,
                    children: [m.jsx(g, babelHelpers.extends({}, this.props.consents[(e = o("PolarisConsentTypes")).ConsentKeys.AGE_CONSENT_KEY])), m.jsxs(r("IGDSRadioButtonGroup.react"), {
                        name: "ageRadio",
                        onChange: this.$7,
                        selectedValue: this.state.ageBucket,
                        children: [m.jsx(r("IGDSRadioButton.react"), {
                            label: o("PolarisConsentStrings.react").DOB_ABOVE_18_RADIO_OPTION,
                            value: e.ConsentAgeBuckets.ABOVE_18
                        }), m.jsx(r("IGDSRadioButton.react"), {
                            label: o("PolarisConsentStrings.react").DOB_13_18_RADIO_OPTION,
                            value: e.ConsentAgeBuckets.TEEN_13_18
                        }), m.jsx(r("IGDSRadioButton.react"), {
                            label: o("PolarisConsentStrings.react").DOB_UNDER_13_RADIO_OPTION,
                            value: e.ConsentAgeBuckets.UNDER_13
                        })]
                    })]
                })
            }, a.$26 = function() {
                return m.jsxs(m.Fragment, {
                    children: [m.jsxs("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x1iyjqo2 xs83m0k xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xw2csxc x1odjw0f x1p5oq8j xv54qhq xwxc41k xf7dkkf x1n2onr6 x11njtxf",
                        children: [m.jsx(g, babelHelpers.extends({}, this.props.consents[o("PolarisConsentTypes").ConsentKeys.EXISTING_USER_CONSENT_KEY], {
                            bodyWrapperClass: "_aa6v"
                        })), m.jsx("div", {
                            className: "_aa6r",
                            children: m.jsx(r("PolarisExternalLink.react"), {
                                href: o("PolarisExternalRoutes").INSTAGRAM_PRIVACY_POLICY_PATH,
                                onClick: this.$21,
                                children: o("PolarisConsentStrings.react").PRIVACY_POLICY_LINK_TEXT
                            })
                        })]
                    }), m.jsx("div", {
                        className: "_aa6w",
                        children: m.jsx(f, {
                            buttonText: this.props.primaryButtonText,
                            disabled: this.props.isUpdating,
                            onClick: this.$15
                        })
                    })]
                })
            }, a.$27 = function() {
                var e = this.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.TOS_AND_TWO_AGE_BUTTON,
                    t = this.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.TOS_AND_THREE_AGE_BUTTON,
                    n = !(e || t) || !!this.state.ageBucket,
                    r = o("PolarisConsentStrings.react").OtherOptionsFooter,
                    a = o("PolarisConsentStrings.react").SelectYourAgeFooter;
                return m.jsxs(m.Fragment, {
                    children: [m.jsxs("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x1iyjqo2 xs83m0k xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xw2csxc x1odjw0f x1p5oq8j xv54qhq xwxc41k xf7dkkf x1n2onr6 x11njtxf",
                        children: [e && this.$24(), t && this.$25(), (e || t) && m.jsx("hr", {
                            className: "_aa6x"
                        }), this.$23()]
                    }), m.jsxs("div", {
                        className: "_aa6w",
                        children: [m.jsx(f, {
                            buttonText: this.props.primaryButtonText,
                            disabled: this.props.isUpdating || !n,
                            onClick: this.$12
                        }), m.jsx("span", {
                            className: "_aa6y",
                            children: n ? m.jsx(r, {
                                linkClassName: "_aa6z",
                                otherOptionsClick: this.$8
                            }) : m.jsx(a, {
                                ageAnchorLink: "#" + y,
                                linkClassName: "_aa6z",
                                otherOptionsClick: this.$8
                            })
                        })]
                    })]
                })
            }, a.$28 = function() {
                var e = this.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.AGE_CONSENT_TWO_BUTTON,
                    t = this.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.AGE_CONSENT_THREE_BUTTON;
                return m.jsxs(m.Fragment, {
                    children: [m.jsxs("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x1iyjqo2 xs83m0k xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xw2csxc x1odjw0f x1p5oq8j xv54qhq xwxc41k xf7dkkf x1n2onr6 x11njtxf",
                        children: [e && this.$24(), t && this.$25()]
                    }), m.jsx("div", {
                        className: "_aa6w",
                        children: m.jsx(f, {
                            buttonText: this.props.primaryButtonText,
                            disabled: this.props.isUpdating || !this.state.ageBucket,
                            onClick: this.$12
                        })
                    })]
                })
            }, a.$29 = function() {
                var e = this.props.dob.dirty ? "" : this.props.dob.errorMessage;
                return this.props.dob || u(0, 63795), m.jsxs(m.Fragment, {
                    children: [m.jsxs("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x1iyjqo2 xs83m0k xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xw2csxc x1odjw0f x1p5oq8j xv54qhq xwxc41k xf7dkkf x1n2onr6 x11njtxf",
                        children: [m.jsx(g, babelHelpers.extends({}, this.props.consents[o("PolarisConsentTypes").ConsentKeys.DOB_CONSENT_KEY])), m.jsx("div", {
                            className: "x78zum5 xdt5ytf",
                            children: m.jsx(r("PolarisDOBFieldSelect.react"), {
                                className: "x6s0dn4 x78zum5 xqui205 x1ys307a x1hq5gj4 xyqm7xq",
                                date: r("nullthrows")(this.props.dob.value),
                                errorMessage: e,
                                onDateChange: this.$5
                            })
                        })]
                    }), m.jsx("div", {
                        className: "_aa6w",
                        children: m.jsx(f, {
                            buttonText: this.props.primaryButtonText,
                            disabled: this.props.isUpdating,
                            onClick: this.$16
                        })
                    })]
                })
            }, a.$30 = function() {
                var e = this.props,
                    t = e.isBlockedFromCreatingAccount,
                    n = e.isNewUserFlow,
                    a = e.screenKey;
                switch (!0) {
                    case (t || a === o("PolarisConsentTypes").ConsentScreenKeys.UNDER_13):
                        return o("PolarisConsentStrings.react").NEW_USER_UNDER_13_TITLE;
                    case n:
                        return r("vulture")("ETM0w4Ob5VqxElT7MwPQ4hOLMZw="), o("PolarisConsentStrings.react").NEW_USER_DOB_HEADER;
                    case a === o("PolarisConsentTypes").ConsentScreenKeys.PARENTAL_CONSENT:
                        return o("PolarisConsentStrings.react").PARENTAL_CONSENT_MODAL_HEADER;
                    default:
                        return o("PolarisConsentStrings.react").MODAL_HEADER
                }
            }, a.$32 = function() {
                if (!this.state.parentalConsentEntered) return m.jsxs(m.Fragment, {
                    children: [m.jsx("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x1iyjqo2 xs83m0k xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xw2csxc x1odjw0f x1p5oq8j xv54qhq xwxc41k xf7dkkf x1n2onr6 x11njtxf",
                        children: m.jsx(g, babelHelpers.extends({}, r("nullthrows")(this.props.consents[o("PolarisConsentTypes").ConsentKeys.PARENTAL_CONSENT_INTRO_KEY])))
                    }), m.jsxs("div", {
                        className: "_aa6w",
                        children: [m.jsx(f, {
                            buttonText: o("PolarisConsentStrings.react").GET_APPROVAL_BUTTON_SHORT_TEXT,
                            disabled: !1,
                            onClick: this.$11
                        }), m.jsx(f, {
                            buttonText: o("PolarisConsentStrings.react").SKIP_PARENTAL_CONSENT_BUTTON_TEXT,
                            disabled: !1,
                            onClick: this.$31
                        })]
                    })]
                });
                var e = this.props.email.dirty ? "" : this.props.email.errorMessage;
                return m.jsxs(m.Fragment, {
                    children: [m.jsxs("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x1iyjqo2 xs83m0k xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xw2csxc x1odjw0f x1p5oq8j xv54qhq xwxc41k xf7dkkf x1n2onr6 x11njtxf",
                        children: [m.jsx(g, babelHelpers.extends({}, r("nullthrows")(this.props.consents[o("PolarisConsentTypes").ConsentKeys.PARENTAL_CONSENT_EMAIL_KEY]))), m.jsx(r("PolarisSlimTextInput.react"), {
                            "aria-describedby": o("PolarisAuthStrings").EMAIL,
                            "aria-label": o("PolarisAuthStrings").EMAIL,
                            "aria-required": "true",
                            autoCapitalize: "off",
                            autoCorrect: "off",
                            errorMessage: e,
                            hasError: !!e,
                            name: "email",
                            onChange: this.$6,
                            placeholder: o("PolarisAuthStrings").EMAIL,
                            showInlineError: !0,
                            value: this.props.email.value
                        })]
                    }), m.jsx("div", {
                        className: "_aa6w",
                        children: m.jsx(f, {
                            buttonText: o("PolarisConsentStrings.react").PARENTAL_CONSENT_SEND_BUTTON_TEXT,
                            disabled: this.props.isUpdating || r("isStringNullOrEmpty")(this.props.email.value) || !!e,
                            onClick: this.$19
                        })
                    })]
                })
            }, a.$33 = function() {
                return m.jsxs(m.Fragment, {
                    children: [m.jsx(r("IGDSBox.react"), {
                        alignItems: "center",
                        marginBottom: 10,
                        marginTop: 10,
                        position: "relative",
                        children: m.jsx(r("IGDSLockOutline96Icon.react"), {
                            alt: o("PolarisConsentStrings.react").BLOCK_UNDER_13_TITLE,
                            size: 96
                        })
                    }), m.jsx("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 x1r8uery xdt5ytf x1iyjqo2 xs83m0k xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x2b8uid x11njtxf",
                        children: m.jsx(_, {
                            style: "paragraph",
                            text: o("PolarisConsentStrings.react").NEW_USER_UNDER_13_BODY
                        })
                    }), m.jsx("div", {
                        className: "_aa6w",
                        children: m.jsx(f, {
                            buttonText: o("PolarisConsentStrings.react").NEW_USER_UNDER_13_CONFIRMATION,
                            disabled: !1,
                            onClick: this.onClose
                        })
                    })]
                })
            }, a.$34 = function() {
                return m.jsxs(m.Fragment, {
                    children: [m.jsx(r("IGDSBox.react"), {
                        alignItems: "center",
                        marginBottom: 10,
                        marginTop: 10,
                        children: m.jsx(r("IGDSCircleCheckPanoOutlineIcon.react"), {
                            alt: "",
                            size: 62
                        })
                    }), m.jsxs("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x1iyjqo2 xs83m0k xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xw2csxc x1odjw0f x1p5oq8j xv54qhq xwxc41k xf7dkkf x1n2onr6 x11njtxf",
                        children: [m.jsx("header", {
                            className: "_aa6p",
                            children: o("PolarisConsentStrings.react").NOTIFICATION_DONE_HEADLINE
                        }), m.jsx("div", {
                            className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 x1r8uery xdt5ytf x1iyjqo2 xs83m0k xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x2b8uid x11njtxf",
                            children: m.jsx("div", {
                                className: "_aa6s",
                                children: m.jsx(o("PolarisConsentStrings.react").NotificationDoneBodyWithLinks, {
                                    linkClassName: "_aa6t"
                                })
                            })
                        }), m.jsx(r("IGDSBox.react"), {
                            marginTop: 4,
                            position: "relative",
                            children: m.jsx("div", {
                                className: "_aa6w",
                                children: m.jsx(f, {
                                    buttonText: o("PolarisConsentStrings.react").CONSENT_FINISHED_SCREEN_BUTTON_TEXT,
                                    disabled: !1,
                                    onClick: this.$22
                                })
                            })
                        })]
                    })]
                })
            }, a.renderConsents = function() {
                if (this.props.isBlockedFromCreatingAccount) return this.$33();
                switch (this.props.screenKey) {
                    case o("PolarisConsentTypes").ConsentScreenKeys.QP_INTRO:
                        return this.$26();
                    case o("PolarisConsentTypes").ConsentScreenKeys.TOS:
                    case o("PolarisConsentTypes").ConsentScreenKeys.TOS_AND_TWO_AGE_BUTTON:
                    case o("PolarisConsentTypes").ConsentScreenKeys.TOS_AND_THREE_AGE_BUTTON:
                        return this.$27();
                    case o("PolarisConsentTypes").ConsentScreenKeys.AGE_CONSENT_TWO_BUTTON:
                    case o("PolarisConsentTypes").ConsentScreenKeys.AGE_CONSENT_THREE_BUTTON:
                        return r("vulture")("UMNkQbZg8055po620OoPANRSsPw="), this.$28();
                    case o("PolarisConsentTypes").ConsentScreenKeys.DOB:
                        return this.$29();
                    case o("PolarisConsentTypes").ConsentScreenKeys.PARENTAL_CONSENT:
                        return this.$32();
                    case o("PolarisConsentTypes").ConsentScreenKeys.UNDER_13:
                        return this.$33();
                    case o("PolarisConsentTypes").ConsentScreenKeys.FINISHED:
                    case o("PolarisConsentTypes").ConsentScreenKeys.ALREADY_FINISHED:
                        return this.$34();
                    default:
                        return r("FBLogger")("ig_web").mustfix("Should not show ConsentModal with unexpected key " + String(this.props.screenKey)), m.jsx("div", {
                            children: o("PolarisConsentStrings.react").CONSENTS_FINISHED_TEXT
                        })
                }
            }, a.render = function() {
                if (!this.props.isModalOpen) return null;
                var e = this.state.showCloseConfirm,
                    t = this.props.screenKey === o("PolarisConsentTypes").ConsentScreenKeys.DOB && this.state.showDobUnderageConfirm,
                    n = b.includes(this.props.screenKey) && this.state.showAgeUnderageConfirm,
                    a = C.includes(this.props.screenKey) && this.state.showOtherOptionsMenu,
                    i = t || a ? "_aa71" : "_aa72",
                    l = this.props.hideExitButton !== !0 || this.props.isLoading;
                o("PolarisUA").isMobile() && document.body != null && (document.body.style.overflow = "hidden");
                var s = this.$30();
                return m.jsxs(m.Fragment, {
                    children: [m.jsxs(r("IGCoreModal.react"), {
                        "aria-label": s,
                        size: o("PolarisUA").isMobile() ? "large" : "default",
                        children: [m.jsx(r("PolarisIGCoreModalHeader.react"), {
                            onClose: l ? this.$3 : void 0,
                            children: s
                        }), this.props.isLoading ? m.jsx(r("IGDSBox.react"), {
                            padding: 5,
                            position: "relative",
                            children: m.jsx(r("IGDSSpinner.react"), {
                                position: "absolute",
                                size: "medium"
                            })
                        }) : this.renderConsents()]
                    }), e && m.jsx(r("PolarisConfirmDialog.react"), {
                        body: this.props.isNewUserFlow ? o("PolarisConsentStrings.react").CLOSE_CONFIRM_BODY_NEW_USER : o("PolarisConsentStrings.react").CLOSE_CONFIRM_BODY,
                        cancelLabel: o("PolarisConsentStrings.react").CLOSE_CONFIRM_LEAVE,
                        className: i,
                        confirmLabel: this.props.isNewUserFlow ? o("PolarisConsentStrings.react").CLOSE_CONFIRM_GO_BACK : o("PolarisConsentStrings.react").CLOSE_CONFIRM_KEEP_REVIEWING,
                        onClose: this.onClose,
                        onConfirm: this.$4,
                        onModalClose: r("emptyFunction"),
                        title: o("PolarisConsentStrings.react").CLOSE_CONFIRM_TITLE
                    }), t && m.jsx(r("PolarisConfirmDialog.react"), {
                        body: o("PolarisConsentStrings.react").dobConfirmAgeText(o("PolarisDateHelpers").getAgeWithOneDayLeeway(r("nullthrows")(this.props.dob.value))),
                        cancelLabel: o("PolarisConsentStrings.react").DOB_CANCEL_AGE_BUTTON_TEXT,
                        className: i,
                        confirmLabel: o("PolarisConsentStrings.react").DOB_CONFIRM_AGE_BUTTON_TEXT,
                        onClose: this.$18,
                        onConfirm: this.$17,
                        title: o("PolarisConsentStrings.react").DOB_CONFIRM_AGE
                    }), n && m.jsx(r("PolarisConfirmDialog.react"), {
                        body: o("PolarisConsentStrings.react").UNDER_13_CONFIRM_TEXT,
                        cancelLabel: o("PolarisConsentStrings.react").DOB_CANCEL_BUTTON_TEXT,
                        className: i,
                        confirmLabel: o("PolarisConsentStrings.react").DOB_CONFIRM_BUTTON_TEXT,
                        onClose: this.$14,
                        onConfirm: this.$13,
                        title: o("PolarisConsentStrings.react").UNDER_13_CONFIRM_HEADER
                    }), a && m.jsx(h, {
                        handleOpenHelpCenter: this.$10,
                        handleOtherOptionsExit: this.$9
                    })]
                })
            }, n
        })(m.Component);

    function S(e) {
        var t, n, r = !o("PolarisIsLoggedIn").isLoggedIn(),
            a = r && o("PolarisAgeCollectionHelpers").isAgeBlockedFromSignup(),
            i = e == null || (t = e.consent) == null ? void 0 : t.dob,
            l = e == null || (n = e.consent) == null || (n = n.dob) == null ? void 0 : n.value,
            s = e.consent,
            u = s.screenKey,
            d = babelHelpers.objectWithoutPropertiesLoose(s, c);
        return babelHelpers.extends({}, d, {
            dob: babelHelpers.extends({}, i, {
                value: l === null ? o("PolarisConsentConstants").getInitialDate(o("PolarisConsentConstants").DEFAULT_DATE_YEAR_OFFSET) : l
            }),
            isBlockedFromCreatingAccount: a,
            isNewUserFlow: r,
            screenKey: u
        })
    }

    function R(e) {
        return {
            onCloseModal: function() {
                e(o("PolarisConsentActions").closeConsentModal())
            },
            onDobFieldChange: function(n) {
                e(o("PolarisConsentActions").dobFieldChange(n))
            },
            onEmailFieldChange: function(n) {
                e(o("PolarisConsentActions").parentEmailFieldChange(n))
            },
            onSendParentalConsentEmail: function(n) {
                e(o("PolarisConsentActions").sendParentalConsentEmail(n))
            },
            onSkipParentalConsent: function() {
                e(o("PolarisConsentActions").skipParentalConsent())
            },
            onUpdateConsent: function(n) {
                e(o("PolarisConsentActions").updateConsent(n))
            },
            onUpdateDob: function(n) {
                e(o("PolarisConsentActions").updateConsentDob(n))
            }
        }
    }
    var L = o("PolarisReactRedux.react").connect(S, R)(v);
    l.default = L
}), 98)