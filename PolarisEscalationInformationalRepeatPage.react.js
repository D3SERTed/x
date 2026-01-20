__d("PolarisEscalationInformationalRepeatPage.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisChallengeStrings", "PolarisDeletedContentIcon.react", "PolarisEscalationChallengeConstants", "PolarisEscalationDeletedImage.react", "PolarisIGCoreText", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisResponsibleContent.react", "PolarisUA", "nullthrows", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "escalationInformationalRepeatPage",
        d = s._( /*BTDS*/ "Account Warning"),
        m = {
            ACKNOWLEDGE: "0"
        },
        p = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.$1 = function() {
                    t.props.onProceedChallenge(t.props.forwardUrl, t.props.step, {
                        choice: m.ACKNOWLEDGE
                    })
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.$2 = function() {
                return this.props.strikeLevel === o("PolarisEscalationChallengeConstants").STRIKE_LEVEL.MEDIUM ? o("PolarisEscalationChallengeConstants").ESCALATION_INFORMATION_REPEAT_PAGE_HEADER_LESS_THAN_THRESHOLD : o("PolarisEscalationChallengeConstants").ESCALATION_INFORMATION_REPEAT_PAGE_HEADER_HEADER_LARGER_THAN_THRESHOLD
            }, n.$3 = function() {
                return this.props.strikeLevel === o("PolarisEscalationChallengeConstants").STRIKE_LEVEL.MEDIUM ? o("PolarisEscalationChallengeConstants").ESCALATION_INFORMATION_REPEAT_PAGE_BODY_LESS_THAN_THRESHOLD_GAIN_FRAMING : o("PolarisEscalationChallengeConstants").ESCALATION_INFORMATION_REPEAT_PAGE_BODY_LARGER_THAN_THRESHOLD_GAIN_FRAMING
            }, n.$4 = function() {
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
                            label: o("PolarisChallengeStrings").OK,
                            onClick: this.$1,
                            size: "large"
                        })
                    })
                })
            }, n.render = function() {
                var e, t = this.props.responsibleContents.map(function(e) {
                    var t = o("PolarisResponsibleContent.react").getContentRemovalInfo(e.content_type, e.violation_text),
                        n = o("PolarisResponsibleContent.react").getPostedTime(e.content_type, e.taken_at, e.violation_type),
                        r = e.deleted_content_preview,
                        a = e.comment_text ? o("PolarisResponsibleContent.react").getCommentDisplayText(e.comment_text) : null;
                    return {
                        comment_text: a,
                        content_type: e.content_type,
                        deleted_reason: t,
                        thumbnail: r,
                        timestamp: n
                    }
                });
                return u.jsxs(r("PolarisChallengeShell.react"), {
                    customizedButton: this.$4(),
                    headerText: d,
                    hideLanguageSwitcher: !0,
                    hideSwitchAccountsButton: !0,
                    step: this.props.step,
                    children: [u.jsx(r("PolarisPageMetadata.react"), {
                        id: c,
                        title: d
                    }), u.jsxs(e = r("IGDSBox.react"), {
                        direction: "column",
                        flex: "grow",
                        marginBottom: 4,
                        position: "relative",
                        children: [u.jsx(e, {
                            marginEnd: 4,
                            marginStart: 4,
                            marginTop: 4,
                            position: "relative",
                            children: u.jsx(r("PolarisIGCoreText").Headline2, {
                                textAlign: "center",
                                children: this.$2()
                            })
                        }), u.jsx(e, {
                            marginEnd: 4,
                            marginStart: 4,
                            paddingY: 4,
                            position: "relative",
                            children: u.jsx(r("PolarisIGCoreText"), {
                                color: "ig-secondary-text",
                                textAlign: "center",
                                children: this.$3()
                            })
                        }), u.jsx(e, {
                            paddingY: 4,
                            position: "relative",
                            children: t.slice(0, o("PolarisEscalationChallengeConstants").ESCALATION_REPEAT_PAGE_LIST_VIEW_LIMIT).map(function(e, t) {
                                var n;
                                return u.jsxs(n = r("IGDSBox.react"), {
                                    alignItems: "start",
                                    direction: "row",
                                    display: "flex",
                                    justifyContent: "between",
                                    marginEnd: 4,
                                    marginStart: 4,
                                    paddingX: 2,
                                    position: "relative",
                                    children: [u.jsx(n, {
                                        alignContent: "start",
                                        flex: "none",
                                        paddingY: 2,
                                        position: "relative",
                                        children: u.jsx(r("PolarisDeletedContentIcon.react"), {
                                            contentType: e.content_type
                                        })
                                    }), u.jsxs(n, {
                                        alignContent: "start",
                                        direction: "column",
                                        flex: "grow",
                                        justifyContent: "start",
                                        paddingX: 2,
                                        paddingY: 2,
                                        position: "relative",
                                        children: [u.jsx(n, {
                                            marginBottom: 2,
                                            marginStart: 2,
                                            position: "relative",
                                            children: u.jsx(r("PolarisIGCoreText"), {
                                                textAlign: "left",
                                                children: e.deleted_reason
                                            })
                                        }), e.comment_text != null && u.jsx(r("IGDSBox.react"), {
                                            marginBottom: 1,
                                            marginStart: 2,
                                            marginTop: 1,
                                            position: "relative",
                                            children: u.jsx(r("PolarisIGCoreText").Body, {
                                                color: "ig-secondary-text",
                                                textAlign: "left",
                                                children: e.comment_text
                                            })
                                        }), u.jsx(r("IGDSBox.react"), {
                                            marginBottom: 2,
                                            marginStart: 2,
                                            marginTop: 2,
                                            position: "relative",
                                            children: u.jsx(r("PolarisIGCoreText").Body2, {
                                                color: "ig-secondary-text",
                                                textAlign: "left",
                                                children: e.timestamp
                                            })
                                        })]
                                    }), e.thumbnail && u.jsx(r("IGDSBox.react"), {
                                        alignContent: "end",
                                        flex: "none",
                                        marginStart: "auto",
                                        paddingY: 2,
                                        position: "relative",
                                        right: !0,
                                        children: u.jsx(r("PolarisEscalationDeletedImage.react"), {
                                            contentType: e.content_type,
                                            src: e.thumbnail
                                        })
                                    })]
                                }, t)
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
            }, t
        })(u.Component);

    function _(e) {
        var t, n, o = e.challenge.challenge;
        return {
            errors: o == null ? void 0 : o.errors,
            forwardUrl: r("nullthrows")(o == null || (t = o.navigation) == null ? void 0 : t.forward),
            requestInFlight: !!(e != null && (n = e.challenge) != null && n.requestInFlight),
            responsibleContents: r("nullthrows")(o == null ? void 0 : o.fields.responsible_contents),
            step: r("nullthrows")(o == null ? void 0 : o.challengeType),
            strikeLevel: Number(o == null ? void 0 : o.fields.strike_level)
        }
    }
    var f = o("PolarisReactRedux.react").connect(_, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(p);
    l.default = f
}), 226)