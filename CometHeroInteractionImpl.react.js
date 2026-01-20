__d("CometHeroInteractionImpl.react", ["hero-tracing", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["htmlAttributes", "pageletAriaProps", "ref", "xstyle"],
        s, u, c = u || (u = o("react"));

    function d(t) {
        var n = t.htmlAttributes,
            a = t.pageletAriaProps,
            i = t.ref,
            l = t.xstyle,
            u = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return c.jsx(o("hero-tracing").HeroInteraction, babelHelpers.extends({
            htmlAttributes: babelHelpers.extends({}, a, {
                className: (s || (s = r("stylex")))(l),
                onMouseLeave: n == null ? void 0 : n.onMouseLeave,
                style: n == null ? void 0 : n.style
            }),
            ref: i
        }, u))
    }
    d.displayName = d.name + " [from " + i.id + "]", d.displayName = "CometHeroInteraction", l.default = d
}), 98)