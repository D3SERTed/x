__d("WebBloksCollectionV1", ["WebBloksCollectionScrollRefs", "WebBloksComponentContext", "WebBloksStyle", "WebBloksUtils", "react", "useWebBloksCollectionScrollHandlers", "useWebBloksCollectionScrollingElementStyle", "useWebBloksCollectionStickyChildStyle", "useWebBloksCollectionStopPropagation"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = e.externalStyle,
            a = t.getValues(),
            i = a.children,
            l = o("WebBloksStyle").useStyle(t, n),
            u = l.style,
            d = l.wrapper,
            m = l.wrapperProps,
            p = l.ref,
            _ = r("useWebBloksCollectionScrollingElementStyle")(a),
            f = _.scrollingElementStyle,
            g = _.scrollingElementClassNames,
            h = o("WebBloksCollectionScrollRefs").useWebbloksCollectionScrollContainerRef(t);
        r("useWebBloksCollectionScrollHandlers")(t);
        var y = r("useWebBloksCollectionStopPropagation")(p);
        return d(s.jsx("div", babelHelpers.extends({}, m, {
            ref: function(t) {
                h.current = t, p.current = t
            },
            className: o("WebBloksStyle").classNames.apply(void 0, [o("WebBloksStyle").WebBloksStyles.container].concat(g)),
            style: babelHelpers.extends({}, f, u, {
                display: "block",
                pointerEvents: "auto"
            })
        }, y, {
            children: i && i.map(function(e, n) {
                return s.jsx(c, {
                    node: e,
                    collectionNode: t,
                    isFirstItem: n === 0,
                    isLastItem: n === i.length - 1
                }, e.clientId)
            })
        })))
    }
    u.displayName = u.name + " [from " + i.id + "]";

    function c(e) {
        var t = e.collectionNode,
            n = e.isFirstItem,
            a = e.isLastItem,
            i = e.node,
            l = o("WebBloksComponentContext").useWebBloksContext(),
            s = l.renderNode,
            u = t.getValues(),
            c = u.snap,
            m = u.spacing_after,
            p = u.snap_style,
            _ = u.item_spacing,
            f = u.spacing_before,
            g = u.direction,
            h = g === "column",
            y = a ? m != null ? o("WebBloksUtils").toPx(m) : 0 : o("WebBloksUtils").toPx(_),
            C = n && f != null ? o("WebBloksUtils").toPx(f) : void 0,
            b;
        h ? (b = {
            marginTop: C,
            marginBottom: y,
            width: "100%"
        }, d(i, "height") && (b.height = "auto")) : (b = {
            marginLeft: C,
            marginRight: y,
            display: "inline-flex",
            verticalAlign: "bottom",
            height: "100%"
        }, d(i, "width") && (b.width = "auto"));
        var v;
        return p == null || p === "pager" ? v = "always" : v = "normal", s(i, babelHelpers.extends({}, b, r("useWebBloksCollectionStickyChildStyle")({
            node: i,
            direction: g
        }), {
            scrollSnapAlign: c,
            scrollSnapStop: v
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e, t) {
        var n, r;
        return (n = (r = e.getStyle("flex")) == null || (r = r.get(t)) == null ? void 0 : r.endsWith("%")) != null ? n : !1
    }
    l.default = u
}), 98)