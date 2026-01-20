__d("XMDSSpinner.react", ["BaseProgressRingIndeterminate.react", "CDSSpinnerVariants", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.ref,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e),
            i = a.color,
            l = i === void 0 ? "primary" : i,
            s = a.isDecorative,
            c = a.size,
            d = babelHelpers.extends({}, o("CDSSpinnerVariants").typeVariants[l], {
                isDecorative: s
            });
        return u.jsx(r("BaseProgressRingIndeterminate.react"), {
            ref: n,
            sizeVariant: o("CDSSpinnerVariants").sizeVariants[c],
            typeVariant: d
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)