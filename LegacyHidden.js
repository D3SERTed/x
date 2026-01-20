__d("LegacyHidden", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u = s || (s = o("react")),
        c = u.unstable_LegacyHidden;

    function d(t) {
        var n = t.ref,
            r = babelHelpers.objectWithoutPropertiesLoose(t, e),
            o = r.children,
            a = r.htmlAttributes,
            i = r.mode,
            l = r.suppressHydrationWarning;
        return u.jsx("div", babelHelpers.extends({}, a, {
            hidden: i === "hidden" ? !0 : void 0,
            ref: n,
            suppressHydrationWarning: l,
            children: u.jsx(c, {
                mode: i === "hidden" ? "unstable-defer-without-hiding" : i,
                children: o
            })
        }))
    }
    d.displayName = d.name + " [from " + i.id + "]", d.displayName = "LegacyHidden", l.default = d
}), 98)