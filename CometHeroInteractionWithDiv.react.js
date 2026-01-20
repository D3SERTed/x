__d("CometHeroInteractionWithDiv.react", ["CometHeroInteractionImpl.react", "LegacyHidden", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react"));

    function c(t) {
        var n = t.ref,
            o = t.children,
            a = t.hidden,
            i = t.htmlAttributes,
            l = t.pageletAriaProps,
            s = t.xstyle;
        return u.jsx(r("LegacyHidden"), {
            htmlAttributes: babelHelpers.extends({
                className: (e || (e = r("stylex")))(s),
                onMouseLeave: i == null ? void 0 : i.onMouseLeave,
                style: i == null ? void 0 : i.style
            }, l),
            mode: a === !0 ? "hidden" : "visible",
            ref: n,
            children: o
        })
    }
    c.displayName = c.name + " [from " + i.id + "]";
    var d = r("CometHeroInteractionImpl.react") != null ? r("CometHeroInteractionImpl.react") : c;
    l.default = d
}), 98)