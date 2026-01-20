__d("PolarisQPFullscreenInterstitial.react", ["cx", "IGDSBox.react", "IGDSIconButton.react", "IGDSXPanoOutlineIcon.react", "PolarisGenericStrings", "PolarisIGCoreButton.react", "PolarisQPHelperModule.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useCallback;

    function d(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.action,
            a = e.isPrimary,
            i = e.onClick,
            l;
        t[0] !== i ? (l = function(t) {
            i(), t.preventDefault()
        }, t[0] = i, t[1] = l) : l = t[1];
        var s = l,
            c = !a,
            d;
        return t[2] !== n.title.text || t[3] !== s || t[4] !== c ? (d = u.jsx(r("PolarisIGCoreButton.react"), {
            borderless: c,
            fullWidth: !0,
            onClick: s,
            children: n.title.text
        }), t[2] = n.title.text, t[3] = s, t[4] = c, t[5] = d) : d = t[5], d
    }
    var m = (function(e) {
        function t() {
            for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
            return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                hideInterstitial: !1
            }, t.$1 = function(e, n, r) {
                n === void 0 && (n = !0), n && t.setState({
                    hideInterstitial: !0
                }), e && e(r)
            }, t.$2 = function(e) {
                e.preventDefault(), t.$1(t.props.onDismissButtonClick, !0, e)
            }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.render = function() {
            return this.state.hideInterstitial ? null : u.jsx("div", {
                className: "_a9_4",
                children: u.jsxs("div", {
                    className: "_a9_5",
                    children: [u.jsx("div", {
                        className: "_aqt-",
                        children: u.jsx(r("IGDSIconButton.react"), {
                            onClick: this.$2,
                            padding: 0,
                            children: u.jsx(r("IGDSXPanoOutlineIcon.react"), {
                                alt: o("PolarisGenericStrings").CLOSE_TEXT,
                                color: "ig-primary-text",
                                size: 16
                            })
                        })
                    }), u.jsx(o("PolarisQPHelperModule.react").QPImage, {
                        className: "_a9_6",
                        image: this.props.image,
                        size: this.props.imageSize
                    }), u.jsx(o("PolarisQPHelperModule.react").QPText, {
                        className: "_a9_7",
                        text: this.props.title
                    }), u.jsx(o("PolarisQPHelperModule.react").QPText, {
                        className: "_a9_8",
                        text: this.props.body
                    }), u.jsx(o("PolarisQPHelperModule.react").QPButton, {
                        Button: d,
                        callback: this.$1,
                        onPrimaryButtonClick: this.props.onPrimaryButtonClick,
                        primaryAction: this.props.primaryAction,
                        type: "primary"
                    }), u.jsx(r("IGDSBox.react"), {
                        margin: 2,
                        position: "relative",
                        children: u.jsx(o("PolarisQPHelperModule.react").QPButton, {
                            Button: d,
                            callback: this.$1,
                            onSecondaryButtonClick: this.props.onSecondaryButtonClick,
                            secondaryAction: this.props.secondaryAction,
                            type: "secondary"
                        })
                    })]
                })
            })
        }, t
    })(u.Component);
    l.default = m
}), 98)