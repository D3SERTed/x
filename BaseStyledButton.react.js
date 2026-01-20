__d("BaseStyledButton.react", ["BaseStyledButtonWithLinkProps.react", "BaseStyledButtonWithoutLinkProps.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "linkProps"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.ref,
            o = t.linkProps,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return o != null ? u.jsx(r("BaseStyledButtonWithLinkProps.react"), babelHelpers.extends({}, a, {
            linkProps: o,
            ref: n
        })) : u.jsx(r("BaseStyledButtonWithoutLinkProps.react"), babelHelpers.extends({}, a, {
            ref: n
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)