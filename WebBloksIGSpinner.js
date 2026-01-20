__d("WebBloksIGSpinner", ["IGDSArrowCcwPanoOutlineIcon.react", "IGDSSpinner.react", "PolarisGenericStrings", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = t.get("state");
        return n === "success" ? null : s.jsx("div", babelHelpers.extends({
            "data-bloks-name": t.styleId
        }, o("WebBloksStyle").getStyleProps({
            alignItems: "center",
            height: 48,
            justifyContent: "center",
            width: 48
        }), {
            children: s.jsxs("div", {
                children: [n === "loading" && s.jsx(r("IGDSSpinner.react"), {}), n === "failed" && s.jsx(r("IGDSArrowCcwPanoOutlineIcon.react"), {
                    alt: o("PolarisGenericStrings").FAILED_TO_LOAD_TEXT
                })]
            })
        }))
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)