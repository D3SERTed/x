__d("PolarisFacebookLoginForm.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "PolarisAuthActionConstants", "PolarisAuthConstants", "PolarisAuthStrings", "PolarisIGCoreButton.react", "PolarisIGCoreText", "PolarisLoggedOutCtaImpressionLogger", "PolarisLoginActionConstants", "PolarisLoginLogger", "XPolarisEmailSignupControllerRouteBuilder", "polarisLogAction", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.$1 = function(e, n) {
                    e.preventDefault(), t.props.onSwitchAccountsClick(n)
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.componentDidMount = function() {
                r("polarisLogAction")("facebookLoginFormDisplayed"), o("PolarisLoginLogger").logLoginEvent({
                    event_name: "fb_login_form_load",
                    fbconnect_status: this.props.fbConnectStatus,
                    login_type: "fbconnect"
                }), o("PolarisLoggedOutCtaImpressionLogger").logLoggedOutCtaImpressionEvent("auth_form", this.props.pageID)
            }, n.$2 = function() {
                var e, t;
                return this.props.errorMessage != null && this.props.errorMessage !== "" && (e = this.props.errorMessage, t = "xkmlbd1 x1qoy3rc xdj266r xyu1916 xat24cr xbt2mb3 xexx8yu xf159sx xx6bls6 xe2zdcy xxymvpz"), e == null || e === "" || e === o("PolarisLoginActionConstants").FB_SSO_DISABLED ? null : u.jsx("div", {
                    className: t,
                    children: u.jsx("p", {
                        "aria-atomic": "true",
                        id: "errorAlert",
                        role: "alert",
                        children: e
                    }, "message")
                })
            }, n.$3 = function() {
                var e = this,
                    t = this.props.accountInfo.profilePictureUrl,
                    n = this.props.accountInfo.username,
                    o = this.props.requestInFlight;
                return u.jsx(r("IGDSBox.react"), {
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    children: u.jsx(r("PolarisIGCoreButton.react"), {
                        borderless: !0,
                        onClick: function(r) {
                            return e.props.onRequestLogin(n, r)
                        },
                        children: u.jsx("img", babelHelpers.extends({
                            alt: s._( /*BTDS*/ "{username}'s profile picture", [s._param("username", n)])
                        }, {
                            0: {
                                className: "x1ekkm8c x1143rjc xum4auv xj21bgg x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x1m2trrv xxy3q5o x119j0k9 x1ynp9ky x1lliihq xln7xf2 xk390pu xpyat2d x1anpbxc x11t971q xyorhqc xvc5jky xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf x1exxlbk"
                            },
                            1: {
                                className: "x1ekkm8c x1143rjc xum4auv xj21bgg x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x1m2trrv xxy3q5o x119j0k9 x1ynp9ky x1lliihq xln7xf2 xk390pu xpyat2d x1anpbxc x11t971q xyorhqc xvc5jky xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf x1exxlbk xz5rk10"
                            }
                        } [!!o << 0], {
                            src: t
                        }))
                    })
                })
            }, n.render = function() {
                var e = this,
                    t = this.props.accountInfo,
                    n = s._( /*BTDS*/ "Continue as {username}", [s._param("username", t.username)]);
                return u.jsxs("div", {
                    className: "x78zum5 xdt5ytf",
                    children: [this.$2(), this.$3(), u.jsx(r("IGDSBox.react"), {
                        marginBottom: 4,
                        marginEnd: "auto",
                        marginStart: "auto",
                        marginTop: 4,
                        maxWidth: "100%",
                        minWidth: 120,
                        position: "relative",
                        width: "intrinsic",
                        children: u.jsx(r("PolarisIGCoreButton.react"), {
                            loading: this.props.requestInFlight,
                            onClick: function(r) {
                                return e.props.onRequestLogin(t.username, r)
                            },
                            children: u.jsx(r("IGDSBox.react"), {
                                paddingX: 4,
                                position: "relative",
                                children: u.jsx(r("PolarisIGCoreText").BodyEmphasized, {
                                    color: "web-always-white",
                                    display: "truncated",
                                    zeroMargin: !0,
                                    children: n
                                })
                            })
                        })
                    }), u.jsx("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xcxhlts x14z9mp x1fqp7bg x1lziwak xexx8yu xp48ta0 x18d9i69 xtssl2i x1n2onr6 x2b8uid x11njtxf",
                        children: u.jsxs("span", {
                            className: "x972fbf x10w94by x1qhh985 x14e42zd x5n08af xt0psk2 xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf",
                            children: [o("PolarisAuthStrings").notUsernameText(t.username), " ", this.props.pageType === o("PolarisAuthConstants").AuthPageType.Signup ? u.jsx(r("IGDSButton.react"), {
                                display: "block",
                                href: r("XPolarisEmailSignupControllerRouteBuilder").buildURL({}),
                                label: s._( /*BTDS*/ "Sign Up"),
                                onClick: function(n) {
                                    return e.$1(n, o("PolarisAuthActionConstants").AUTH.signup)
                                },
                                variant: "primary_link"
                            }) : u.jsx(r("IGDSButton.react"), {
                                display: "block",
                                label: s._( /*BTDS*/ "Switch accounts"),
                                onClick: function(n) {
                                    return e.$1(n, o("PolarisAuthActionConstants").AUTH.login)
                                },
                                variant: "primary_link"
                            })]
                        })
                    })]
                })
            }, t
        })(u.Component);
    l.default = c
}), 226)