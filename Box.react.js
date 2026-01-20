__d("Box.react", ["react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s = ["as", "xstyle"],
        u, c, d = c || (c = o("react")),
        m = {
            box: {
                alignItems: "x1qjc9v5",
                boxSizing: "x9f619",
                display: "x78zum5",
                flexBasis: "xdl72j9",
                flexDirection: "xdt5ytf",
                flexShrink: "x2lah0s",
                minHeight: "x2lwn1j",
                minWidth: "xeuugli",
                position: "x1n2onr6",
                zIndex: "x1ja2u2z",
                $$css: !0
            }
        };

    function p(t) {
        var n = t.ref,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = o.as,
            i = a === void 0 ? "div" : a,
            l = o.xstyle,
            c = babelHelpers.objectWithoutPropertiesLoose(o, s);
        return d.jsx(i, babelHelpers.extends({}, c, {
            className: (u || (u = r("stylex")))(m.box, l),
            ref: n
        }))
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)