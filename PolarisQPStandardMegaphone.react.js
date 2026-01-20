__d("PolarisQPStandardMegaphone.react", ["cx", "IGDSBox.react", "InstagramODS", "PolarisIGCoreButton.react", "PolarisQPHelperModule.react", "PolarisReactRedux.react", "PolarisUA", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e.action,
            a = e.isPrimary,
            i = e.onClick,
            l = a ? 2 : 3,
            s = !a,
            c = (a ? "_a9_v" : "") + (a ? "" : " _a9_w"),
            d;
        t[0] !== c ? (d = {
            __className: c
        }, t[0] = c, t[1] = d) : d = t[1];
        var m;
        t[2] !== n.title.text || t[3] !== i || t[4] !== s || t[5] !== d ? (m = u.jsx(r("PolarisIGCoreButton.react"), {
            borderless: s,
            dangerouslySetClassName: d,
            fullWidth: !0,
            onClick: i,
            children: n.title.text
        }), t[2] = n.title.text, t[3] = i, t[4] = s, t[5] = d, t[6] = m) : m = t[6];
        var p;
        return t[7] !== l || t[8] !== m ? (p = u.jsx(r("IGDSBox.react"), {
            marginTop: l,
            position: "relative",
            children: m
        }), t[7] = l, t[8] = m, t[9] = p) : p = t[9], p
    }
    var d = (function(e) {
        function t() {
            for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
            return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                hideMegaphone: !1
            }, t.$1 = function(e, n, r) {
                n === void 0 && (n = !0), n && t.setState({
                    hideMegaphone: !0
                }), e && e(r)
            }, t.$2 = function(e) {
                e.preventDefault(), t.$1(t.props.onDismissButtonClick, !0, e)
            }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.componentDidMount = function() {
            r("InstagramODS").incr("web.notifications.react_qp_render")
        }, n.render = function() {
            if (this.props.showCookieModal === !0 || this.state.hideMegaphone) return null;
            var e = this.props,
                t = e.body,
                n = e.dismissAction,
                a = e.image,
                i = e.title,
                l = e.type,
                s = l === void 0 ? "default" : l;
            return u.jsx(r("IGDSBox.react"), {
                marginBottom: o("PolarisUA").isMobile() ? 0 : 8,
                position: "relative",
                children: u.jsx("section", {
                    className: "_a9_x" + (s === "loggedOut" ? " _a9_y" : "") + (s === "loggedInHalfSheet" ? " _a9_z" : ""),
                    children: u.jsxs("div", {
                        className: "_a9_-",
                        children: [u.jsx(o("PolarisQPHelperModule.react").QPDismiss, {
                            className: "_a9__",
                            dismissAction: n,
                            onClick: this.$2
                        }), u.jsxs("div", {
                            className: "_aa00",
                            children: [u.jsx(o("PolarisQPHelperModule.react").QPImage, {
                                className: "_aa01",
                                image: a,
                                size: this.props.imageSize
                            }), u.jsxs("span", {
                                className: "_aa02",
                                children: [u.jsx(o("PolarisQPHelperModule.react").QPText, {
                                    className: "_aa03",
                                    text: i
                                }), u.jsx(o("PolarisQPHelperModule.react").QPText, {
                                    className: "_aa04",
                                    text: t
                                })]
                            }), u.jsxs("span", {
                                className: "_aa05",
                                children: [u.jsx(o("PolarisQPHelperModule.react").QPButton, {
                                    Button: c,
                                    callback: this.$1,
                                    onPrimaryButtonClick: this.props.onPrimaryButtonClick,
                                    primaryAction: this.props.primaryAction,
                                    type: "primary"
                                }), u.jsx(o("PolarisQPHelperModule.react").QPButton, {
                                    Button: c,
                                    callback: this.$1,
                                    onSecondaryButtonClick: this.props.onSecondaryButtonClick,
                                    secondaryAction: this.props.secondaryAction,
                                    type: "secondary"
                                })]
                            })]
                        })]
                    })
                })
            })
        }, t
    })(u.Component);

    function m(e) {
        return {
            showCookieModal: e.cookieModal.visible
        }
    }
    var p = o("PolarisReactRedux.react").connect(m)(d);
    l._QPStandardMegaphone = d, l.QPStandardMegaphone = p
}), 98)