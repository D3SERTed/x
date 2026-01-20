__d("WebBloksFlexbox", ["WebBloksAnchorTagExtensionHandlerUtils", "WebBloksComponentContext", "WebBloksDecoration", "WebBloksDrawable", "WebBloksStyle", "WebBloksUtils", "react", "useClickablePropsForWebBloks", "useWebBloksDrawableNode"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useEffect,
        d = u.useRef;

    function m(e) {
        var t = e.node,
            n = e.externalStyle,
            a = t.getExpression("on_click"),
            i = t.getSubNodes("children"),
            l = t.getSubNode("decoration"),
            u = t.get("visibility"),
            d = t.get("align_content"),
            m = t.get("align_items"),
            _ = t.get("flex_direction"),
            g = t.get("flex_wrap"),
            h = t.get("justify_content"),
            y = t.getExpression("on_mount"),
            C = o("WebBloksUtils").isBloksModelEnabled(t),
            b = o("WebBloksStyle").useStyle(t, n, a != null && C),
            v = b.style,
            S = b.wrapper,
            R = b.wrapperProps,
            L = b.ref,
            E = r("WebBloksDecoration")(t.getValues(), L),
            k = o("WebBloksAnchorTagExtensionHandlerUtils").useWebBloksAnchorTagExtensionProps(t),
            I = k !== null,
            T = I ? "a" : "div",
            D = r("useClickablePropsForWebBloks")(t, a, R.disabled === !0 ? !1 : C, I),
            x = o("WebBloksComponentContext").useWebBloksContext(),
            $ = x.executeOnNextTickCatch,
            P = x.renderChildren,
            N = x.bloksContext;
        c(function() {
            y != null && $(t, y, [t, N])
        }, [y]);
        var M = l == null ? void 0 : l.get("foreground"),
            w = babelHelpers.extends({
                pointerEvents: "none"
            }, v, f(u), E, {
                alignContent: o("WebBloksUtils").toHyphen(d),
                alignItems: o("WebBloksUtils").toHyphen(m),
                flexDirection: o("WebBloksUtils").toHyphen(_),
                flexWrap: o("WebBloksUtils").toHyphen(g),
                justifyContent: o("WebBloksUtils").toHyphen(h != null ? h : v.justifyContent)
            });
        return S(s.jsxs(T, babelHelpers.extends({}, R, {
            className: o("WebBloksStyle").WebBloksStyles.container,
            style: w
        }, D, k, {
            children: [P(i), M ? s.jsx(p, {
                drawable: M
            }) : null]
        })))
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e) {
        var t = e.drawable,
            n = d(null),
            o = r("WebBloksDrawable")(t, n),
            a = r("useWebBloksDrawableNode")(t);
        return a != null ? a : s.jsx("div", {
            "data-bloks-name": "bk.components.BoxDecoration",
            ref: n,
            className: _.foreground,
            style: o
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";
    var _ = o("WebBloksStyle").createStyles({
        foreground: {
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            pointerEvents: "none"
        }
    });

    function f(e) {
        switch (e) {
            case "gone":
                return {
                    display: "none"
                };
            case "invisible":
                return {
                    visibility: "hidden"
                }
        }
    }
    l.default = m
}), 98)