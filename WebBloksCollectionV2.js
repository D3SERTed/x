__d("WebBloksCollectionV2", ["WebBloksCollectionChildBase", "WebBloksCollectionHelpers", "WebBloksCollectionScrollRefs", "WebBloksStyle", "WebBloksUtils", "react", "useWebBloksCollectionScrollHandlers", "useWebBloksCollectionScrollingElementStyle", "useWebBloksCollectionStopPropagation"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react"));

    function u(e) {
        var t, n = e.node,
            a = e.externalStyle,
            i = n.getValues(),
            l = i.children,
            u = i.direction,
            d = i.item_spacing,
            m = i.spacing_after,
            p = i.spacing_before,
            _ = o("WebBloksStyle").useStyle(n, a),
            f = _.style,
            g = _.wrapper,
            h = _.wrapperProps,
            y = _.ref,
            C = r("useWebBloksCollectionScrollingElementStyle")(i),
            b = C.scrollingElementStyle,
            v = C.scrollingElementClassNames,
            S = o("WebBloksCollectionScrollRefs").useWebbloksCollectionScrollContainerRef(n);
        r("useWebBloksCollectionScrollHandlers")(n);
        var R = r("useWebBloksCollectionStopPropagation")(y),
            L = o("WebBloksCollectionHelpers").getDirectionPropNames(u),
            E = L.crossAxisSize,
            k = L.mainAxisSize,
            I = L.mainAxisMarginStart,
            T = L.mainAxisMarginEnd;
        return g(s.jsx("div", babelHelpers.extends({}, h, {
            ref: y,
            className: o("WebBloksStyle").classNames.apply(void 0, [o("WebBloksStyle").WebBloksStyles.container].concat(v)),
            style: babelHelpers.extends({}, b, f, {
                display: "block",
                pointerEvents: "auto",
                containerType: o("WebBloksCollectionHelpers").getContainerType(n)
            })
        }, R, {
            children: s.jsx("div", {
                ref: S,
                style: (t = {
                    display: "flex",
                    flexDirection: u,
                    gap: o("WebBloksUtils").toPx(d)
                }, t[k] = "max-content", t[E] = "100%", t[I] = p != null ? o("WebBloksUtils").toPx(p) : void 0, t[T] = m != null ? o("WebBloksUtils").toPx(m) : void 0, t),
                children: l && l.map(function(e) {
                    return s.jsx(c, {
                        scrollerRef: y,
                        node: e,
                        collectionNode: n
                    }, e.clientId)
                })
            })
        })))
    }
    u.displayName = u.name + " [from " + i.id + "]";

    function c(e) {
        var t = e.collectionNode,
            n = e.node,
            o = e.scrollerRef;
        return s.jsx(r("WebBloksCollectionChildBase"), {
            collectionNode: t,
            node: n,
            scrollerRef: o
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = u
}), 98)