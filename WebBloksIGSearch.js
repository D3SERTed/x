__d("WebBloksIGSearch", ["WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e.useState;

    function c(e) {
        var t = e.node,
            n = e.externalStyle,
            r = t.getSubNodes("null_state_models"),
            a = o("WebBloksComponentContext").useWebBloksContext(),
            i = a.renderNode,
            l = u(""),
            c = l[0],
            d = o("WebBloksStyle").useStyle(t, n),
            m = d.style,
            p = d.wrapper,
            _ = d.wrapperProps,
            f = r != null ? r : [];
        return p(s.jsxs("div", babelHelpers.extends({}, _, o("WebBloksStyle").getStyleProps(babelHelpers.extends({}, m, {
            overflow: "hidden",
            flexDirection: "column"
        })), {
            children: [s.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
                flex: "0 0 auto",
                padding: 8,
                flexDirection: "column"
            }))), s.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
                overflow: "auto",
                flexDirection: "column",
                flex: "1 1 auto"
            }), {
                children: f.map(function(e, t) {
                    var n = e.styleId;
                    if (n === "ig.components.SearchResultItem") {
                        var r = e.get("content"),
                            a = e.get("search_keyword"),
                            l = c === "" || a != null && a.toLocaleLowerCase().includes(c.toLocaleLowerCase());
                        return !l || !r ? null : s.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
                            flexShrink: 0
                        }), {
                            children: i(r)
                        }), t)
                    } else {
                        var u = i(e),
                            d = e._style;
                        if (d) {
                            var m = d == null ? void 0 : d.get("search_keyword"),
                                p = c === "" || m != null && m.toLocaleLowerCase().includes(c.toLocaleLowerCase());
                            if (!p) return null
                        }
                        return s.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
                            flexShrink: 0
                        }), {
                            children: u
                        }), t)
                    }
                })
            }))]
        })))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)