__d("WebBloksCDSPopup", ["WebBloksComponentContext", "WebBloksLegacyTraverser", "WebBloksPortal", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useLayoutEffect,
        d = u.useRef;

    function m(e) {
        var t = e.node,
            n = t.get("x_offset"),
            a = t.get("y_offset"),
            i = t.getSubNodes("children"),
            l = t.get("anchor_view_id"),
            u = o("WebBloksComponentContext").useWebBloksContext(),
            m = u.objectSet,
            _ = u.treeManager,
            f = u.renderChildren,
            g = d(),
            h = o("WebBloksLegacyTraverser").findComponentByServerId(_, l, m.environment.traversalKeys),
            y = m.environment.isRtl;
        return c(function() {
            var e;
            if (h != null) {
                var t = (e = h.uiMutableContainer.domNode) == null ? void 0 : e.current,
                    r = g.current;
                if (!(t == null || r == null)) {
                    var o = t.getBoundingClientRect(),
                        i = o.bottom + (a != null ? a : 0);
                    r.style.width = o.width + "px", r.style.top = i + "px", y ? r.style.right = o.right + (n != null ? n : 0) + "px" : r.style.left = o.left + (n != null ? n : 0) + "px";
                    var l = i - r.getBoundingClientRect().top;
                    l > 0 && (r.style.top = i + l + "px")
                }
            }
        }, [h, n, a]), s.jsx(r("WebBloksPortal"), {
            children: s.jsx("div", {
                ref: g,
                className: p.root,
                children: f(i)
            })
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";
    var p = o("WebBloksStyle").createStyles({
        root: {
            position: "fixed"
        }
    });
    l.default = m
}), 98)