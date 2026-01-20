__d("BaseCheckbox.react", ["BaseFocusRing.react", "BaseInput.react", "BaseView.react", "Locale", "react", "stylex", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "ref", "variant", "xstyle", "indeterminate", "suppressFocusRing", "testid"],
        s, u, c = u || (u = o("react")),
        d = u,
        m = d.useLayoutEffect,
        p = d.useRef,
        _ = d.useState,
        f = o("Locale").isRTL(),
        g = {
            checkbox: {
                cursor: "x1ypdohk",
                height: "x5yr21d",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginBottom: "xat24cr",
                marginInlineStart: "x1lziwak",
                opacity: "x1w3u9th",
                outline: "x1a2a7pz",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                position: "x10l6tqk",
                top: "x13vifvy",
                width: "xh8yej3",
                $$css: !0
            },
            icon: {
                paddingTop: "x1nn3v0j",
                paddingInlineEnd: "x14vy60q",
                paddingBottom: "x1120s5i",
                paddingInlineStart: "xyiysdx",
                $$css: !0
            },
            inlineFlex: {
                display: "x3nfvp2",
                $$css: !0
            },
            labelRTL: {
                transformOrigin: "x1h1bmdg",
                $$css: !0
            },
            wrapper: {
                position: "x1n2onr6",
                $$css: !0
            }
        };

    function h(t) {
        var n, o, a = t.children,
            i = t.ref,
            l = t.variant,
            u = t.xstyle,
            d = t.indeterminate,
            h = d === void 0 ? !1 : d,
            y = t.suppressFocusRing,
            C = t.testid,
            b = babelHelpers.objectWithoutPropertiesLoose(t, e),
            v = p(null),
            S = _(!1),
            R = S[0],
            L = S[1],
            E = (n = b.checked) != null ? n : !1,
            k = (o = b.disabled) != null ? o : !1;
        m(function() {
            v.current != null && (v.current.indeterminate = h)
        }, [h]);
        var I = r("useMergeRefs")(i, v),
            T = function(t) {
                if (l == null) return null;
                var e = E ? l.iconChecked : l.iconUnchecked;
                return c.jsx("div", babelHelpers.extends({}, (s || (s = r("stylex"))).props([g.inlineFlex, l == null ? void 0 : l.xstyleConfig.iconWrapper, E && (l == null ? void 0 : l.xstyleConfig.iconCheckedWrapper), R && (l == null ? void 0 : l.xstyleConfig.iconFocusedWrapper), k && (l == null ? void 0 : l.xstyleConfig.iconDisabledWrapper), k && E && (l == null ? void 0 : l.xstyleConfig.iconDisabledCheckedWrapper)]), {
                    suppressHydrationWarning: !0,
                    children: c.jsx("div", babelHelpers.extends({}, s.props([t, g.icon, l.xstyleConfig.icon]), {
                        suppressHydrationWarning: !0,
                        children: e != null && c.jsx(e, {
                            height: "100%",
                            width: "100%"
                        })
                    }))
                }))
            },
            D = function(t) {
                return c.jsxs(r("BaseView.react"), {
                    role: "none",
                    testid: void 0,
                    xstyle: [g.wrapper, l != null ? l == null ? void 0 : l.xstyleConfig.checkboxWrapper : t, u],
                    children: [T(t), l != null ? c.jsx("div", babelHelpers.extends({}, (s || (s = r("stylex"))).props([g.inlineFlex, l == null ? void 0 : l.xstyleConfig.labelWrapper]), {
                        children: a
                    })) : a, c.jsx(r("BaseInput.react"), babelHelpers.extends({}, b, {
                        "aria-checked": h ? "mixed" : E != null ? E : !1,
                        ref: I,
                        type: "checkbox",
                        xstyle: [g.checkbox, l == null ? void 0 : l.xstyleConfig.checkbox, k && (l == null ? void 0 : l.xstyleConfig.checkboxDisabled)]
                    }))]
                })
            };
        return c.jsx(r("BaseFocusRing.react"), {
            focusRingPosition: l != null ? "inset" : void 0,
            onFocusVisibleChange: L,
            children: function(t) {
                return c.jsx(c.Fragment, {
                    children: l != null ? c.jsx("label", babelHelpers.extends({}, (s || (s = r("stylex"))).props([f && g.labelRTL, l == null ? void 0 : l.xstyleConfig.label, k === !0 && (l == null ? void 0 : l.xstyleConfig.labelDisabled)]), {
                        htmlFor: b.id,
                        suppressHydrationWarning: !0,
                        children: D(t)
                    })) : D(t)
                })
            }
        })
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 98)