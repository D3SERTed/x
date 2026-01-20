__d("PolarisQPCelebBaitDialog.react", ["fbt", "IGCoreDialog.react", "IGDSBox.react", "IGRouter_DO_NOT_USE.react", "MDCXWwwHelpControllerRouteBuilder", "PolarisIGCoreDialogCircleMedia", "PolarisQPHelperModule.react", "URI", "browserHistory_DO_NOT_USE", "isStringNullOrEmpty", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react")),
        d = (function(t) {
            function n() {
                for (var e, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return e = t.call.apply(t, [this].concat(r)) || this, e.state = {
                    hideDialog: !1
                }, e.$3 = function(t) {
                    e.props.primaryAction && (e.$2(e.props.primaryAction), e.props.onPrimaryButtonClick && e.props.onPrimaryButtonClick(t))
                }, e.$4 = function(t) {
                    e.props.secondaryAction && (e.$2(e.props.secondaryAction), e.props.onSecondaryButtonClick && e.props.onSecondaryButtonClick(t))
                }, e.$5 = function() {
                    e.props.dismissAction && (e.$1(), e.props.onDismissButtonClick && e.props.onDismissButtonClick())
                }, babelHelpers.assertThisInitialized(e) || babelHelpers.assertThisInitialized(e)
            }
            babelHelpers.inheritsLoose(n, t);
            var a = n.prototype;
            return a.$1 = function() {
                this.setState({
                    hideDialog: !0
                })
            }, a.$2 = function(t) {
                if (t.dismiss_promotion && this.$1(), t.url) {
                    var e = o("PolarisQPHelperModule.react").getQPDeepLinkUrl(t.url);
                    r("isStringNullOrEmpty")(e) ? o("browserHistory_DO_NOT_USE").redirect(t.url) : this.props.history.push(e)
                }
            }, a.render = function() {
                var t, n;
                if (this.state.hideDialog) return null;
                var a = this.props,
                    i = a.image,
                    l = a.imageSize,
                    u = a.primaryAction,
                    d = a.secondaryAction,
                    m = a.title,
                    p = c.jsx(r("PolarisIGCoreDialogCircleMedia"), {
                        icon: c.jsx(o("PolarisQPHelperModule.react").QPImage, {
                            image: i,
                            size: l
                        })
                    }),
                    _ = c.jsxs(c.Fragment, {
                        children: [c.jsx(r("IGDSBox.react"), {
                            marginBottom: 6,
                            children: s._( /*BTDS*/ "We\u2019re using facial recognition technology to help detect and stop scams that use your image. Learn how we use this technology by choosing Learn more below.")
                        }), c.jsx(r("IGDSBox.react"), {
                            children: s._( /*BTDS*/ "You can turn this off anytime in Accounts Center.")
                        })]
                    });
                return c.jsxs(o("IGCoreDialog.react").IGCoreDialog, {
                    body: _,
                    media: p,
                    onModalClose: this.$5,
                    title: m == null ? void 0 : m.text,
                    children: [u && c.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                        color: "ig-primary-button",
                        onClick: this.$3,
                        children: (t = u.title) == null ? void 0 : t.text
                    }), c.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                        onClick: function(n) {
                            var t, o = (t = r("MDCXWwwHelpControllerRouteBuilder").buildUri({
                                rest: "1265316287987507"
                            }).getQualifiedUri()) == null ? void 0 : t.setDomain("meta.com");
                            o != null && (e || (e = r("URI"))).goURIOnWindow(o, window.open("", "_blank"))
                        },
                        children: s._( /*BTDS*/ "Learn more")
                    }), d && c.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                        onClick: this.$4,
                        children: (n = d.title) == null ? void 0 : n.text
                    })]
                })
            }, n
        })(c.Component),
        m = o("IGRouter_DO_NOT_USE.react").withIGRouter(d);
    l.default = m
}), 226)