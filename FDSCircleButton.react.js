__d("FDSCircleButton.react", ["CometPressable.react", "ComponentWithDataAttributes.react", "FDSIcon.react", "MetaConfig", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["color_DEPRECATED", "dataAttributes", "disabled", "dynamicHoverTiltAngle", "dynamicHoverTranslationPercent", "focusable", "icon", "iconRatio", "linkProps", "onFocusIn", "onFocusOut", "onHoverIn", "onHoverOut", "onPress", "onPressIn", "onPressOut", "overlayHoveredStyle", "showDynamicHover", "size", "testid", "testOnly_pressed", "type", "type_DEPRECATED"],
        u, c, d, m = d || (d = o("react")),
        p = {
            pressableOverlayPressed: {
                backgroundColor: "x1lxk4cn",
                $$css: !0
            },
            root: {
                alignItems: "x6s0dn4",
                borderStartStartRadius: "x1iwo8zk",
                borderStartEndRadius: "x1033uif",
                borderEndEndRadius: "x179ill4",
                borderEndStartRadius: "x1b60jn0",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                boxSizing: "x9f619",
                display: "x78zum5",
                justifyContent: "xl56j7k",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                position: "x1n2onr6",
                $$css: !0
            }
        },
        _ = {
            24: {
                height: "xxk0z11",
                width: "xvy4d1p",
                $$css: !0
            },
            28: {
                height: "x1fgtraw",
                width: "xgd8bvy",
                $$css: !0
            },
            32: {
                height: "x10w6t97",
                width: "x1td3qas",
                $$css: !0
            },
            36: {
                height: "xc9qbxq",
                width: "x14qfxbe",
                $$css: !0
            },
            40: {
                height: "x1vqgdyp",
                width: "x100vrsf",
                $$css: !0
            },
            48: {
                height: "xsdox4t",
                width: "x1useyqa",
                $$css: !0
            }
        },
        f = {
            "dark-overlay": {
                backgroundColor: "x18l40ae",
                color: "x14ctfv",
                $$css: !0
            },
            deemphasized: {
                backgroundColor: "xjbqb8w",
                $$css: !0
            },
            "deemphasized-overlay": {
                backgroundColor: "x1hr4nm9",
                $$css: !0
            },
            normal: {
                backgroundColor: "x1qhmfi1",
                $$css: !0
            },
            overlay: {
                backgroundColor: "x9bbmet",
                boxShadow: "x10f5nwc",
                color: "xi81zsa",
                $$css: !0
            },
            "overlay-floating": {
                backgroundColor: "x1l31dnx",
                boxShadow: "x1qeybcx",
                $$css: !0
            },
            "overlay-raised": {
                backgroundColor: "x9bbmet",
                boxShadow: "x1k54i6l",
                color: "xi81zsa",
                $$css: !0
            },
            "primary-background-overlay": {
                backgroundColor: "xtvsq51",
                $$css: !0
            }
        },
        g = {
            "dark-overlay": {
                backgroundColor: "x18l40ae",
                $$css: !0
            },
            deemphasized: {
                backgroundColor: "xjbqb8w",
                $$css: !0
            },
            "deemphasized-overlay": {
                backgroundColor: "x1f2gare",
                $$css: !0
            },
            normal: {
                backgroundColor: "xwcfey6",
                $$css: !0
            },
            overlay: {
                backgroundColor: "x1ahlmzr",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                boxShadow: "xxnfx33",
                color: "x1dntmbh",
                $$css: !0
            },
            "primary-background-overlay": {
                backgroundColor: "xtvsq51",
                $$css: !0
            }
        },
        h = {
            default: {
                backgroundColor: "x1qhmfi1",
                $$css: !0
            },
            disabled: {
                backgroundColor: "xwcfey6",
                $$css: !0
            },
            "primary-deemphasized": {
                backgroundColor: "x1hr4nm9",
                $$css: !0
            },
            "primary-on-color": {
                backgroundColor: "x1l1wi26",
                $$css: !0
            },
            "primary-on-media": {
                backgroundColor: "xyyilqk",
                $$css: !0
            },
            "secondary-on-color": {
                backgroundColor: "x1j2iz3o",
                $$css: !0
            },
            "secondary-on-media": {
                backgroundColor: "x18fn2jl",
                $$css: !0
            }
        },
        y = {
            default: {
                backgroundColor: h.default,
                iconColor: "primary"
            },
            disabled: {
                backgroundColor: h.disabled,
                iconColor: "disabled"
            },
            "primary-deemphasized": {
                backgroundColor: h["primary-deemphasized"],
                iconColor: "primaryDeemphasizedButtonIcon"
            },
            "primary-on-color": {
                backgroundColor: h["primary-on-color"],
                iconColor: "primaryButtonIconOnColor"
            },
            "primary-on-media": {
                backgroundColor: h["primary-on-media"],
                iconColor: "primaryButtonIconOnMedia"
            },
            "secondary-on-color": {
                backgroundColor: h["secondary-on-color"],
                iconColor: "secondaryIconOnColor"
            },
            "secondary-on-media": {
                backgroundColor: h["secondary-on-media"],
                iconColor: "secondaryButtonIconOnMedia"
            }
        },
        C = (u = {}, u[24] = 12, u[28] = 16, u[32] = 16, u[36] = 20, u[40] = 20, u[48] = 24, u),
        b = (c = {}, c[24] = 20, c[28] = 20, c[32] = 24, c[36] = 28, c[40] = 32, c[48] = 32, c);

    function v(t) {
        var n = t.ref,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = o.color_DEPRECATED,
            i = o.dataAttributes,
            l = o.disabled,
            u = l === void 0 ? !1 : l,
            c = o.dynamicHoverTiltAngle,
            d = o.dynamicHoverTranslationPercent,
            f = o.focusable,
            g = o.icon,
            h = o.iconRatio,
            y = o.linkProps,
            v = o.onFocusIn,
            k = o.onFocusOut,
            I = o.onHoverIn,
            T = o.onHoverOut,
            D = o.onPress,
            x = o.onPressIn,
            $ = o.onPressOut,
            P = o.overlayHoveredStyle,
            N = o.showDynamicHover,
            M = o.size,
            w = o.testid,
            A = o.testOnly_pressed,
            F = o.type,
            O = o.type_DEPRECATED,
            B = O === void 0 ? "normal" : O,
            W = babelHelpers.objectWithoutPropertiesLoose(o, s),
            q = i != null ? Object.keys(i).reduce(function(e, t) {
                return e != null && t != null && (e["data-" + t] = i[t]), e
            }, {}) : null,
            U = m.jsx(r("CometPressable.react"), babelHelpers.extends({}, W, {
                disabled: u,
                dynamicHoverTiltAngle: c,
                dynamicHoverTranslationPercent: d,
                focusable: f,
                linkProps: y,
                onFocusIn: v,
                onFocusOut: k,
                onHoverIn: I,
                onHoverOut: T,
                onPress: D,
                onPressIn: x,
                onPressOut: $,
                overlayHoveredStyle: P,
                overlayPressedStyle: p.pressableOverlayPressed,
                overlayRadius: "50%",
                pressedStyleValue: {
                    scale: .96
                },
                ref: n,
                showDynamicHover: N,
                testOnly_pressed: A,
                testid: void 0,
                xstyle: [p.root, _[M], F != null && r("MetaConfig")._("179") ? E(u, F) : L(u, B)],
                children: m.jsx(r("FDSIcon.react"), {
                    color: F != null && r("MetaConfig")._("179") ? R(u, F) : S(u, a, B),
                    icon: g,
                    isDecorative: !0,
                    size: h === "large" ? b[M] : C[M]
                })
            }));
        return q != null ? m.jsx(r("ComponentWithDataAttributes.react"), {
            dataAttributes: i,
            children: U
        }) : U
    }
    v.displayName = v.name + " [from " + i.id + "]";

    function S(e, t, n) {
        return e ? "disabled" : t != null ? t : k(n)
    }

    function R(e, t) {
        var n = e ? y.disabled : y[t];
        return n.iconColor
    }

    function L(e, t) {
        return [f[t], e && g[t === "overlay-raised" || t === "overlay-floating" ? "overlay" : t]]
    }

    function E(e, t) {
        var n = e ? t === "secondary-on-media" ? y[t] : y.disabled : y[t];
        return n.backgroundColor
    }

    function k(e) {
        switch (e) {
            case "primary-background-overlay":
            case "dark-overlay":
                return "white";
            case "deemphasized-overlay":
                return "highlight";
            default:
                return "primary"
        }
    }
    var I = v;
    l.default = I
}), 98)