__d("PolarisEscalationAppealPage.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "PolarisAssetManagerGlyphMapping", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisEscalationChallengeConstants", "PolarisEscalationPageGuidelineHelpers.react", "PolarisIGCoreIconButton.react", "PolarisIGCoreText", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisUA", "nullthrows", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "escalationAppealPage",
        d = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                    showCommunityGuideline: !1
                }, t.$2 = function() {
                    t.props.onProceedChallenge(t.props.forwardUrl, t.props.step, {})
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.$1 = function() {
                this.setState(function(e) {
                    return {
                        showCommunityGuideline: !e.showCommunityGuideline
                    }
                })
            }, n.$3 = function() {
                return this.props.violationType === o("PolarisEscalationChallengeConstants").SPAM_VIOLATION_TYPE ? o("PolarisEscalationChallengeConstants").APPEAL_PAGE_FEEDBACK_HEADER_TEXT : this.props.takedownType === o("PolarisEscalationChallengeConstants").TAKEDOWN_TYPE.COMMENT ? o("PolarisEscalationChallengeConstants").MESSAGE_FOR_COMMENT_REVIEW_REQUEST : o("PolarisEscalationChallengeConstants").MESSAGE_FOR_MEDIA_REVIEW_REQUEST
            }, n.$4 = function() {
                var e = this.props.violationType === o("PolarisEscalationChallengeConstants").SPAM_VIOLATION_TYPE ? o("PolarisEscalationChallengeConstants").APPEAL_PAGE_FEEDBACK_BUTTON_TEXT : o("PolarisEscalationChallengeConstants").FORM_BUTTON_APPEAL;
                return u.jsx(r("IGDSBox.react"), {
                    position: "relative",
                    width: "100%",
                    children: u.jsx(r("IGDSBox.react"), {
                        margin: 4,
                        position: "relative",
                        children: u.jsx(r("IGDSButton.react"), {
                            display: "block",
                            isDisabled: this.props.requestInFlight,
                            isLoading: this.props.requestInFlight,
                            label: e,
                            onClick: this.$2,
                            size: "large"
                        })
                    })
                })
            }, n.$5 = function() {
                var e = this;
                return u.jsxs(r("PolarisChallengeShell.react"), {
                    customizedButton: this.$4(),
                    hideLanguageSwitcher: !0,
                    hideSwitchAccountsButton: !0,
                    step: this.props.step,
                    children: [u.jsx(r("PolarisPageMetadata.react"), {
                        id: c,
                        title: this.props.violationType === o("PolarisEscalationChallengeConstants").SPAM_VIOLATION_TYPE ? o("PolarisEscalationChallengeConstants").APPEAL_PAGE_FEEDBACK_TITLE_TEXT : o("PolarisEscalationChallengeConstants").PAGE_TITLE
                    }), u.jsxs(r("IGDSBox.react"), {
                        direction: "column",
                        flex: "grow",
                        marginBottom: 4,
                        position: "relative",
                        children: [u.jsx(r("IGDSBox.react"), {
                            marginEnd: 4,
                            marginStart: 4,
                            marginTop: 4,
                            position: "relative",
                            children: u.jsx(r("PolarisIGCoreText").Headline2, {
                                textAlign: "center",
                                children: this.props.violationType === o("PolarisEscalationChallengeConstants").SPAM_VIOLATION_TYPE ? o("PolarisEscalationChallengeConstants").APPEAL_PAGE_FEEDBACK_TITLE_TEXT : o("PolarisEscalationChallengeConstants").REQUEST_REVIEW_MESSAGE_HEADER
                            })
                        }), u.jsx(r("IGDSBox.react"), {
                            marginEnd: 4,
                            marginStart: 4,
                            paddingY: 4,
                            position: "relative",
                            children: u.jsx(r("PolarisIGCoreText"), {
                                color: "ig-secondary-text",
                                textAlign: "center",
                                children: this.$3()
                            })
                        }), u.jsxs(r("IGDSBox.react"), {
                            alignItems: "start",
                            direction: "row",
                            display: "flex",
                            justifyContent: "start",
                            marginEnd: 4,
                            marginStart: 4,
                            position: "relative",
                            children: [u.jsx(r("IGDSBox.react"), {
                                alignContent: "start",
                                flex: "shrink",
                                paddingY: 4,
                                position: "relative",
                                children: u.jsx(r("PolarisIGCoreText").Section, {
                                    textAlign: "left",
                                    children: this.props.communityGuidelinesHeader
                                })
                            }), u.jsx(r("IGDSBox.react"), {
                                alignItems: "end",
                                flex: "grow",
                                position: "relative",
                                right: !0,
                                children: u.jsx(r("PolarisIGCoreIconButton.react"), {
                                    alt: s._( /*BTDS*/ "Community Standards"),
                                    icon: this.state.showCommunityGuideline ? o("PolarisAssetManagerGlyphMapping").ICONS.CHEVRON_UP_OUTLINE_24_GREY5 : o("PolarisAssetManagerGlyphMapping").ICONS.CHEVRON_DOWN_OUTLINE_24_GREY5,
                                    onClick: function() {
                                        e.$1()
                                    }
                                })
                            })]
                        }), u.jsx(r("IGDSBox.react"), {
                            marginBottom: 8,
                            marginEnd: 4,
                            marginStart: 4,
                            minHeight: 16,
                            position: "relative",
                            children: this.state.showCommunityGuideline && u.jsx(r("IGDSBox.react"), {
                                marginBottom: 4,
                                position: "relative",
                                children: o("PolarisEscalationPageGuidelineHelpers.react").renderCommunityGuidelines(this.props.communityGuidelinesBody, this.props.violationText || "")
                            })
                        }), this.props.errors && u.jsx(r("IGDSBox.react"), {
                            marginTop: 5,
                            position: "relative",
                            children: u.jsx(r("PolarisIGCoreText"), {
                                color: "ig-error-or-destructive",
                                children: this.props.errors[0]
                            })
                        }), o("PolarisUA").isMobile() && u.jsx(r("IGDSBox.react"), {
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
                            children: this.$4()
                        })]
                    })]
                })
            }, n.render = function() {
                return this.$5()
            }, t
        })(u.Component);

    function m(e) {
        var t, n, o = e.challenge.challenge,
            a = r("nullthrows")(o == null ? void 0 : o.fields);
        return {
            communityGuidelinesBody: r("nullthrows")(a == null ? void 0 : a.community_guideline_body),
            communityGuidelinesHeader: r("nullthrows")(a == null ? void 0 : a.community_guideline_header),
            errors: o == null ? void 0 : o.errors,
            forwardUrl: r("nullthrows")(o == null || (t = o.navigation) == null ? void 0 : t.forward),
            requestInFlight: !!(e != null && (n = e.challenge) != null && n.requestInFlight),
            step: r("nullthrows")(o == null ? void 0 : o.challengeType),
            takedownType: a == null ? void 0 : a.takedown_type,
            violationText: a == null ? void 0 : a.violation_text,
            violationType: a == null ? void 0 : a.violation_type
        }
    }
    var p = o("PolarisReactRedux.react").connect(m, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(d);
    l.default = p
}), 226)