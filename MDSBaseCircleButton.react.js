__d("MDSBaseCircleButton.react", ["ComponentWithDataAttributes.react", "MDSIcon.react", "MDSPressable.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["color", "dataAttributes", "disabled", "focusable", "icon", "iconRatio", "label", "linkProps", "onFocusIn", "onFocusOut", "onHoverIn", "onHoverOut", "onPress", "onPressIn", "onPressOut", "overlayHoveredStyle", "size", "testid", "testOnly_pressed", "type"],
        u, c, d, m = d || (d = o("react")),
        p = {
            pressableOverlayPressed: {
                backgroundColor: "x1lxk4cn",
                $$css: !0
            },
            pressed: {
                transform: "x1n5d1j9",
                $$css: !0
            },
            root: {
                alignItems: "x6s0dn4",
                borderStartStartRadius: "x1rl75mt",
                borderStartEndRadius: "x19t5iym",
                borderEndEndRadius: "xz7t8uv",
                borderEndStartRadius: "x13xmedi",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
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
            green: {
                backgroundColor: "x2h9iz9",
                $$css: !0
            },
            normal: {
                backgroundColor: "x10ltxyv",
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
                backgroundColor: "x1iyvwtf",
                boxShadow: "xqqgvjq",
                color: "xi81zsa",
                $$css: !0
            },
            "primary-background-overlay": {
                backgroundColor: "xtvsq51",
                $$css: !0
            },
            red: {
                backgroundColor: "x18tkn2g",
                $$css: !0
            },
            "secondary-on-media": {
                backgroundColor: "x182fuwn",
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
            green: {
                backgroundColor: "xwcfey6",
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
            },
            red: {
                backgroundColor: "xwcfey6",
                $$css: !0
            },
            "secondary-on-media": {
                backgroundColor: "xwcfey6",
                $$css: !0
            }
        },
        h = (u = {}, u[24] = 12, u[28] = 16, u[32] = 16, u[36] = 20, u[40] = 20, u),
        y = (c = {}, c[24] = 20, c[28] = 20, c[32] = 24, c[36] = 28, c[40] = 32, c);

    function C(t) {
        var n = t.ref,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = o.color,
            i = o.dataAttributes,
            l = o.disabled,
            u = l === void 0 ? !1 : l,
            c = o.focusable,
            d = o.icon,
            C = o.iconRatio,
            v = o.label,
            S = o.linkProps,
            R = o.onFocusIn,
            L = o.onFocusOut,
            E = o.onHoverIn,
            k = o.onHoverOut,
            I = o.onPress,
            T = o.onPressIn,
            D = o.onPressOut,
            x = o.overlayHoveredStyle,
            $ = o.size,
            P = o.testid,
            N = o.testOnly_pressed,
            M = o.type,
            w = M === void 0 ? "normal" : M,
            A = babelHelpers.objectWithoutPropertiesLoose(o, s),
            F = m.jsx(r("MDSPressable.react"), babelHelpers.extends({}, A, {
                "aria-label": v,
                disabled: u,
                display: "inline",
                focusable: c,
                linkProps: S,
                onFocusIn: R,
                onFocusOut: L,
                onHoverIn: E,
                onHoverOut: k,
                onPress: I,
                onPressIn: T,
                onPressOut: D,
                overlayHoveredStyle: x,
                overlayPressedStyle: p.pressableOverlayPressed,
                overlayRadius: "50%",
                ref: n,
                testOnly_pressed: N,
                testid: void 0,
                xstyle: function(t) {
                    var e = t.pressed;
                    return [p.root, _[$], f[w], u && g[w === "overlay-raised" || w === "overlay-floating" ? "overlay" : w], e && p.pressed]
                },
                children: m.jsx(r("MDSIcon.react"), {
                    color: u ? "disabled" : a != null ? a : b(w),
                    icon: d,
                    isDecorative: !0,
                    size: C === "large" ? y[$] : h[$]
                })
            }));
        return m.jsx(r("ComponentWithDataAttributes.react"), {
            dataAttributes: i,
            children: F
        })
    }
    C.displayName = C.name + " [from " + i.id + "]";

    function b(e) {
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
    l.default = C
}), 98)