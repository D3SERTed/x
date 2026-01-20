__d("PolarisUFACBlockingPage.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "IGDSCircleCheckPanoOutlineIcon.react", "IGDSText.react", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisLogoutModal.react", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisUA", "nullthrows", "react", "react-compiler-runtime", "vulture"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = "ufacBlockingPage",
        d = s._( /*BTDS*/ "Thanks for providing your info"),
        m = s._( /*BTDS*/ "We'll review your info and if we can confirm it, you'll be able to access your account within approximately 24 hours."),
        p = s._( /*BTDS*/ "We'll review your info and if we can confirm it, you'll be able to request a review in the Help Center within approximately 24 hours."),
        _ = s._( /*BTDS*/ "Done"),
        f = s._( /*BTDS*/ "Circle Check");

    function g() {
        var e = o("react-compiler-runtime").c(1);
        r("vulture")("81OMh1pqY03aCJ8DT2vmT_HxogE=");
        var t;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = u.jsx(r("IGDSBox.react"), {
            alignSelf: "center",
            marginBottom: 8,
            position: "relative",
            children: u.jsx(r("IGDSCircleCheckPanoOutlineIcon.react"), {
                alt: f,
                color: "ig-success",
                size: 50
            })
        }), e[0] = t) : t = e[0], t
    }

    function h() {
        var e = o("react-compiler-runtime").c(1);
        r("vulture")("vK_wo2FcDBoQSYDySp1_xR9RGwM=");
        var t;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = u.jsx(r("IGDSBox.react"), {
            marginBottom: 6,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                size: "headline2",
                textAlign: "center",
                weight: "light",
                children: d
            })
        }), e[0] = t) : t = e[0], t
    }

    function y(e) {
        var t = o("react-compiler-runtime").c(2),
            n = e.codeAllowlisted;
        r("vulture")("R4iyCrchxOHXH7h76g67PnQrUGE=");
        var a = n ? m : p,
            i;
        return t[0] !== a ? (i = u.jsx(r("IGDSBox.react"), {
            marginBottom: 8,
            paddingX: 2,
            position: "relative",
            children: u.jsx(r("IGDSText.react"), {
                size: "body",
                textAlign: "center",
                weight: "light",
                children: a
            })
        }), t[0] = a, t[1] = i) : i = t[1], i
    }

    function C(e) {
        var t = o("react-compiler-runtime").c(2);
        r("vulture")("AZAvriTg0kjYhCZ9IlIue6MvYd8=");
        var n;
        return t[0] !== e.onClick ? (n = u.jsx(r("IGDSBox.react"), {
            position: "relative",
            children: u.jsx(r("IGDSButton.react"), {
                display: "block",
                label: _,
                onClick: e.onClick
            })
        }), t[0] = e.onClick, t[1] = n) : n = t[1], n
    }
    var b = (function(e) {
        function t() {
            for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
            return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                showLogoutModal: !1
            }, t.$1 = function() {
                t.setState(function(e) {
                    return {
                        showLogoutModal: !e.showLogoutModal
                    }
                })
            }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.render = function() {
            r("vulture")("zMAqdnYadOmVJ1sDFrIZsyQdhus=");
            var e = this.props.codeAllowlisted;
            return u.jsxs(r("PolarisChallengeShell.react"), {
                hideLanguageSwitcher: !0,
                hideSwitchAccountsButton: !0,
                showDesktopNavLogoutLink: !o("PolarisUA").isMobile(),
                step: this.props.step,
                children: [u.jsx(r("PolarisPageMetadata.react"), {
                    id: c,
                    title: d
                }), u.jsxs(r("IGDSBox.react"), {
                    padding: 8,
                    position: "relative",
                    children: [u.jsx(g, {}), u.jsx(h, {}), u.jsx(y, {
                        codeAllowlisted: e
                    }), u.jsx(C, {
                        onClick: this.$1
                    })]
                }), this.state.showLogoutModal && u.jsx(r("PolarisLogoutModal.react"), {
                    onCloseModal: this.$1
                })]
            })
        }, t
    })(u.Component);

    function v(e) {
        var t, n, o = e.challenge.challenge,
            a = r("nullthrows")(o == null ? void 0 : o.fields);
        return {
            codeAllowlisted: !!r("nullthrows")(a.code_whitelisted),
            errors: o == null ? void 0 : o.errors,
            forwardUrl: r("nullthrows")(o == null || (t = o.navigation) == null ? void 0 : t.forward),
            requestInFlight: !!(e != null && (n = e.challenge) != null && n.requestInFlight),
            step: r("nullthrows")(o == null ? void 0 : o.challengeType)
        }
    }
    var S = o("PolarisReactRedux.react").connect(v, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(b);
    l.default = S
}), 226)