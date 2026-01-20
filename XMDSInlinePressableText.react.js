__d("XMDSInlinePressableText.react", ["fbt", "BaseInlinePressable.react", "MetaBrandArrowUpDiagonalRightSquareFilled24Icon.react", "MetaBrandArrowUpDiagonalRightSquareOutline24Icon.react", "XMDSTextStyleContext.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["ref", "ariaLabel", "children", "color", "disabled", "linkProps", "onFocusIn", "onFocusOut", "onHoverIn", "onHoverOut", "onPress", "onPressIn", "testid", "xstyle"],
        u, c = u || (u = o("react")),
        d = u.useContext,
        m = {
            emphasizeBody: {
                fontWeight: "x95da8x",
                $$css: !0
            },
            emphasizeMeta: {
                fontWeight: "x1vqvvx9",
                $$css: !0
            }
        };

    function p(t) {
        var n = t.ref,
            o = t.ariaLabel,
            a = t.children,
            i = t.color,
            l = i === void 0 ? "emphasized" : i,
            u = t.disabled,
            m = t.linkProps,
            p = t.onFocusIn,
            f = t.onFocusOut,
            g = t.onHoverIn,
            h = t.onHoverOut,
            y = t.onPress,
            C = t.onPressIn,
            b = t.testid,
            v = t.xstyle,
            S = babelHelpers.objectWithoutPropertiesLoose(t, e),
            R = d(r("XMDSTextStyleContext.react")),
            L = S.isExternal === !0 ? r(R === "body" ? "MetaBrandArrowUpDiagonalRightSquareOutline24Icon.react" : "MetaBrandArrowUpDiagonalRightSquareFilled24Icon.react") : S.icon != null ? S.icon : null;
        return c.jsxs(r("BaseInlinePressable.react"), {
            ariaLabel: o,
            color: l === "primary" ? "inherit" : "blue",
            disabled: u,
            linkProps: m,
            onFocusIn: p,
            onFocusOut: f,
            onHoverIn: g,
            onHoverOut: h,
            onPress: y,
            onPressIn: C,
            overlayDisabled: !0,
            ref: n,
            testid: void 0,
            xstyle: [_(R), v],
            children: [a, L && c.jsx(L, {
                "aria-hidden": S.isExternal !== !0,
                "aria-label": S.isExternal === !0 ? s._( /*BTDS*/ "(Link is external)") : void 0,
                className: "x1ngqms7 x2811sa xznp65t x1n2onr6 xrhstn2 xn47u6e"
            })]
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";

    function _(e) {
        switch (e) {
            case "headline1":
            case "headline2":
            case "headline3":
            case "primaryLabel":
            case "secondaryLabel":
            case "tertiaryLabel":
                return;
            case "meta":
                return m.emphasizeMeta;
            case "body":
            default:
                return m.emphasizeBody
        }
    }
    l.default = p
}), 226)