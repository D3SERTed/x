__d("WebBloksText", ["WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksStyle", "WebBloksTextStyle", "WebBloksTheme", "WebBloksUtils", "react", "useClickablePropsForWebBloks"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useLayoutEffect,
        d = u.useRef,
        m = 1e3 / 60;

    function p(e, t, n) {
        var r = d({
            innerText: ""
        });
        c(function() {
            e.current != null && e.current.innerText != null && (r.current.innerText = e.current.innerText)
        }, [n]), c(function() {
            var n = e.current;
            if (!(n == null || t == null || ResizeObserver == null)) {
                var a = o("WebBloksUtils").throttle(function() {
                    n.style.whiteSpace = "nowrap", n.scrollWidth <= n.clientWidth && (n.innerText = r.current.innerText);
                    for (var e = !1; n.scrollWidth > n.clientWidth && n.innerText != null;) n.innerText = "" + n.innerText.slice(0, -1 + (e ? -1 * t.length : 0)) + t, e = !0
                }, m);
                a();
                var i = new ResizeObserver(function() {
                    a()
                });
                return i.observe(n),
                    function() {
                        i && i.unobserve(n)
                    }
            }
        }, [t, n])
    }

    function _(e) {
        var t = e.node,
            n = e.externalStyle,
            a = t.getExpression("on_click"),
            i = t.get("text"),
            l = t.get("text_align"),
            u = t.get("text_size"),
            c = t.get("text_style"),
            d = t.getSubNode("text_themed_color"),
            m = t.get("text_color"),
            _ = t.get("font_family"),
            f = t.get("strikethrough"),
            g = t.getSubNode("text_provider"),
            h = t.get("truncation_string"),
            y = t.get("line_height"),
            C = t.get("line_height_multiplier"),
            b = t.get("max_number_of_lines"),
            v = o("WebBloksStyle").useStyle(t, n, a != null),
            S = v.ref,
            R = v.style,
            L = v.wrapper,
            E = v.wrapperProps,
            k = o("WebBloksTheme").useTheme().getTheme(),
            I = m != null && o("WebBloksUtils").convertRGBArrToString(o("WebBloksUtils").convertRGBOrHexStringToArr(m)) || d && o("WebBloksUtils").getRGBColorWithTheme(d, k),
            T = r("useClickablePropsForWebBloks")(t, a),
            D = o("WebBloksComponentContext").useWebBloksContext(),
            x = D.renderNode,
            $ = D.bloksContext,
            P = $.objectSet.environment.fontFamilyMappings,
            N = g != null ? x(g) : i == null ? i : i === " " ? s.jsx(s.Fragment, {
                children: "\xA0"
            }) : i;
        p(S, h, N);
        var M = o("WebBloksUtils").toPx(y),
            w = M != null ? M : o("WebBloksTextStyle").getLineHeight(C);
        return L(s.jsx("span", babelHelpers.extends({}, E, {
            style: babelHelpers.extends({}, R, o("WebBloksTextStyle").getLineClampStyle(b), o("WebBloksTextStyle").getTextStyle(c), o("WebBloksTextStyle").getVerticalSpacingStyles(w), {
                lineHeight: w,
                fontSize: o("WebBloksUtils").toPx(u),
                fontFamily: o("WebBloksTextStyle").getFontFamily(_, P),
                textAlign: o("WebBloksUtils").toHyphen(l),
                textDecoration: o("WebBloksBooleanUtils").isTrue(f) ? "line-through" : "",
                color: I,
                whiteSpace: "pre-wrap",
                overflowWrap: "break-word",
                padding: "unset",
                maxWidth: "100%"
            })
        }, T, {
            children: N
        })))
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)