__d("BaseIconButton.react", ["BaseIsDecorativeContext", "CometPressable.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "ref", "variant"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.children,
            o = t.ref,
            a = t.variant,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = a.xstyleConfig,
            s = i.disabled;
        return u.jsx(r("CometPressable.react"), babelHelpers.extends({}, i, {
            disabled: s,
            ref: o,
            role: i.linkProps != null ? "link" : "button",
            xstyle: [l.pressable, !!s && l.pressableDisabled],
            children: u.jsx(r("BaseIsDecorativeContext").Provider, {
                value: !0,
                children: n
            })
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)