__d("PolarisIPViolationReport.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "IGDSDivider.react", "IGDSTextVariants.react", "PolarisAssetManagerGlyphMapping", "PolarisChallengeBulletList.react", "PolarisIGCoreIconButton.react", "PolarisIGCoreText", "PolarisIPViolationChallengeConstants", "PolarisResponsibleContent.react", "gkx", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.responsibleContents;
        if (n == null) return null;
        var a;
        if (t[0] !== e.modeOfcontentDetectionText || t[1] !== e.modeOfcontentRemovalText || t[2] !== n) {
            var i;
            t[4] !== e.modeOfcontentDetectionText || t[5] !== e.modeOfcontentRemovalText ? (i = function(n, a) {
                return u.jsx(r("IGDSBox.react"), {
                    position: "relative",
                    children: u.jsx(o("PolarisResponsibleContent.react").ResponsibleContent, {
                        modeOfContentDetectionText: e.modeOfcontentDetectionText,
                        modeOfcontentRemovalText: e.modeOfcontentRemovalText,
                        responsibleContent: n
                    })
                }, a)
            }, t[4] = e.modeOfcontentDetectionText, t[5] = e.modeOfcontentRemovalText, t[6] = i) : i = t[6], a = n.map(i), t[0] = e.modeOfcontentDetectionText, t[1] = e.modeOfcontentRemovalText, t[2] = n, t[3] = a
        } else a = t[3];
        return a
    }

    function d(e, t) {
        return e === !0 ? u.jsx(u.Fragment, {
            children: s._( /*BTDS*/ "If you disagree with this decision and believe that the content shouldn't have been removed, you can submit an appeal by completing {appeal form link}", [s._param("appeal form link", t)])
        }) : null
    }
    d.displayName = d.name + " [from " + i.id + "]";

    function m(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.appealable,
            a = e.appealLink,
            i;
        t[0] !== a || t[1] !== n ? (i = d(n, a), t[0] = a, t[1] = n, t[2] = i) : i = t[2];
        var l;
        return t[3] !== i ? (l = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            children: u.jsx(r("PolarisIGCoreText").Body, {
                color: "ig-secondary-text",
                children: i
            })
        }), t[3] = i, t[4] = l) : l = t[4], l
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(34),
            n = e.appealable,
            a = e.groupUsername,
            i = e.isGroupAdminViewingGroup,
            l = e.isUserEnrolledInDsaEnforcementNoticeChanges,
            c = e.reportContext;
        if (c == null) return null;
        var d;
        t[0] !== e ? (d = function() {
            return e.appealOnClick(e.reportIdStr)
        }, t[0] = e, t[1] = d) : d = t[1];
        var p;
        t[2] !== e.requestInFlight || t[3] !== d ? (p = u.jsx(r("IGDSButton.react"), {
            display: "block",
            isDisabled: e.requestInFlight,
            label: o("PolarisIPViolationChallengeConstants").APPEAL,
            onClick: d,
            variant: "primary_link"
        }), t[2] = e.requestInFlight, t[3] = d, t[4] = p) : p = t[4];
        var _ = p,
            f = o("PolarisIPViolationChallengeConstants").REPORT_TYPE_TO_APPEAL_FORM_MISSING_INFO_TEXT[e.reportType],
            g;
        t[5] !== _ ? (g = s._( /*BTDS*/ "Alternatively, you may submit an appeal by filling out {appeal form link}", [s._param("appeal form link", _)]), t[5] = _, t[6] = g) : g = t[6];
        var h = g,
            y;
        t[7] !== _ ? (y = s._( /*BTDS*/ "If you believe this content shouldn't have been removed, you may file an appeal by filling out {appeal form link}", [s._param("appeal form link", _)]), t[7] = _, t[8] = y) : y = t[8];
        var C = y,
            b = c.length === 0 ? f : o("PolarisIPViolationChallengeConstants").APPEAL_FORM_TEXT,
            v;
        t[9] !== h || t[10] !== C || t[11] !== n || t[12] !== c.length ? (v = n === !0 && u.jsx(u.Fragment, {
            children: c.length === 0 ? C : h
        }), t[9] = h, t[10] = C, t[11] = n, t[12] = c.length, t[13] = v) : v = t[13];
        var S;
        t[14] !== b || t[15] !== v ? (S = u.jsx(r("IGDSBox.react"), {
            position: "relative",
            children: u.jsxs(r("PolarisIGCoreText"), {
                color: "ig-secondary-text",
                children: [b, " ", v]
            })
        }), t[14] = b, t[15] = v, t[16] = S) : S = t[16];
        var R = S,
            L;
        t[17] !== a || t[18] !== i ? (L = i === !0 ? s._( /*BTDS*/ "Why {group_username} was reported", [s._param("group_username", u.jsx(o("IGDSTextVariants.react").IGDSTextBodyEmphasized, {
            children: a
        }))]) : o("PolarisIPViolationChallengeConstants").WHY_REPORTED_TEXT, t[17] = a, t[18] = i, t[19] = L) : L = t[19];
        var E;
        t[20] !== L ? (E = u.jsx(r("IGDSBox.react"), {
            marginBottom: 4,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
                children: L
            })
        }), t[20] = L, t[21] = E) : E = t[21];
        var k;
        t[22] !== c ? (k = u.jsx(r("PolarisChallengeBulletList.react"), {
            items: c
        }), t[22] = c, t[23] = k) : k = t[23];
        var I;
        t[24] !== _ || t[25] !== n || t[26] !== l || t[27] !== e.reportType || t[28] !== R ? (I = l === !0 ? u.jsx(m, {
            appealable: n,
            appealLink: _,
            reportType: e.reportType
        }) : R, t[24] = _, t[25] = n, t[26] = l, t[27] = e.reportType, t[28] = R, t[29] = I) : I = t[29];
        var T;
        return t[30] !== I || t[31] !== E || t[32] !== k ? (T = u.jsxs(r("IGDSBox.react"), {
            marginBottom: 4,
            position: "relative",
            children: [E, k, I]
        }), t[30] = I, t[31] = E, t[32] = k, t[33] = T) : T = t[33], T
    }

    function _(e) {
        var t = o("react-compiler-runtime").c(18),
            n = e.guidelineBody,
            a = e.guidelineFooter,
            i = e.guidelineHeader,
            l = e.isUserEnrolledInDsaEnforcementNoticeChanges,
            s = e.reportType,
            c;
        t[0] !== i ? (c = i != null ? u.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
            children: i
        }) : null, t[0] = i, t[1] = c) : c = t[1];
        var d = c,
            m = o("PolarisIPViolationChallengeConstants").REPORT_TYPE_TO_GUIDELINES_TEXT[s],
            p;
        t[2] !== m ? (p = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreText").Body, {
                color: "ig-secondary-text",
                children: m
            })
        }), t[2] = m, t[3] = p) : p = t[3];
        var _ = p,
            f;
        t[4] !== a ? (f = a != null ? u.jsx(r("PolarisIGCoreText"), {
            color: "ig-secondary-text",
            children: a
        }) : null, t[4] = a, t[5] = f) : f = t[5];
        var g = f,
            h;
        t[6] !== n ? (h = n != null ? u.jsx(r("PolarisChallengeBulletList.react"), {
            items: n
        }) : null, t[6] = n, t[7] = h) : h = t[7];
        var y = h,
            C;
        t[8] !== _ || t[9] !== l ? (C = l ? u.jsx(u.Fragment, {}) : _, t[8] = _, t[9] = l, t[10] = C) : C = t[10];
        var b;
        t[11] !== y || t[12] !== g || t[13] !== C ? (b = u.jsxs(r("IGDSBox.react"), {
            marginTop: 4,
            position: "relative",
            children: [C, y, g]
        }), t[11] = y, t[12] = g, t[13] = C, t[14] = b) : b = t[14];
        var v;
        return t[15] !== d || t[16] !== b ? (v = u.jsxs(r("IGDSBox.react"), {
            marginBottom: 4,
            position: "relative",
            children: [d, b]
        }), t[15] = d, t[16] = b, t[17] = v) : v = t[17], v
    }

    function f(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.isUserEnrolledInDsaEnforcementNoticeChanges,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = u.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
            children: o("PolarisIPViolationChallengeConstants").EU_RIGHTS_HEADER_TEXT
        }), t[0] = a) : a = t[0];
        var i = a,
            l;
        t[1] === Symbol.for("react.memo_cache_sentinel") ? (l = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreText").Body, {
                color: "ig-secondary-text",
                children: o("PolarisIPViolationChallengeConstants").EU_RIGHTS_SUBHEADER_TEXT
            })
        }), t[1] = l) : l = t[1];
        var s = l,
            c;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = u.jsx(r("IGDSBox.react"), {
            marginBottom: 2,
            position: "relative",
            children: u.jsx(r("PolarisIGCoreText").Body, {
                color: "ig-secondary-text",
                children: o("PolarisIPViolationChallengeConstants").EU_RIGHTS_LIST_HEADER_TEXT
            })
        }), t[2] = c) : c = t[2];
        var d = c,
            m;
        if (t[3] === Symbol.for("react.memo_cache_sentinel")) {
            var p = o("PolarisIPViolationChallengeConstants").EU_RIGHTS_LIST_TEXT_ARRAY.map(g);
            m = u.jsx(r("PolarisChallengeBulletList.react"), {
                items: p
            }), t[3] = m
        } else m = t[3];
        var _ = m,
            f;
        return t[4] !== n ? (f = n ? u.jsxs(r("IGDSBox.react"), {
            marginBottom: 4,
            marginTop: 4,
            position: "relative",
            children: [i, u.jsx(r("IGDSBox.react"), {
                marginTop: 4,
                position: "relative",
                children: s
            }), u.jsxs(r("IGDSBox.react"), {
                marginTop: 4,
                position: "relative",
                children: [d, _]
            })]
        }) : u.jsx(u.Fragment, {}), t[4] = n, t[5] = f) : f = t[5], f
    }

    function g(e) {
        return "\u2022 " + e.toString()
    }
    var h = (function(e) {
        function t() {
            for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
            return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                showAllContents: !1,
                showReport: !t.props.collapsible
            }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.$1 = function() {
            this.setState(function(e) {
                return {
                    showReport: !e.showReport
                }
            })
        }, n.$2 = function() {
            this.setState(function(e) {
                return {
                    showAllContents: !e.showAllContents
                }
            })
        }, n.additionalContentsToggleBar = function() {
            var e = this,
                t = this.props.responsibleContents;
            return t == null || t.length <= o("PolarisIPViolationChallengeConstants").IP_VIOLATION_PAGE_LIST_VIEW_LIMIT ? null : u.jsxs(r("IGDSBox.react"), {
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
                    children: u.jsx(r("PolarisIGCoreText").Label, {
                        textAlign: "left",
                        children: this.state.showAllContents ? o("PolarisIPViolationChallengeConstants").SHOW_LESS_CONTENT : o("PolarisIPViolationChallengeConstants").SHOW_MORE_CONTENT
                    })
                }), u.jsx(r("IGDSBox.react"), {
                    alignItems: "end",
                    flex: "grow",
                    position: "relative",
                    right: !0,
                    children: u.jsx(r("PolarisIGCoreIconButton.react"), {
                        alt: o("PolarisIPViolationChallengeConstants").SHOW_MORE_MEDIA_PREVIEWS_ALT_TEXT,
                        icon: this.state.showAllContents ? o("PolarisAssetManagerGlyphMapping").ICONS.CHEVRON_UP_OUTLINE_24_GREY5 : o("PolarisAssetManagerGlyphMapping").ICONS.CHEVRON_DOWN_OUTLINE_24_GREY5,
                        onClick: function() {
                            e.$2()
                        }
                    })
                })]
            })
        }, n.whatWasRemovedSection = function() {
            var e = this.props,
                t = e.modeOfcontentDetectionText,
                n = e.modeOfcontentRemovalText,
                a = e.responsibleContents;
            return a == null ? null : u.jsxs(r("IGDSBox.react"), {
                marginBottom: 4,
                marginTop: 4,
                position: "relative",
                children: [u.jsx(r("IGDSBox.react"), {
                    paddingY: 4,
                    position: "relative",
                    children: u.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
                        children: o("PolarisIPViolationChallengeConstants").WHAT_WAS_REMOVED_TEXT
                    })
                }), u.jsxs(r("IGDSBox.react"), {
                    position: "relative",
                    children: [u.jsx(c, {
                        modeOfcontentDetectionText: t,
                        modeOfcontentRemovalText: n,
                        responsibleContents: this.state.showAllContents ? a : a.slice(0, o("PolarisIPViolationChallengeConstants").IP_VIOLATION_PAGE_LIST_VIEW_LIMIT)
                    }), this.additionalContentsToggleBar()]
                })]
            })
        }, n.render = function() {
            var e = this,
                t = this.props,
                n = t.appealable,
                a = t.appealOnClick,
                i = t.groupUsername,
                l = t.guidelineBody,
                c = t.guidelineFooter,
                d = t.guidelineHeader,
                m = t.isGroupAdminViewingGroup,
                g = t.reportContext,
                h = t.reportId,
                y = t.reportType,
                C = t.requestInFlight,
                b = r("gkx")("6150");
            return u.jsxs(u.Fragment, {
                children: [u.jsxs(r("IGDSBox.react"), {
                    alignItems: "start",
                    direction: "row",
                    display: "flex",
                    justifyContent: "start",
                    marginEnd: 4,
                    marginStart: 4,
                    position: "relative",
                    children: [u.jsx(r("IGDSBox.react"), {
                        flex: "shrink",
                        left: !0,
                        position: "relative",
                        children: u.jsx(r("PolarisIGCoreIconButton.react"), {
                            alt: o("PolarisIPViolationChallengeConstants").REPORT_WARNING_ICON_ALT_TEXT,
                            icon: o("PolarisAssetManagerGlyphMapping").ICONS.ERROR_OUTLINE_24_GREY9
                        })
                    }), u.jsx(r("IGDSBox.react"), {
                        alignItems: "center",
                        flex: "grow",
                        paddingY: 4,
                        position: "relative",
                        children: u.jsx(r("PolarisIGCoreText").Label, {
                            textAlign: "left",
                            children: s._( /*BTDS*/ "Report #{SRT report ID:}", [s._param("SRT report ID:", h)])
                        })
                    }), this.props.collapsible && u.jsx(r("IGDSBox.react"), {
                        alignItems: "end",
                        flex: "shrink",
                        position: "relative",
                        right: !0,
                        children: u.jsx(r("PolarisIGCoreIconButton.react"), {
                            alt: o("PolarisIPViolationChallengeConstants").SHOW_IP_REPORTS_ALT_TEXT,
                            icon: this.state.showReport ? o("PolarisAssetManagerGlyphMapping").ICONS.CHEVRON_UP_OUTLINE_24_GREY5 : o("PolarisAssetManagerGlyphMapping").ICONS.CHEVRON_DOWN_OUTLINE_24_GREY5,
                            onClick: function() {
                                e.$1()
                            }
                        })
                    })]
                }), u.jsx(r("IGDSDivider.react"), {}), u.jsx(r("IGDSBox.react"), {
                    marginEnd: 4,
                    marginStart: 4,
                    minHeight: 4,
                    position: "relative",
                    children: this.state.showReport ? u.jsxs(r("IGDSBox.react"), {
                        position: "relative",
                        children: [this.whatWasRemovedSection(), u.jsx(p, {
                            appealable: n,
                            appealOnClick: a,
                            groupUsername: i,
                            isGroupAdminViewingGroup: m,
                            isUserEnrolledInDsaEnforcementNoticeChanges: b,
                            reportContext: g,
                            reportIdStr: h.toString(),
                            reportType: y,
                            requestInFlight: C
                        }), u.jsx(_, {
                            guidelineBody: l,
                            guidelineFooter: c,
                            guidelineHeader: d,
                            isUserEnrolledInDsaEnforcementNoticeChanges: b,
                            reportType: y
                        }), u.jsx(f, {
                            isUserEnrolledInDsaEnforcementNoticeChanges: b
                        })]
                    }) : null
                })]
            })
        }, t
    })(u.Component);
    l.default = h
}), 226)