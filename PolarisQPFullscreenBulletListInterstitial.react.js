__d("PolarisQPFullscreenBulletListInterstitial.react", ["cx", "fbt", "IGDSAdPanoOutline24Icon.react", "IGDSIconButton.react", "IGDSLicensingPanoOutline24Icon.react", "IGDSMetaLogoPrimaryIcon.react", "IGDSPaymentsPanoOutline24Icon.react", "IGDSShieldPanoOutlineIcon.react", "IGDSUserCirclePrismOutline24Icon.react", "IGDSUsersPrismOutline24Icon.react", "IGDSXPanoOutlineIcon.react", "PolarisFXAccountCenterStrings", "PolarisFastLink.react", "PolarisGenericStrings", "PolarisQPHelperModule.react", "react"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                    hideInterstitial: !1
                }, t.$2 = function(e) {
                    e.preventDefault(), t.$1(t.props.onDismissButtonClick, !0, e)
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.$1 = function(t, n, r) {
                n === void 0 && (n = !0), n && (this.setState({
                    hideInterstitial: !0
                }), this.props.refetchPromotions != null && this.props.refetchPromotions()), t && t(r)
            }, n.render = function() {
                var e, t, n;
                if (this.state.hideInterstitial) return null;
                var a = this.props.bulletList,
                    i = [c.jsx(r("IGDSUserCirclePrismOutline24Icon.react"), {
                        alt: u._( /*BTDS*/ "User circle icon on Accounts Center Interstitial"),
                        color: "ig-primary-text",
                        size: 24
                    }, "user-circle-prism"), c.jsx(r("IGDSUsersPrismOutline24Icon.react"), {
                        alt: u._( /*BTDS*/ "Users icon on Accounts Center Interstitial"),
                        color: "ig-primary-text",
                        size: 24
                    }, "users-prism"), c.jsx(r("IGDSShieldPanoOutlineIcon.react"), {
                        alt: u._( /*BTDS*/ "Shield icon on Accounts Center Interstitial"),
                        color: "ig-primary-text",
                        size: 24
                    }, "shield-pano"), c.jsx(r("IGDSLicensingPanoOutline24Icon.react"), {
                        alt: u._( /*BTDS*/ "Licensing icon on Accounts Center Interstitial"),
                        color: "ig-primary-text",
                        size: 24
                    }, "licensing-pano"), c.jsx(r("IGDSAdPanoOutline24Icon.react"), {
                        alt: u._( /*BTDS*/ "Ad icon on Accounts Center Interstitial"),
                        color: "ig-primary-text",
                        size: 24
                    }, "ad-pano"), c.jsx(r("IGDSPaymentsPanoOutline24Icon.react"), {
                        alt: u._( /*BTDS*/ "Payments icon on Accounts Center Interstitial"),
                        color: "ig-primary-text",
                        size: 24
                    }, "payments-pano")];
                return c.jsx("div", {
                    className: "_a9-g",
                    children: c.jsxs("div", {
                        className: "_a9-h",
                        children: [c.jsx("div", {
                            className: "_a9-i",
                            children: c.jsx(r("IGDSIconButton.react"), {
                                onClick: this.$2,
                                padding: 0,
                                children: c.jsx(r("IGDSXPanoOutlineIcon.react"), {
                                    alt: o("PolarisGenericStrings").CLOSE_TEXT,
                                    color: "ig-primary-text",
                                    size: 16
                                })
                            })
                        }), c.jsx("div", {
                            className: "_a9-j",
                            children: c.jsx(r("IGDSMetaLogoPrimaryIcon.react"), {
                                alt: o("PolarisFXAccountCenterStrings").WATERMARK_FAMILY_APPS_LOGO_ALT,
                                color: "ig-primary-text",
                                size: 60
                            })
                        }), c.jsx(o("PolarisQPHelperModule.react").QPText, {
                            className: "_a9-k",
                            text: this.props.title
                        }), c.jsx("div", {
                            className: "_a9-l",
                            children: c.jsxs("p", {
                                className: "_a9-m",
                                children: [(e = this.props.body) == null ? void 0 : e.text, " ", c.jsx(r("PolarisFastLink.react"), {
                                    className: "_a9-n",
                                    href: (t = this.props.secondaryAction) == null ? void 0 : t.url,
                                    target: "_blank",
                                    children: (n = this.props.secondaryAction) == null ? void 0 : n.title.text
                                })]
                            })
                        }), a != null ? c.jsx("ul", {
                            children: a.map(function(e, t) {
                                return c.jsxs("li", {
                                    className: "_a9-o",
                                    children: [i[t], c.jsx(o("PolarisQPHelperModule.react").QPText, {
                                        className: "_a9-p",
                                        text: {
                                            text: e.title
                                        }
                                    })]
                                }, e.title)
                            })
                        }) : null]
                    })
                })
            }, t
        })(c.Component);
    l.default = d
}), 226)