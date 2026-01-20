__d("CometLink.react", ["BaseLink.react", "CometDangerouslySuppressInteractiveElementsContext", "CometLinkUtils.react", "FDSTextContext", "isCometRouterUrl", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "color_DEPRECATED", "disabled", "display_DEPRECATED", "href", "role", "target", "weight_DEPRECATED", "xstyle_DEPRECATED"],
        s, u = s || (s = o("react")),
        c = s.useContext,
        d = {
            disabled: {
                color: "x1dntmbh",
                textDecorationLine: "xkrqix3 x1ubmc1d",
                $$css: !0
            },
            root: {
                color: "x1heor9g",
                textDecorationLine: "xkrqix3 x1sur9pj",
                $$css: !0
            }
        },
        m = {
            block: {
                display: "x1lliihq",
                $$css: !0
            },
            "inline-block": {
                display: "x1rg5ohu",
                $$css: !0
            }
        };

    function p(t) {
        var n = t.ref,
            a = t.color_DEPRECATED,
            i = t.disabled,
            l = i === void 0 ? !1 : i,
            s = t.display_DEPRECATED,
            p = s === void 0 ? "inline" : s,
            _ = t.href,
            f = t.role,
            g = t.target,
            h = t.weight_DEPRECATED,
            y = t.xstyle_DEPRECATED,
            C = babelHelpers.objectWithoutPropertiesLoose(t, e),
            b = o("FDSTextContext").useFDSTextContext(),
            v = c(r("CometDangerouslySuppressInteractiveElementsContext")),
            S = g === "_blank" || g == null && _ != null && _ !== "#" && !r("isCometRouterUrl")(_),
            R = f == null && (_ == null || _ === "#") ? "button" : f,
            L = o("CometLinkUtils.react").getLinkColorStyle(a, b == null ? void 0 : b.type, S),
            E = o("CometLinkUtils.react").getLinkWeightStyle__new(b == null ? void 0 : b.type),
            k = [l && d.disabled, L, E, p !== "inline" && m[p]];
        return v ? u.jsx(o("react-strict-dom").html.span, {
            ref: n,
            style: k,
            children: C.children
        }) : u.jsx(r("BaseLink.react"), babelHelpers.extends({}, C, {
            disabled: l,
            display: "inline",
            href: _,
            ref: n,
            role: R,
            target: S ? "_blank" : g,
            xstyle: [d.root].concat(k, [y])
        }))
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)