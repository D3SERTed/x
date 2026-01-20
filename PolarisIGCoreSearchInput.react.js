__d("PolarisIGCoreSearchInput.react", ["cx", "fbt", "IGDSBox.react", "IGDSSearchPanoOutlineIcon.react", "IGDSSpinner.react", "IGDSXPanoFilledIcon.react", "PolarisIGCoreTextInput.react", "joinClasses", "mergeRefs", "polarisWithForwardRef.react", "react"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = e.createRef,
        m = {
            __className: "_abeh"
        },
        p = u._( /*BTDS*/ "Search"),
        _ = u._( /*BTDS*/ "Clear"),
        f = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.$1 = d(), t.$2 = function(e) {
                    var n = t.props.onBlur;
                    n && n(e)
                }, t.$3 = function(e) {
                    var n = t.props.onFocus;
                    n && n(e)
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.componentDidMount = function() {
                this.props.focusOnMount === !0 && this.$1.current != null && this.$1.current.focus()
            }, n.$4 = function() {
                var e = this.props,
                    t = e.placeholder,
                    n = e.value,
                    o = n.length > 0,
                    a = !o && t != null && t !== "";
                return c.jsxs("div", {
                    className: "_abei _abej",
                    children: [c.jsx(r("IGDSBox.react"), {
                        flex: "none",
                        position: "relative",
                        children: c.jsx(r("IGDSSearchPanoOutlineIcon.react"), {
                            alt: t,
                            color: "ig-secondary-icon",
                            size: 16
                        })
                    }), a && c.jsx("span", {
                        className: "_abel",
                        children: t
                    })]
                })
            }, n.$5 = function() {
                var e = this.props.value.length > 0,
                    t = null;
                return this.props.loading ? t = c.jsx(r("IGDSSpinner.react"), {
                    size: "small"
                }) : e && (t = c.jsx("button", {
                    className: "_aben",
                    onClick: this.props.onClear,
                    children: c.jsx(r("IGDSXPanoFilledIcon.react"), {
                        alt: _,
                        color: "ig-secondary-icon",
                        size: 16
                    })
                })), c.jsx(r("IGDSBox.react"), {
                    alignItems: "center",
                    bottom: !0,
                    justifyContent: "center",
                    marginEnd: 1,
                    position: "absolute",
                    right: !0,
                    top: !0,
                    children: t
                })
            }, n.render = function() {
                var e = this.props,
                    t = e["aria-describedby"],
                    n = e["aria-label"],
                    o = e["aria-labelledby"],
                    a = e.autoFocus,
                    i = e.dangerouslySetClassName,
                    l = e.disabled,
                    s = e.name,
                    u = e.onChange,
                    d = e.onKeyDown,
                    p = e.placeholder,
                    _ = e.readOnly,
                    f = e.required,
                    g = e.value,
                    h = r("joinClasses")("_abeo", i == null ? void 0 : i.__className),
                    y = r("mergeRefs")(this.props.forwardedRef, this.$1);
                return c.jsxs("label", {
                    className: h,
                    children: [c.jsx(r("PolarisIGCoreTextInput.react"), {
                        "aria-describedby": t,
                        "aria-label": n,
                        "aria-labelledby": o,
                        autoCapitalize: "none",
                        autoComplete: "off",
                        autoFocus: a,
                        dangerouslySetClassName: m,
                        disabled: l,
                        name: s,
                        onBlur: this.$2,
                        onChange: u,
                        onFocus: this.$3,
                        onKeyDown: d,
                        placeholder: p,
                        readOnly: _,
                        ref: y,
                        required: f,
                        type: "search",
                        value: g
                    }), this.$4(), this.$5()]
                })
            }, t
        })(c.PureComponent);
    f.defaultProps = {
        loading: !1,
        placeholder: p
    };
    var g = r("polarisWithForwardRef.react")(f);
    l.default = g
}), 226)