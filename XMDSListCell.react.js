__d("XMDSListCell.react", ["BaseIsDecorativeContext", "XMDSListCellImpl.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["addOnEnd", "ref"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.addOnEnd,
            o = t.ref,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("BaseIsDecorativeContext").Provider, {
            value: !0,
            children: u.jsx(r("XMDSListCellImpl.react"), babelHelpers.extends({
                ref: o
            }, a, {
                addOnEnd: n
            }))
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)