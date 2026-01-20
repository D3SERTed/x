__d("WebBloksDialog", ["WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useEffect,
        m = u.useRef;

    function p(e) {
        var t = e.node,
            n = t.styleId,
            r = t.getValues(),
            a = r.title,
            i = r.message,
            l = r.primary_button,
            u = r.secondary_button,
            d = r.tertiary_button,
            m = o("WebBloksComponentContext").useWebBloksContext(),
            p = c(function(e) {
                e.target === e.currentTarget && m.objectSet.navigationManager.pop()
            }, [m]),
            g = a != null ? a : i,
            h = a != null ? i : null,
            y = _(),
            C = c(function(e) {
                e.key === "Escape" && (e.stopPropagation(), m.objectSet.navigationManager.pop())
            }, [m.objectSet.navigationManager]);
        return s.jsx("div", {
            "data-bloks-name": n,
            className: f.background,
            onClick: p,
            onKeyDown: C,
            role: "presentation",
            children: s.jsxs("div", {
                className: f.container,
                ref: y,
                tabIndex: -1,
                "aria-label": g,
                children: [s.jsxs("div", {
                    className: f.header,
                    children: [g != null && s.jsx("div", {
                        className: f.title,
                        children: g
                    }), h != null && s.jsx("div", {
                        className: f.message,
                        children: h
                    })]
                }), s.jsxs("div", {
                    className: f.buttons,
                    children: [m.renderNode(l), m.renderNode(u), m.renderNode(d)]
                })]
            })
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";

    function _() {
        var e = m(null);
        return d(function() {
            e.current && (e.current.contains(document.activeElement) || e.current && e.current.focus())
        }, []), e
    }
    var f = o("WebBloksStyle").createStyles({
        background: {
            alignItems: "center",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            bottom: 0,
            display: "flex",
            justifyContent: "space-around",
            left: 0,
            position: "fixed",
            right: 0,
            top: 0,
            zIndex: 1e3
        },
        buttons: {},
        container: {
            backgroundColor: "white",
            borderRadius: 12,
            margin: 32,
            maxWidth: "100%",
            textAlign: "center",
            width: 400,
            outline: "none"
        },
        header: {
            padding: 32
        },
        message: {
            color: "#65676B",
            fontSize: 14,
            marginTop: 12
        },
        title: {
            color: "#1C1E21",
            fontSize: 18,
            fontWeight: 600
        }
    });
    l.default = p
}), 98)