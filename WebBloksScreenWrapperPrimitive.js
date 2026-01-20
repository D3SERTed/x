__d("WebBloksScreenWrapperPrimitive", ["WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksEnvironmentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = o("WebBloksComponentContext").useWebBloksContext(),
            r = n.renderNode,
            a = o("WebBloksEnvironmentContext").useWebBloksEnvironment(),
            i = a.embedded,
            l = r(t.get("content")),
            u = t.get("navbar"),
            d = t.get("contribs"),
            m = null,
            p = !1;
        if (d !== void 0 && d.length > 0) {
            for (var _ of d)
                if (o("WebBloksBooleanUtils").isFalse(_.get("should_wrap"))) return l
        }
        return u !== void 0 && (m = r(u), p = u.getValues().hide_navbar === !0), s.jsxs("div", {
            "data-bloks-name": t.styleId,
            className: c.root,
            children: [m != null && !p ? s.jsx("div", {
                className: c.header,
                children: m
            }, "navbar") : null, s.jsx("div", {
                className: o("WebBloksStyle").classNames(c.content, i ? c.contentEmbedded : c.contentFullScreen),
                children: l
            }, "content")]
        })
    }
    u.displayName = u.name + " [from " + i.id + "]";
    var c = o("WebBloksStyle").createStyles({
        root: {
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column"
        },
        header: {
            flex: "0 0 auto"
        },
        content: {
            flex: "1 1 0",
            width: "100%",
            overflow: "hidden",
            pointerEvents: "auto",
            display: "flex",
            flexDirection: "column"
        },
        contentEmbedded: {
            flexBasis: "auto"
        },
        contentFullScreen: {
            flexBasis: "0"
        }
    });
    l.default = u
}), 98)