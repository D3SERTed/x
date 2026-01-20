__d("PolarisIPViolationPage.react", ["ix", "IGCoreImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisContentChallengeConstants", "PolarisIPViolationChallengeConstants", "PolarisIPViolationReportView.react", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisUA", "nullthrows", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "ipViolationPage",
        d = {
            APPEAL: "2",
            NEXT: "1",
            OK: "0"
        };

    function m(e) {
        var t = o("react-compiler-runtime").c(4),
            n;
        return t[0] !== e.buttonText || t[1] !== e.inFlight || t[2] !== e.onClick ? (n = u.jsx(r("IGDSBox.react"), {
            position: "relative",
            width: "100%",
            children: u.jsx(r("IGDSBox.react"), {
                margin: 4,
                position: "relative",
                children: u.jsx(r("IGDSButton.react"), {
                    display: "block",
                    isDisabled: e.inFlight,
                    isLoading: e.inFlight,
                    label: e.buttonText,
                    onClick: e.onClick,
                    size: "large"
                })
            })
        }), t[0] = e.buttonText, t[1] = e.inFlight, t[2] = e.onClick, t[3] = n) : n = t[3], n
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(4),
            n;
        return t[0] !== e.buttonText || t[1] !== e.inFlight || t[2] !== e.onClick ? (n = u.jsx(r("IGDSBox.react"), {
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
            children: u.jsx(m, {
                buttonText: e.buttonText,
                inFlight: e.inFlight,
                onClick: e.onClick
            })
        }), t[0] = e.buttonText, t[1] = e.inFlight, t[2] = e.onClick, t[3] = n) : n = t[3], n
    }

    function _(e) {
        for (var t in e) {
            var n = parseInt(t, 10);
            if (e[n] === !0) return !0
        }
        return !1
    }

    function f(e) {
        var t = o("react-compiler-runtime").c(17),
            n;
        t[0] !== e.reportsAppealable ? (n = _(e.reportsAppealable), t[0] = e.reportsAppealable, t[1] = n) : n = t[1];
        var a = n,
            i;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (i = u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            margin: 4,
            position: "relative",
            children: u.jsx(r("IGCoreImage.react"), {
                alt: "alt",
                src: {
                    dark: s("162683"),
                    light: s("162682")
                }
            })
        }), t[2] = i) : i = t[2];
        var l;
        t[3] !== e.removalPageHeader ? (l = u.jsx(r("IGDSBox.react"), {
            marginEnd: 4,
            marginStart: 4,
            marginTop: 4,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextHeadline2, {
                textAlign: "center",
                children: e.removalPageHeader
            })
        }), t[3] = e.removalPageHeader, t[4] = l) : l = t[4];
        var c;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (c = u.jsx(r("IGDSBox.react"), {
            marginEnd: 4,
            marginStart: 4,
            paddingY: 4,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                color: "secondaryText",
                textAlign: "center",
                children: o("PolarisIPViolationChallengeConstants").REMOVAL_PAGE_BODY_HEADLINE_DSA
            })
        }), t[5] = c) : c = t[5];
        var d;
        t[6] !== a ? (d = a ? u.jsx(r("IGDSBox.react"), {
            marginEnd: 4,
            marginStart: 4,
            paddingY: 4,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                color: "secondaryText",
                size: "footnote",
                textAlign: "center",
                children: o("PolarisIPViolationChallengeConstants").DAYS_LEFT_TO_APPEAL
            })
        }) : null, t[6] = a, t[7] = d) : d = t[7];
        var m;
        t[8] !== e.hasMultipleReports ? (m = e.hasMultipleReports ? u.jsx(r("IGDSBox.react"), {
            marginEnd: 4,
            marginStart: 4,
            paddingY: 4,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                color: "secondaryText",
                textAlign: "center",
                children: o("PolarisIPViolationChallengeConstants").MULTI_REPORT_CALL_TO_ACTION_TEXT
            })
        }) : null, t[8] = e.hasMultipleReports, t[9] = m) : m = t[9];
        var p;
        t[10] !== e.errors ? (p = e.errors && u.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                color: "errorOrDestructive",
                children: e.errors[0]
            })
        }), t[10] = e.errors, t[11] = p) : p = t[11];
        var f;
        return t[12] !== l || t[13] !== d || t[14] !== m || t[15] !== p ? (f = u.jsxs(u.Fragment, {
            children: [i, l, c, d, m, p]
        }), t[12] = l, t[13] = d, t[14] = m, t[15] = p, t[16] = f) : f = t[16], f
    }
    var g = (function(e) {
        function t() {
            for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
            return t = e.call.apply(e, [this].concat(r)) || this, t.$1 = function() {
                t.props.onProceedChallenge(t.props.forwardUrl, t.props.step, {
                    choice: d.OK
                })
            }, t.$2 = function() {
                t.props.onProceedChallenge(t.props.forwardUrl, t.props.step, {
                    choice: d.NEXT
                })
            }, t.$3 = function(e) {
                t.props.onProceedChallenge(t.props.forwardUrl, t.props.step, {
                    choice: d.APPEAL,
                    report_id: e
                })
            }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.$4 = function() {
            switch (this.props.choice) {
                case d.NEXT:
                    return o("PolarisContentChallengeConstants").NEXT;
                case d.OK:
                default:
                    return o("PolarisContentChallengeConstants").OK
            }
        }, n.$5 = function() {
            switch (this.props.choice) {
                case d.NEXT:
                    return this.$2;
                case d.OK:
                default:
                    return this.$1
            }
        }, n.render = function() {
            var e = this.props.reportIds.length > 1,
                t = this.$4(),
                n = this.$5(),
                a = this.props,
                i = a.communityGuidelineBody,
                l = a.communityGuidelineFooter,
                s = a.communityGuidelineHeader,
                d = a.errors,
                _ = a.groupUsername,
                g = a.isGroupAdminViewingGroup,
                h = a.modeOfcontentDetectionTexts,
                y = a.modeOfcontentRemovalTexts,
                C = a.removalPageHeader,
                b = a.reportContexts,
                v = a.reportIds,
                S = a.reportsAppealable,
                R = a.reportTypes,
                L = a.requestInFlight,
                E = a.responsibleContents;
            return u.jsxs(r("PolarisChallengeShell.react"), {
                customizedButton: u.jsx(m, {
                    buttonText: t,
                    inFlight: L,
                    onClick: n
                }),
                hideLanguageSwitcher: !0,
                hideSwitchAccountsButton: !0,
                step: this.props.step,
                children: [u.jsx(r("PolarisPageMetadata.react"), {
                    id: c,
                    title: C
                }), u.jsxs(r("IGDSBox.react"), {
                    direction: "column",
                    flex: "grow",
                    marginBottom: 4,
                    position: "relative",
                    children: [u.jsx(f, {
                        containsGroupAdminViewingGroup: Object.values(g || {}).includes(!0),
                        errors: d,
                        hasMultipleReports: e,
                        removalPageHeader: C,
                        reportIds: v,
                        reportsAppealable: S
                    }), u.jsx(r("PolarisIPViolationReportView.react"), {
                        appealOnClick: this.$3,
                        communityGuidelineBody: i,
                        communityGuidelineFooter: l,
                        communityGuidelineHeader: s,
                        groupUsername: _,
                        isGroupAdminViewingGroup: g,
                        modeOfcontentDetectionTexts: h,
                        modeOfcontentRemovalTexts: y,
                        reportContexts: b,
                        reportIds: v,
                        reportsAppealable: S,
                        reportTypes: R,
                        requestInFlight: L,
                        responsibleContents: E
                    }), o("PolarisUA").isMobile() && u.jsx(p, {
                        buttonText: t,
                        inFlight: L,
                        onClick: n
                    })]
                })]
            })
        }, t
    })(u.Component);

    function h(e) {
        var t, n, o = e.challenge.challenge,
            a = r("nullthrows")(o == null ? void 0 : o.fields);
        return {
            choice: String(r("nullthrows")(a == null ? void 0 : a.choice)),
            communityGuidelineBody: a == null ? void 0 : a.community_guideline_body,
            communityGuidelineFooter: a == null ? void 0 : a.community_guideline_footer,
            communityGuidelineHeader: a == null ? void 0 : a.community_guideline_header,
            errors: o == null ? void 0 : o.errors,
            forwardUrl: r("nullthrows")(o == null || (t = o.navigation) == null ? void 0 : t.forward),
            groupUsername: a == null ? void 0 : a.group_username,
            isGroupAdminViewingGroup: a == null ? void 0 : a.is_group_admin_viewing_group,
            modeOfcontentDetectionTexts: a == null ? void 0 : a.mode_of_content_detection_texts,
            modeOfcontentRemovalTexts: a == null ? void 0 : a.mode_of_content_removal_texts,
            removalPageHeader: a == null ? void 0 : a.removal_page_header,
            reportContexts: a == null ? void 0 : a.report_contexts,
            reportIds: a == null ? void 0 : a.report_ids,
            reportsAppealable: a == null ? void 0 : a.reports_appealable,
            reportTypes: a == null ? void 0 : a.report_types,
            requestInFlight: !!(e != null && (n = e.challenge) != null && n.requestInFlight),
            responsibleContents: a == null ? void 0 : a.responsible_contents,
            step: r("nullthrows")(o == null ? void 0 : o.challengeType)
        }
    }
    var y = o("PolarisReactRedux.react").connect(h, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(g);
    l.default = y
}), 98)