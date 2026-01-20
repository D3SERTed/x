__d("PolarisChallengeShell.react", ["fbt", "ix", "IGCoreImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSChevronIcon.react", "IGDSText.react", "PolarisBaseShell.react", "PolarisChallengeActions", "PolarisChallengeStrings", "PolarisDesktopNav.react", "PolarisFormFitToSize.react", "PolarisGenericMobileHeader.react", "PolarisIGCoreBox", "PolarisIGTheme.react", "PolarisLanguageSwitcher.react", "PolarisLogger", "PolarisLogoutButton.react", "PolarisLogoutModal.react", "PolarisReactRedux.react", "PolarisSentryFeedbackDialog.react", "PolarisToastWrapper.react", "PolarisUA", "nullthrows", "polarisGetAppPlatform", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = {
            languageSwitcher: {
                color: "x1roi4f4",
                fontSize: "x1pg5gke",
                fontWeight: "xeajnlo",
                textTransform: "x1qkh490",
                width: "xh8yej3",
                $$css: !0
            },
            shell: {
                minHeight: "xg6iff7",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                $$css: !0
            }
        };

    function m() {
        return c.jsx(r("IGCoreImage.react"), {
            alt: s._( /*BTDS*/ "Instagram"),
            src: {
                dark: u("163077"),
                light: u("163076")
            }
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e.onLogoutLogging ? (n = c.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            border: !0,
            bottom: !0,
            color: "secondaryBackground",
            direction: "column",
            justifyContent: "center",
            left: !0,
            position: "relative",
            right: !0,
            width: "100%",
            children: c.jsx(r("IGDSBox.react"), {
                margin: 4,
                position: "relative",
                children: c.jsx(r("PolarisLogoutButton.react"), {
                    onLogoutLogging: e.onLogoutLogging
                })
            })
        }), t[0] = e.onLogoutLogging, t[1] = n) : n = t[1], n
    }
    var _ = (function(e) {
        function t() {
            for (var t, n = arguments.length, o = new Array(n), a = 0; a < n; a++) o[a] = arguments[a];
            return t = e.call.apply(e, [this].concat(o)) || this, t.state = {
                showLogoutModal: !1
            }, t.$1 = function() {
                t.props.onReset(r("nullthrows")(t.props.resetUrl))
            }, t.$2 = function(e) {
                e.preventDefault(), t.props.onRewind(r("nullthrows")(t.props.rewindUrl))
            }, t.$3 = function() {
                t.setState({
                    showLogoutModal: !0
                })
            }, t.$4 = function() {
                t.setState({
                    showLogoutModal: !1
                })
            }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.componentDidMount = function() {
            var e = {
                platform: o("polarisGetAppPlatform").getAppPlatform(),
                step: this.props.step
            };
            o("PolarisLogger").logAction("reactChallengePageLoaded", e), o("PolarisLogger").flushLogs()
        }, n.$5 = function() {
            return c.jsx(r("IGDSButton.react"), {
                display: "block",
                label: s._( /*BTDS*/ "Switch accounts"),
                onClick: this.$3,
                variant: "primary_link"
            })
        }, n.$6 = function() {
            return c.jsx(r("IGDSBox.react"), {
                justifyContent: "center",
                marginEnd: 2,
                marginStart: 2,
                position: "relative",
                children: c.jsx(r("IGDSText.react"), {
                    color: "secondaryText",
                    children: "| "
                })
            })
        }, n.$7 = function() {
            return c.jsx(r("IGDSButton.react"), {
                display: "block",
                label: o("PolarisChallengeStrings").GO_BACK_TEXT,
                onClick: this.$1,
                variant: "primary_link"
            })
        }, n.$8 = function() {
            var e = this.props,
                t = e.children,
                n = e.headerText,
                a = e.hideLanguageSwitcher,
                i = e.hideMobileBackButton,
                l = e.hideMobileHeader,
                u = e.hideSwitchAccountsButton,
                _ = e.onLogoutLogging,
                f = e.resetUrl,
                g = e.showMobileLogoutButton,
                h = f != null && f !== "" && i !== !0 ? c.jsx("button", {
                    className: "x1md70p1 x972fbf x10w94by x1qhh985 x14e42zd x1ypdohk x1hc1fzr xexx8yu xyri2b x18d9i69 x1c1uobl",
                    onClick: this.$1,
                    children: c.jsx(r("IGDSChevronIcon.react"), {
                        alt: s._( /*BTDS*/ "Back"),
                        direction: "back"
                    })
                }) : void 0,
                y = l === !0 ? void 0 : c.jsx(r("PolarisGenericMobileHeader.react"), {
                    className: "x1n327nk",
                    leftActions: h,
                    title: n != null && n !== "" ? n : c.jsx(m, {})
                });
            return c.jsxs(c.Fragment, {
                children: [y, a !== !0 && c.jsx(r("IGDSBox.react"), {
                    alignItems: "center",
                    marginTop: 15,
                    position: "relative",
                    children: c.jsx(r("PolarisLanguageSwitcher.react"), {
                        xstyle: d.languageSwitcher
                    })
                }), c.jsx(r("PolarisIGCoreBox"), {
                    dangerouslySetClassName: {
                        __className: "x1ja2u2z"
                    },
                    flex: "grow",
                    height: "100%",
                    marginBottom: 10,
                    marginTop: a === !0 ? 15 : 0,
                    overflow: "hidden",
                    children: t
                }), !o("PolarisUA").isIGWebview() && u !== !0 && c.jsx(r("PolarisIGCoreBox"), {
                    alignItems: "center",
                    dangerouslySetClassName: {
                        __className: "xv3qemq xbhhrqq x13fuv20 x178xt8z x1ey2m1c xn3w4p2 xixxii4 xh8yej3"
                    },
                    direction: "row",
                    justifyContent: "center",
                    children: this.$5()
                }), this.props.customizedButton != null && c.jsx(r("IGDSBox.react"), {
                    border: !0,
                    color: "primaryBackground",
                    direction: "column",
                    justifyContent: "center",
                    position: "relative",
                    children: this.props.customizedButton
                }), g === !0 && c.jsx(p, {
                    onLogoutLogging: _
                })]
            })
        }, n.$9 = function() {
            var e = this.props,
                t = e.children,
                n = e.customizedButton,
                a = e.desktopButtonHeight,
                i = e.hideLanguageSwitcher,
                l = e.hideSwitchAccountsButton,
                s = e.onLogoutLogging,
                u = e.resetUrl,
                m = e.rewindUrl,
                p = e.showDesktopNavLogoutLink,
                _ = e.showDesktopResetButton,
                f = e.showDesktopRewindButton;
            return c.jsxs(c.Fragment, {
                children: [c.jsx(r("PolarisDesktopNav.react"), {
                    handleBackButton: this.$2,
                    hideSignUpAndLogInText: !0,
                    onLogoutLogging: s,
                    showBackButton: f === !0 && m != null && m !== "",
                    showLogout: p
                }), c.jsx(r("IGDSBox.react"), {
                    flex: "grow",
                    height: "100%",
                    justifyContent: "center",
                    marginTop: 11,
                    overflow: "hidden",
                    position: "relative",
                    children: c.jsx(r("PolarisFormFitToSize.react"), {
                        children: c.jsxs("div", {
                            className: "xxc7z9f x1cvmir6 x1ja2u2z",
                            children: [i !== !0 && c.jsx(r("IGDSBox.react"), {
                                alignItems: "center",
                                marginTop: 15,
                                position: "relative",
                                children: c.jsx(r("PolarisLanguageSwitcher.react"), {
                                    xstyle: d.languageSwitcher
                                })
                            }), t, n != null && c.jsx(r("IGDSBox.react"), {
                                border: !0,
                                color: "primaryBackground",
                                direction: "column",
                                justifyContent: "center",
                                position: "relative",
                                children: n
                            }), !o("PolarisUA").isIGWebview() && (l !== !0 || _ === !0) && c.jsx(r("IGDSBox.react"), {
                                marginBottom: a !== null ? a : 8,
                                marginTop: a !== null ? a : 16,
                                position: "relative",
                                children: c.jsxs(r("IGDSBox.react"), {
                                    direction: "row",
                                    justifyContent: "center",
                                    position: "relative",
                                    children: [u != null && u !== "" && _ === !0 && this.$7(), _ === !0 && l !== !0 && this.$6(), l !== !0 && this.$5()]
                                })
                            })]
                        })
                    })
                })]
            })
        }, n.render = function() {
            return c.jsx(o("PolarisIGTheme.react").IGThemeProvider, {
                children: c.jsxs(r("PolarisBaseShell.react"), {
                    xstyle: d.shell,
                    children: [c.jsx("main", babelHelpers.extends({}, {
                        0: {
                            className: "x1qjc9v5 x9f619 x78zum5 xdt5ytf x1iyjqo2 x2lah0s xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6"
                        },
                        2: {
                            className: "x1qjc9v5 x9f619 x78zum5 xdt5ytf x1iyjqo2 x2lah0s xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 xvbhtw8"
                        },
                        1: {
                            className: "x1qjc9v5 x9f619 x78zum5 xdt5ytf x1iyjqo2 x2lah0s xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 xnz67gz"
                        },
                        3: {
                            className: "x1qjc9v5 x9f619 x78zum5 xdt5ytf x1iyjqo2 x2lah0s xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 xnz67gz"
                        }
                    } [!!o("PolarisUA").isMobile() << 1 | !o("PolarisUA").isMobile() << 0], {
                        children: o("PolarisUA").isMobile() ? this.$8() : this.$9()
                    })), this.state.showLogoutModal && c.jsx(r("PolarisLogoutModal.react"), {
                        onCloseModal: this.$4
                    }), c.jsx(r("PolarisToastWrapper.react"), {}), c.jsx(r("PolarisSentryFeedbackDialog.react"), {})]
                })
            })
        }, t
    })(c.Component);

    function f(e, t) {
        var n, r;
        return {
            resetUrl: e == null || (n = e.challenge) == null || (n = n.challenge) == null || (n = n.navigation) == null ? void 0 : n.back,
            rewindUrl: e == null || (r = e.challenge) == null || (r = r.challenge) == null || (r = r.navigation) == null ? void 0 : r.rewind
        }
    }
    var g = {
            onReset: o("PolarisChallengeActions").resetChallenge,
            onRewind: o("PolarisChallengeActions").rewindChallenge
        },
        h = o("PolarisReactRedux.react").connect(f, g)(_);
    l.default = h
}), 226)