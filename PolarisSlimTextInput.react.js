__d("PolarisSlimTextInput.react", ["fbt", "IGDSBox.react", "PolarisIGCoreButton.react", "PolarisLabeledTextInput.react", "react", "stylex"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["accepted", "canRefresh", "className", "disabled", "errorMessage", "hasError", "isPasswordHidden", "isRedesignedSignupFieldInput", "omitErrorMarginBottom", "onFocus", "onPasswordToggle", "onRefresh", "showPasswordToggleLink"],
        u, c, d = c || (c = o("react")),
        m = {
            disabled: {
                backgroundColor: "x19g9edo",
                color: "x1roi4f4",
                $$css: !0
            },
            inputError: {
                borderTopColor: "xplnoro",
                borderInlineEndColor: "x1mrmp0p",
                borderBottomColor: "x11j5czd",
                borderInlineStartColor: "x1d24mgy",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                $$css: !0
            },
            inputFocused: {
                borderTopColor: "x11f1dot",
                borderInlineEndColor: "x1lpj336",
                borderBottomColor: "x1ii8w9m",
                borderInlineStartColor: "x1c5q3k4",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                $$css: !0
            },
            redesigned: {
                backgroundColor: "x7r02ix",
                borderTopColor: "x1yvgwvq",
                borderInlineEndColor: "xjd31um",
                borderBottomColor: "x1ixjvfu",
                borderInlineStartColor: "xwt6s21",
                borderStartStartRadius: "x1obq294",
                borderStartEndRadius: "x5a5i1n",
                borderEndEndRadius: "xde0f50",
                borderEndStartRadius: "x15x8krk",
                $$css: !0
            },
            redesignedFocused: {
                borderTopColor: "x19gtwsn",
                borderInlineEndColor: "xhpglom",
                borderBottomColor: "x1xp9za0",
                borderInlineStartColor: "x1fqc88y",
                $$css: !0
            },
            root: {
                alignItems: "x6s0dn4",
                backgroundColor: "xnz67gz",
                borderTopColor: "x19gtwsn",
                borderInlineEndColor: "xhpglom",
                borderBottomColor: "x1xp9za0",
                borderInlineStartColor: "x1fqc88y",
                borderStartStartRadius: "x1fqc64z",
                borderStartEndRadius: "xs83zq4",
                borderEndEndRadius: "xt6ovg4",
                borderEndStartRadius: "x1ru8ea5",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                boxSizing: "x9f619",
                color: "x5n08af",
                display: "x78zum5",
                flexDirection: "x1q0g3np",
                fontSize: "xvs91rp",
                position: "x1n2onr6",
                width: "xh8yej3",
                $$css: !0
            }
        },
        p = (function(t) {
            function n() {
                for (var e, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return e = t.call.apply(t, [this].concat(r)) || this, e.state = {
                    inputFocused: !1
                }, e.$2 = function(t) {
                    e.props.onFocus && e.props.onFocus(t), e.setState({
                        inputFocused: !0
                    })
                }, e.$3 = function() {
                    e.setState({
                        inputFocused: !1
                    })
                }, babelHelpers.assertThisInitialized(e) || babelHelpers.assertThisInitialized(e)
            }
            babelHelpers.inheritsLoose(n, t);
            var o = n.prototype;
            return o.$4 = function() {
                var e = this.props,
                    t = e.accepted,
                    n = e.canRefresh,
                    r = e.hasError,
                    o = e.showPasswordToggleLink,
                    a = [];
                return t === !0 ? a.push(d.jsx("span", {
                    className: "xo3uz88 x1twbzvy xiy17q3 x17rw0jw x17z2i9w xnsbi7g x1quspbi xermsev x972fbf x10w94by x1qhh985 x14e42zd xjb2p0i xk390pu xdj266r x14z9mp xat24cr x13fj5qh xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf"
                }, "accepted")) : r === !0 && a.push(d.jsx("span", {
                    className: "xo3uz88 x1nxxyus xiy17q3 x17rw0jw x17z2i9w xnsbi7g x1mb7f8p xermsev x972fbf x10w94by x1qhh985 x14e42zd xjb2p0i xk390pu xdj266r x14z9mp xat24cr x13fj5qh xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf"
                }, "error")), o === !0 && a.push(this.$5()), n === !0 && a.push(this.$6()), a
            }, o.$6 = function() {
                return d.jsx(r("IGDSBox.react"), {
                    marginStart: 2,
                    position: "relative",
                    children: d.jsx(r("PolarisIGCoreButton.react"), {
                        borderless: !0,
                        onClick: this.props.onRefresh,
                        children: d.jsx("span", {
                            className: "xo3uz88 xcdibw7 xiy17q3 x17rw0jw x1kl0l3y xnsbi7g x1hu2l8e xermsev x1lliihq x6ikm8r x10wlt62 xevxmoj xuxw1ft",
                            children: s._( /*BTDS*/ "Refresh suggestion")
                        })
                    })
                }, "refresh")
            }, o.$5 = function() {
                var e = this.props.isPasswordHidden;
                return d.jsx(r("IGDSBox.react"), {
                    marginStart: 2,
                    position: "relative",
                    children: d.jsx(r("PolarisIGCoreButton.react"), {
                        borderless: !0,
                        color: "ig-secondary-button",
                        onClick: this.props.onPasswordToggle,
                        children: e === !0 ? s._( /*BTDS*/ "Show") : s._( /*BTDS*/ "Hide")
                    })
                }, "toggle-password")
            }, o.$7 = function() {
                var e, t;
                return (e = (t = this.props).onError) == null || e.call(t), d.jsx("div", babelHelpers.extends({}, {
                    0: {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 xxk16z8 x78zum5 xdt5ytf x2lah0s x1fhwpqd x1gslohp x14z9mp xat24cr x13fj5qh xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf"
                    },
                    1: {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 xxk16z8 x78zum5 xdt5ytf x2lah0s x1fhwpqd x1gslohp x14z9mp x13fj5qh xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf x1e56ztr"
                    }
                } [(this.props.omitErrorMarginBottom !== !0) << 0], {
                    children: this.props.errorMessage
                }))
            }, o.render = function() {
                var t = this,
                    n = this.props,
                    o = n.accepted,
                    a = n.canRefresh,
                    i = n.className,
                    l = n.disabled,
                    s = n.errorMessage,
                    c = n.hasError,
                    p = n.isPasswordHidden,
                    _ = n.isRedesignedSignupFieldInput,
                    f = n.omitErrorMarginBottom,
                    g = n.onFocus,
                    h = n.onPasswordToggle,
                    y = n.onRefresh,
                    C = n.showPasswordToggleLink,
                    b = babelHelpers.objectWithoutPropertiesLoose(n, e),
                    v = this.state.inputFocused,
                    S = c === !0 && s != null && s !== "",
                    R = this.$4(),
                    L = (u || (u = r("stylex")))(m.root, _ === !0 && m.redesigned, v && _ !== !0 && m.inputFocused, v && _ === !0 && m.redesignedFocused, S && m.inputError, !!l && m.disabled);
                return d.jsxs("div", {
                    className: i,
                    children: [d.jsxs("div", {
                        className: L,
                        children: [d.jsx(r("PolarisLabeledTextInput.react"), babelHelpers.extends({}, b, {
                            disabled: l,
                            isInputFocused: v && !!this.props.isInputFocused,
                            isRedesignedSignupFieldInput: _,
                            onBlur: this.$3,
                            onFocus: this.$2,
                            ref: function(n) {
                                return t.$1 = n
                            },
                            slimTextInputCol: !0
                        })), d.jsx("div", {
                            className: "x6s0dn4 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdl72j9 x1q0g3np x1c4vz4f x2lah0s xk390pu x5yr21d xdj266r x14z9mp xat24cr x1lziwak xexx8yu x18d9i69 x1c1uobl xf159sx x1n2onr6 xxymvpz",
                            children: R
                        })]
                    }), S && this.$7()]
                })
            }, o.focus = function() {
                this.$1 && this.$1.focus()
            }, n
        })(d.Component);
    l.default = p
}), 226)