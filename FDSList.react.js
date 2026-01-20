__d("FDSList.react", ["BaseList.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "ref", "testid", "xstyle"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.children,
            o = t.ref,
            a = t.testid,
            i = t.xstyle,
            l = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("BaseList.react"), babelHelpers.extends({}, l, {
            ref: o,
            role: "list",
            testid: void 0,
            variant: {
                xstyleConfig: {
                    root: i
                }
            },
            children: n
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)