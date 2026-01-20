__d("MDSLink.react", ["MDSLinkNewImpl.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["color_DEPRECATED", "ref", "display_DEPRECATED", "weight_DEPRECATED", "xstyle_DEPRECATED"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.color_DEPRECATED,
            o = t.ref,
            a = t.display_DEPRECATED,
            i = t.weight_DEPRECATED,
            l = t.xstyle_DEPRECATED,
            s = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("MDSLinkNewImpl.react"), babelHelpers.extends({
            ref: o,
            xstyleInThread: l
        }, s))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)