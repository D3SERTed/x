__d("PolarisIGCorePhoneNumberInput.react", ["cx", "fbt", "IGCoreModal.react", "IGDSBox.react", "IGDSChevronDownPanoOutline24Icon.react", "IGDSDivider.react", "IGDSText.react", "ISOCountryCode", "PolarisAssetManagerGlyphMapping", "PolarisGenericStrings", "PolarisIGCoreBox", "PolarisIGCoreButton.react", "PolarisIGCoreIconButton.react", "PolarisIGCoreModalHeader.react", "PolarisIGCoreTextInput.react", "PolarisIGVirtualList.react", "gkx", "memoizeWithArgs", "react"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = r("memoizeWithArgs")(function(e, t, n) {
            return Array.from(t.entries()).filter(function(t) {
                var o = t[0],
                    a = t[1],
                    i = n[r("ISOCountryCode")[o]];
                return i ? !!(e === "" || o.toUpperCase().includes(e) || i.toUpperCase().includes(e)) : !1
            })
        }, function(e) {
            return e
        }),
        m = c.memo(function(t) {
            return c.jsx(r("PolarisIGCoreBox"), {
                dangerouslySetClassName: t.isFirst ? void 0 : {
                    __className: "_aa89"
                },
                height: p,
                marginEnd: 4,
                marginStart: 4,
                children: c.jsx("button", {
                    className: "_aa8a",
                    onClick: t.onChangeCountryCode,
                    type: "button",
                    children: c.jsxs(r("IGDSBox.react"), {
                        alignItems: "center",
                        direction: "row",
                        justifyContent: "between",
                        position: "relative",
                        children: [c.jsx(r("IGDSText.react"), {
                            children: t.countryName
                        }), c.jsx(r("IGDSText.react"), {
                            color: "secondaryText",
                            children: "+" + t.phoneCode
                        })]
                    })
                })
            })
        }),
        p = 54,
        _ = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                    filterText: "",
                    showCountryCodeSelector: !1
                }, t.$1 = function(e) {
                    var n = t.props.onBlur;
                    n && n(e)
                }, t.$2 = function(e) {
                    var n = t.props.onFocus;
                    n && n(e)
                }, t.$3 = function(e) {
                    var n = t.props.onFocusCountryCode;
                    n && n(e)
                }, t.onCloseModal = function() {
                    t.setState({
                        showCountryCodeSelector: !1
                    })
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.displayPhoneCode = function(t) {
                return t == null ? "" : t.code + " +" + t.phoneCode
            }, n.getListOption = function(t) {
                var e = this;
                return function(n) {
                    var o = n.index,
                        a = t[o],
                        i = a[0],
                        l = a[1];
                    return c.jsx(m, {
                        countryCodeValue: i,
                        countryName: e.props.countryNamesMap[r("ISOCountryCode")[i]],
                        isFirst: o === 0,
                        onChangeCountryCode: function() {
                            e.props.onChangeCountryCode({
                                code: i,
                                phoneCode: l
                            }), e.onCloseModal()
                        },
                        phoneCode: l
                    }, i)
                }
            }, n.render = function() {
                var e = this,
                    t, n, a, i, l = this.props,
                    s = l["aria-describedby"],
                    m = l["aria-label"],
                    _ = l["aria-labelledby"],
                    f = l.backgroundColor,
                    g = l.disabled,
                    h = l.endAdornment,
                    y = l.hasError,
                    C = l.maxLength,
                    b = l.onChange,
                    v = l.onKeyDown,
                    S = l.placeholder,
                    R = l.readOnly,
                    L = l.required,
                    E = l.style,
                    k = l.value,
                    I = r("gkx")("19881"),
                    T = this.props.isNuxStepV2 === !0 ? c.jsx("div", {
                        className: "_aa8b",
                        children: c.jsx(r("PolarisIGCoreButton.react"), {
                            borderless: !0,
                            onClick: function() {
                                return e.setState({
                                    showCountryCodeSelector: !0
                                })
                            },
                            children: c.jsxs(r("IGDSBox.react"), {
                                alignItems: "center",
                                direction: "row",
                                minWidth: 75,
                                children: [c.jsx(r("IGDSBox.react"), {
                                    marginEnd: 1,
                                    children: c.jsxs(r("IGDSText.react"), {
                                        color: "primaryText",
                                        weight: "normal",
                                        zeroMargin: !0,
                                        children: [(t = (n = this.props.countryCode) == null ? void 0 : n.code) != null ? t : "", " +", (a = (i = this.props.countryCode) == null ? void 0 : i.phoneCode) != null ? a : ""]
                                    })
                                }), c.jsx(r("IGDSBox.react"), {
                                    alignItems: "end",
                                    flex: "grow",
                                    justifyContent: "end",
                                    children: c.jsx(r("IGDSChevronDownPanoOutline24Icon.react"), {
                                        alt: o("PolarisGenericStrings").DOWN_CHEVRON_ALT,
                                        color: "ig-primary-icon",
                                        size: 12
                                    })
                                })]
                            })
                        })
                    }) : c.jsx("div", {
                        className: "_aa8b",
                        children: I ? c.jsx(r("PolarisIGCoreButton.react"), {
                            borderless: !0,
                            onClick: function() {
                                return e.setState({
                                    showCountryCodeSelector: !0
                                })
                            },
                            children: c.jsx(r("IGDSText.react"), {
                                color: "primaryButtonText",
                                weight: "normal",
                                zeroMargin: !0,
                                children: this.displayPhoneCode(this.props.countryCode)
                            })
                        }) : c.jsx(r("PolarisIGCoreButton.react"), {
                            borderless: !0,
                            color: "ig-secondary-button",
                            onClick: function() {
                                return e.setState({
                                    showCountryCodeSelector: !0
                                })
                            },
                            children: c.jsx(r("IGDSText.react"), {
                                color: "primaryButton",
                                weight: "semibold",
                                zeroMargin: !0,
                                children: this.displayPhoneCode(this.props.countryCode)
                            })
                        })
                    }),
                    D = d(this.state.filterText.toUpperCase(), this.props.countryCodesMap, this.props.countryNamesMap),
                    x = u._( /*BTDS*/ "Select Country");
                return c.jsxs(c.Fragment, {
                    children: [this.state.showCountryCodeSelector && c.jsxs(r("IGCoreModal.react"), {
                        "aria-label": x,
                        dangerouslySetClassName: {
                            __className: "_aa8c"
                        },
                        onClose: this.onCloseModal,
                        size: "large",
                        children: [" ", c.jsx(r("PolarisIGCoreModalHeader.react"), {
                            onClose: this.onCloseModal,
                            children: x
                        }), c.jsxs(r("IGDSBox.react"), {
                            position: "relative",
                            children: [c.jsx(r("IGDSBox.react"), {
                                marginEnd: 2,
                                marginStart: 2,
                                position: "relative",
                                children: c.jsx(r("PolarisIGCoreTextInput.react"), {
                                    backgroundColor: "transparent",
                                    name: "filter",
                                    onChange: function(n) {
                                        return e.setState({
                                            filterText: n.target.value
                                        })
                                    },
                                    onFocus: this.$3,
                                    placeholder: u._( /*BTDS*/ "Country name or code"),
                                    startAdornment: c.jsx(r("PolarisIGCoreIconButton.react"), {
                                        alt: o("PolarisGenericStrings").SEARCH_TEXT,
                                        icon: o("PolarisAssetManagerGlyphMapping").ICONS.SEARCH_OUTLINE_24_GREY9
                                    }),
                                    style: "borderless",
                                    type: "search",
                                    value: this.state.filterText
                                })
                            }), c.jsx(r("IGDSDivider.react"), {}), c.jsx(r("PolarisIGVirtualList.react"), {
                                className: "_aa8d",
                                containerSize: "auto",
                                estimatedItemSize: p,
                                itemCount: D.length,
                                renderer: this.getListOption(D)
                            })]
                        })]
                    }), c.jsx(r("PolarisIGCoreTextInput.react"), {
                        "aria-describedby": s,
                        "aria-label": m,
                        "aria-labelledby": _,
                        autoComplete: "tel",
                        backgroundColor: f,
                        dangerouslySetClassName: {
                            __className: this.props.isNuxStepV2 === !0 ? "_aup2" : "_aa8e"
                        },
                        disabled: g,
                        endAdornment: h,
                        hasError: y,
                        maxLength: C,
                        name: "phone",
                        onBlur: this.$1,
                        onChange: b,
                        onFocus: this.$2,
                        onKeyDown: v,
                        placeholder: S,
                        readOnly: R,
                        required: L,
                        startAdornment: T,
                        style: E,
                        type: "tel",
                        value: k
                    })]
                })
            }, t
        })(c.Component);
    l.default = _
}), 226)