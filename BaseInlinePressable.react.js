__d("BaseInlinePressable.react", ["CometPressable.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["ariaLabel", "children", "color", "cursorDisabled", "expanding", "linkProps", "onPress", "xstyle"],
        u, c = u || (u = o("react")),
        d = {
            defaultCursor: {
                cursor: "xt0e3qv",
                $$css: !0
            },
            disabled: {
                textDecoration: "x1hl2dhg",
                $$css: !0
            },
            disabledColor: {
                color: "x1dntmbh",
                $$css: !0
            },
            disabledLink: {
                opacity: "xbyyjgo",
                $$css: !0
            },
            expanding: {
                display: "x3nfvp2",
                $$css: !0
            },
            link: {
                ":hover_textDecoration": "xt0b8zv",
                $$css: !0
            },
            linkColor: {
                color: "x1fey0fg",
                $$css: !0
            },
            root: {
                display: "xt0psk2",
                position: "x1n2onr6",
                userSelect: "x87ps6o",
                $$css: !0
            }
        };

    function m(t) {
        var n = t.ref,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = o.ariaLabel,
            i = o.children,
            l = o.color,
            u = l === void 0 ? "blue" : l,
            m = o.cursorDisabled,
            p = o.expanding,
            _ = p === void 0 ? !1 : p,
            f = o.linkProps,
            g = o.onPress,
            h = o.xstyle,
            y = babelHelpers.objectWithoutPropertiesLoose(o, s),
            C = [d.root, m === !0 && d.defaultCursor, _ && d.expanding, h],
            b = u !== "inherit" && (f != null || g != null);
        return c.jsx(r("CometPressable.react"), babelHelpers.extends({
            "aria-label": a,
            linkProps: f,
            onPress: g,
            overlayDisabled: !0
        }, y, {
            ref: n,
            xstyle: function(t) {
                var e = t.disabled,
                    n = t.hovered;
                return [C, b && d.linkColor, n && !e && d.link, e && d.disabled, e && !b && d.disabledColor, e && b && d.disabledLink]
            },
            children: i
        }))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)