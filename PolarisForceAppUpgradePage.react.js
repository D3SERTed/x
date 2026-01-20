__d("PolarisForceAppUpgradePage.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "IGDSText.react", "IGDSTextVariants.react", "PolarisAppInstallLink.react", "PolarisAssetManagerGlyphMapping", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisIGCoreIcon.react", "PolarisLoggedOutCtaImpressionLogger", "PolarisNavigationUtils", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisUA", "nullthrows", "polarisGetAppPlatform", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "forceAppUpgradePage",
        d = "instagram://checkpoint/dismiss",
        m = s._( /*BTDS*/ "Update"),
        p = s._( /*BTDS*/ "Dismiss"),
        _ = s._( /*BTDS*/ "Can\u2019t Send Message"),
        f = s._( /*BTDS*/ "Can\u2019t Send Message"),
        g = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++) r[a] = arguments[a];
                return t = e.call.apply(e, [this].concat(r)) || this, t.$1 = function() {
                    o("PolarisNavigationUtils").openURLWithFullPageReload(o("PolarisUA").isIGWebview() || o("PolarisUA").isWebview() ? d : "/")
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.$2 = function() {
                var e = o("polarisGetAppPlatform").getAppPlatform();
                return u.jsxs(r("IGDSBox.react"), {
                    position: "relative",
                    width: "100%",
                    children: [!!(o("polarisGetAppPlatform").isAndroid() || o("polarisGetAppPlatform").isIOS()) && u.jsx(r("PolarisAppInstallLink.react"), {
                        campaign: "forceAppUpgradePage",
                        ctaTypeV2: "contextual_cta",
                        platform: e,
                        children: u.jsx(r("IGDSBox.react"), {
                            margin: 2,
                            position: "relative",
                            children: u.jsx(r("IGDSButton.react"), {
                                display: "block",
                                label: m,
                                size: "large"
                            })
                        })
                    }), u.jsx(r("IGDSBox.react"), {
                        margin: 2,
                        position: "relative",
                        children: u.jsx(r("IGDSButton.react"), {
                            display: "block",
                            fullWidth: !0,
                            isDisabled: this.props.requestInFlight,
                            label: p,
                            onClick: this.$1,
                            variant: "secondary_link"
                        })
                    })]
                })
            }, n.$3 = function() {
                return u.jsx(r("IGDSBox.react"), {
                    marginEnd: 4,
                    marginStart: 4,
                    paddingY: 4,
                    position: "relative",
                    children: u.jsx(r("IGDSBox.react"), {
                        marginBottom: 4,
                        position: "relative",
                        children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                            color: "secondaryText",
                            textAlign: "center",
                            zeroMargin: !0,
                            children: s._( /*BTDS*/ "Update to the latest version of Instagram to see and send messages.")
                        })
                    })
                })
            }, n.componentDidMount = function() {
                o("PolarisLoggedOutCtaImpressionLogger").logLoggedOutCtaImpressionEvent("contextual_cta", this.props.pageID)
            }, n.render = function() {
                return u.jsxs(r("PolarisChallengeShell.react"), {
                    customizedButton: this.$2(),
                    hideSwitchAccountsButton: !0,
                    step: this.props.step,
                    children: [u.jsx(r("PolarisPageMetadata.react"), {
                        id: c,
                        title: _
                    }), u.jsx(r("IGDSBox.react"), {
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 4,
                        marginTop: 8,
                        paddingY: 12,
                        position: "relative",
                        children: u.jsx(r("PolarisIGCoreIcon.react"), {
                            alt: s._( /*BTDS*/ "Instagram"),
                            icon: o("PolarisAssetManagerGlyphMapping").ICONS.LITE_APP_ICON
                        })
                    }), u.jsx(r("IGDSBox.react"), {
                        marginEnd: 4,
                        marginStart: 4,
                        marginTop: 4,
                        position: "relative",
                        children: u.jsx(o("IGDSTextVariants.react").IGDSTextTitle, {
                            textAlign: "center",
                            children: f
                        })
                    }), this.$3(), this.props.errors && u.jsx(r("IGDSBox.react"), {
                        marginTop: 5,
                        position: "relative",
                        children: u.jsx(r("IGDSText.react"), {
                            color: "errorOrDestructive",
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
                        children: this.$2()
                    })]
                })
            }, t
        })(u.Component);

    function h(e) {
        var t, n, o = e.challenge.challenge;
        return {
            errors: o == null ? void 0 : o.errors,
            forwardUrl: r("nullthrows")(o == null || (t = o.navigation) == null ? void 0 : t.forward),
            requestInFlight: !!(e != null && (n = e.challenge) != null && n.requestInFlight),
            step: r("nullthrows")(o == null ? void 0 : o.challengeType),
            url: r("nullthrows")(o == null ? void 0 : o.fields.url)
        }
    }
    var y = o("PolarisReactRedux.react").connect(h, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(g);
    l.default = y
}), 226)