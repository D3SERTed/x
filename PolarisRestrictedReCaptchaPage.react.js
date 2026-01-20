__d("PolarisRestrictedReCaptchaPage.react", ["IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisContentChallengeConstants", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisRecaptcha", "PolarisRestrictedRecaptchaChallengeConstants", "PolarisUA", "nullthrows", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = "restrictedReCaptchaPage";

    function c(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.captchaSet,
            a = e.inFlight,
            i = e.onClick,
            l = !n || a,
            u;
        return t[0] !== a || t[1] !== i || t[2] !== l ? (u = s.jsx(r("IGDSBox.react"), {
            margin: 4,
            position: "relative",
            children: s.jsx(r("IGDSButton.react"), {
                display: "block",
                isDisabled: l,
                isLoading: a,
                label: o("PolarisContentChallengeConstants").NEXT,
                onClick: i
            })
        }), t[0] = a, t[1] = i, t[2] = l, t[3] = u) : u = t[3], u
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.captchaSet,
            a = e.inFlight,
            i = e.onClick,
            l;
        return t[0] !== n || t[1] !== a || t[2] !== i ? (l = s.jsx(r("IGDSBox.react"), {
            position: "relative",
            children: s.jsx(c, {
                captchaSet: n,
                inFlight: a,
                large: !1,
                onClick: i
            })
        }), t[0] = n, t[1] = a, t[2] = i, t[3] = l) : l = t[3], l
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.enrollmentExpiration,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = s.jsx(r("IGDSBox.react"), {
            paddingY: 3,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextHeadline2, {
                textAlign: "center",
                children: o("PolarisRestrictedRecaptchaChallengeConstants").RECAPTCHA_PAGE_TITLE
            })
        }), t[0] = a) : a = t[0];
        var i;
        t[1] !== n ? (i = o("PolarisRestrictedRecaptchaChallengeConstants").buildUnusualActivityTextFBT(n), t[1] = n, t[2] = i) : i = t[2];
        var l;
        t[3] !== i ? (l = s.jsx(r("IGDSBox.react"), {
            paddingY: 3,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
                textAlign: "center",
                children: i
            })
        }), t[3] = i, t[4] = l) : l = t[4];
        var u;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (u = s.jsx(r("IGDSBox.react"), {
            paddingY: 3,
            position: "relative",
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
                textAlign: "center",
                children: o("PolarisRestrictedRecaptchaChallengeConstants").REMOVE_RESTRICTION_TEXT
            })
        }), t[5] = u) : u = t[5];
        var c;
        return t[6] !== l ? (c = s.jsxs(r("IGDSBox.react"), {
            marginTop: o("PolarisUA").isMobile() ? 8 : 4,
            paddingX: 4,
            position: "relative",
            children: [a, l, u]
        }), t[6] = l, t[7] = c) : c = t[7], c
    }

    function p(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.errors,
            a;
        return t[0] !== n ? (a = n ? s.jsx(r("IGDSBox.react"), {
            marginTop: 5,
            position: "relative",
            children: s.jsx(r("IGDSText.react"), {
                color: "errorOrDestructive",
                children: n[0]
            })
        }) : null, t[0] = n, t[1] = a) : a = t[1], a
    }
    var _ = (function(e) {
        function t() {
            for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
            return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                captchaSet: !1,
                "g-recaptcha-response": ""
            }, t.$1 = function() {
                t.props.onProceedChallenge(t.props.forwardUrl, t.props.step, {
                    "g-recaptcha-response": t.state["g-recaptcha-response"]
                })
            }, t.$2 = function(e) {
                t.setState({
                    captchaSet: !0,
                    "g-recaptcha-response": e
                }), t.props.onProceedChallenge(t.props.forwardUrl, t.props.step, {
                    "g-recaptcha-response": e
                })
            }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.reCaptchaSection = function() {
            return s.jsx(r("IGDSBox.react"), {
                alignItems: "center",
                marginTop: 6,
                position: "relative",
                children: s.jsx(r("PolarisRecaptcha"), {
                    onChange: this.$2
                })
            })
        }, n.render = function() {
            var e = this.props,
                t = e.enrollmentExpiration,
                n = e.errors,
                a = e.requestInFlight;
            return s.jsxs(r("PolarisChallengeShell.react"), {
                customizedButton: s.jsx(c, {
                    captchaSet: this.state.captchaSet,
                    inFlight: a,
                    large: !0,
                    onClick: this.$1
                }),
                hideLanguageSwitcher: !0,
                hideSwitchAccountsButton: !0,
                showDesktopNavLogoutLink: !0,
                showMobileLogoutButton: !0,
                step: this.props.step,
                children: [s.jsx(r("PolarisPageMetadata.react"), {
                    id: u,
                    title: o("PolarisRestrictedRecaptchaChallengeConstants").RECAPTCHA_PAGE_TITLE
                }), s.jsxs(r("IGDSBox.react"), {
                    direction: "column",
                    flex: "grow",
                    marginBottom: 4,
                    position: "relative",
                    children: [s.jsx(m, {
                        enrollmentExpiration: t
                    }), this.reCaptchaSection(), s.jsx(p, {
                        errors: n
                    }), o("PolarisUA").isMobile() && s.jsx(d, {
                        captchaSet: this.state.captchaSet,
                        inFlight: a,
                        onClick: this.$1
                    })]
                })]
            })
        }, t
    })(s.Component);

    function f(e) {
        var t, n, o = e.challenge.challenge,
            a = r("nullthrows")(o == null ? void 0 : o.fields);
        return {
            enrollmentExpiration: a.readable_enrollment_expiration,
            errors: o == null ? void 0 : o.errors,
            forwardUrl: r("nullthrows")(o == null || (t = o.navigation) == null ? void 0 : t.forward),
            requestInFlight: !!(e != null && (n = e.challenge) != null && n.requestInFlight),
            step: r("nullthrows")(o == null ? void 0 : o.challengeType)
        }
    }
    var g = o("PolarisReactRedux.react").connect(f, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(_);
    l.default = g
}), 98)