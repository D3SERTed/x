__d("WebBloksTextSpan", ["WebBloksAccessibilityUtils", "WebBloksAnchorTagExtensionHandlerUtils", "WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksStyle", "WebBloksTextSpanImage", "WebBloksTextStyle", "WebBloksTheme", "WebBloksUtils", "react", "useClickablePropsForWebBloks"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e.useMemo;

    function c(e) {
        var t = e.node,
            n = e.externalStyle,
            a = t.getExpression("on_click"),
            i = t.get("text_color"),
            l = t.getSubNode("image_component"),
            c = t.getSubNode("text_provider"),
            p = t.get("shadow_color"),
            _ = t.get("shadow_offset_dx"),
            f = t.get("shadow_offset_dy"),
            g = t.get("shadow_radius"),
            h = t.get("text_size"),
            y = t.get("text_style"),
            C = t.get("text_themed_color"),
            b = t.get("font_family"),
            v = t.get("accessibility_label"),
            S = t.get("accessibility_role"),
            R = t.get("strikethrough"),
            L = t.get("underline"),
            E = o("WebBloksStyle").useStyle(t, n, a != null),
            k = E.style,
            I = E.wrapper,
            T = E.wrapperProps,
            D = o("WebBloksAnchorTagExtensionHandlerUtils").useWebBloksAnchorTagExtensionProps(t),
            x = D !== null,
            $ = x ? "a" : "span",
            P = r("useClickablePropsForWebBloks")(t, a, null, x),
            N = o("WebBloksComponentContext").useWebBloksContext(),
            M = N.renderNode,
            w = N.bloksContext,
            A = o("WebBloksTheme").useTheme().getTheme(),
            F = w.objectSet.environment.fontFamilyMappings,
            O = c != null ? M(c) : t.get("text"),
            B = u(function() {
                return l != null ? s.jsx(r("WebBloksTextSpanImage"), {
                    node: t,
                    externalStyle: n
                }) : null
            }, [n, t, l]),
            W = d(S, a, l),
            q = {
                role: W,
                label: v,
                tabIndex: W === "button" || W === "link" ? 0 : void 0
            };
        return I(s.jsxs($, babelHelpers.extends({}, T, {
            style: babelHelpers.extends({}, k, o("WebBloksTextStyle").getTextColor(i, C, A), o("WebBloksTextStyle").getTextStyle(y), {
                display: "inline",
                fontSize: o("WebBloksUtils").toPx(h),
                fontFamily: o("WebBloksTextStyle").getFontFamily(b, F),
                textDecoration: m(R, L),
                textShadow: o("WebBloksTextStyle").getTextShadow({
                    shadow_color: p,
                    shadow_offset_dx: _,
                    shadow_offset_dy: f,
                    shadow_radius: g
                }, A),
                whiteSpace: "pre-wrap",
                overflowWrap: "break-word"
            })
        }, P, q, D, {
            children: [O, B]
        })))
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e, t, n) {
        if (e != null) {
            var r;
            return (r = o("WebBloksAccessibilityUtils").WEBBLOKS_ACCESSIBILITY_ROLE_MAPPING[e]) != null ? r : null
        }
        return t == null ? null : n != null ? "button" : "link"
    }

    function m(e, t) {
        var n = [];
        if (o("WebBloksBooleanUtils").isTrue(e) && n.push("line-through"), o("WebBloksBooleanUtils").isTrue(t) && n.push("underline"), n.length !== 0) return n.join(" ")
    }
    l.default = c
}), 98)