__d("IGDSLink.react", ["BaseLink.react", "ChameleonTextColorIGDSVariants", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "color", "disableSound"],
        s = ["xstyle"],
        u, c = u || (u = o("react")),
        d = {
            link: o("ChameleonTextColorIGDSVariants").link,
            linkOnMedia: o("ChameleonTextColorIGDSVariants").linkOnMedia,
            primaryText: o("ChameleonTextColorIGDSVariants").primaryText,
            secondaryText: o("ChameleonTextColorIGDSVariants").secondaryText
        };

    function m(t) {
        var n = t.children,
            o = t.color,
            a = o === void 0 ? "link" : o,
            i = t.disableSound,
            l = babelHelpers.objectWithoutPropertiesLoose(t, e),
            u = l.xstyle,
            m = babelHelpers.objectWithoutPropertiesLoose(l, s);
        return c.jsx(r("BaseLink.react"), babelHelpers.extends({}, m, {
            disableSound_VR_ONLY: i,
            xstyle: [
                [d[a].xstyleConfig.root], u
            ],
            children: n
        }))
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)