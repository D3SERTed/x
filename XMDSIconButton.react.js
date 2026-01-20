__d("XMDSIconButton.react", ["BaseIconButton.react", "BaseIconButtonXMDSVariants", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "density", "ref", "type", "xstyle"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.children,
            a = t.density,
            i = a === void 0 ? "regular" : a,
            l = t.ref,
            s = t.type,
            c = s === void 0 ? "default" : s,
            m = t.xstyle,
            p = babelHelpers.objectWithoutPropertiesLoose(t, e),
            _ = d(c),
            f = i === "regular" ? o("BaseIconButtonXMDSVariants").BaseIconButtonXMDSRegularVariant : o("BaseIconButtonXMDSVariants").BaseIconButtonXMDSDenseVariant;
        return _.xstyleConfig.pressable = [_.xstyleConfig.pressable, f.xstyleConfig.pressable, m], u.jsx(r("BaseIconButton.react"), babelHelpers.extends({}, p, {
            ref: l,
            variant: _,
            children: n
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e) {
        switch (e) {
            case "contained":
                return o("BaseIconButtonXMDSVariants").BaseIconButtonXMDSContainedVariant;
            case "primary":
                return o("BaseIconButtonXMDSVariants").BaseIconButtonXMDSPrimaryVariant;
            case "primary-on-media":
                return o("BaseIconButtonXMDSVariants").BaseIconButtonXMDSPrimaryOnMediaVariant;
            case "secondary":
                return o("BaseIconButtonXMDSVariants").BaseIconButtonXMDSSecondaryVariant;
            default:
                return o("BaseIconButtonXMDSVariants").BaseIconButtonXMDSDefaultVariant
        }
    }
    l.default = c
}), 98)