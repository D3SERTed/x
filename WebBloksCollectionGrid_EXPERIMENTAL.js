__d("WebBloksCollectionGrid_EXPERIMENTAL", ["WebBloksCollectionChildBase", "WebBloksCollectionHelpers", "WebBloksCollectionScrollRefs", "WebBloksCollectionV2", "WebBloksStyle", "WebBloksUtils", "react", "useWebBloksCollectionGridAspectRatioProps", "useWebBloksCollectionScrollHandlers", "useWebBloksCollectionScrollingElementStyle", "useWebBloksCollectionStopPropagation"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e.useMemo;

    function c(e) {
        var t, n, a = e.layoutConfig,
            i = e.node,
            l = e.externalStyle,
            c = i.getValues(),
            d = c.children,
            m = c.direction,
            f = c.item_spacing,
            g = c.spacing_after,
            h = c.spacing_before,
            y = o("WebBloksStyle").useStyle(i, l),
            C = y.style,
            b = y.wrapper,
            v = y.wrapperProps,
            S = y.ref,
            R = r("useWebBloksCollectionScrollingElementStyle")(c),
            L = R.scrollingElementStyle,
            E = R.scrollingElementClassNames,
            k = o("WebBloksCollectionScrollRefs").useWebbloksCollectionScrollContainerRef(i);
        r("useWebBloksCollectionScrollHandlers")(i);
        var I = r("useWebBloksCollectionStopPropagation")(S),
            T = o("WebBloksCollectionHelpers").getDirectionPropNames(m),
            D = T.crossAxisSize,
            x = T.mainAxisSize,
            $ = T.mainAxisMarginStart,
            P = T.mainAxisMarginEnd,
            N = u(function() {
                return {
                    main: o("WebBloksUtils").toPx(a.main_axis_span_spacing),
                    cross: o("WebBloksUtils").toPx(a.cross_axis_span_spacing)
                }
            }, [a]);
        return b(s.jsx("div", babelHelpers.extends({}, v, {
            ref: S,
            className: o("WebBloksStyle").classNames.apply(void 0, [o("WebBloksStyle").WebBloksStyles.container].concat(E)),
            style: babelHelpers.extends({}, L, C, o("WebBloksUtils").insetToPadding(a.padding), {
                display: "block",
                pointerEvents: "auto",
                containerType: o("WebBloksCollectionHelpers").getContainerType(i)
            })
        }, I, {
            children: s.jsx("div", {
                ref: k,
                style: babelHelpers.extends({
                    display: "grid",
                    flexDirection: m,
                    gap: o("WebBloksUtils").toPx(f)
                }, p(m, (t = a.span_count) != null ? t : 1, N), (n = {}, n[x] = "max-content", n[D] = "100%", n[$] = h != null ? o("WebBloksUtils").toPx(h) : void 0, n[P] = g != null ? o("WebBloksUtils").toPx(g) : void 0, n)),
                children: d && d.map(function(e) {
                    return s.jsx(_, {
                        scrollerRef: S,
                        node: e,
                        layoutConfig: a,
                        collectionNode: i
                    }, e.clientId)
                })
            })
        })))
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e) {
        var t = e.node,
            n = e.externalStyle,
            o = t.getValues(),
            a = o.layout_config,
            i = a == null ? void 0 : a.getValues();
        return i ? s.jsx(c, {
            node: t,
            externalStyle: n,
            layoutConfig: i
        }) : s.jsx(r("WebBloksCollectionV2"), {
            node: t,
            externalStyle: n
        })
    }
    d.displayName = d.name + " [from " + i.id + "]";

    function m(e, t) {
        var n, r = (n = e.getStyle("bk.style.GridCollectionStyle")) == null ? void 0 : n.getValues();
        if (!r) return {};
        var o = r.span_count,
            a = r.is_full_span,
            i = t.getValues(),
            l = i.direction,
            s = i.layout_config,
            u = l === "column" ? "gridColumn" : "gridRow",
            c = s == null ? void 0 : s.getValues();
        if (a != null && c) {
            var d;
            return d = {}, d[u] = "span " + c.span_count, d
        }
        if (o != null) {
            var m;
            return m = {}, m[u] = "span " + o, m
        }
        return {}
    }

    function p(e, t, n) {
        return e === "row" ? {
            gridTemplateRows: "repeat(" + t + ", 1fr)",
            gridAutoColumns: "max-content",
            gridAutoFlow: "column",
            rowGap: n.cross,
            columnGap: n.main
        } : {
            gridTemplateColumns: "repeat(" + t + ", 1fr)",
            gridAutoRows: "max-content",
            gridAutoFlow: "row",
            rowGap: n.main,
            columnGap: n.cross
        }
    }

    function _(e) {
        var t = e.collectionNode,
            n = e.layoutConfig,
            o = e.node,
            a = e.scrollerRef,
            i = babelHelpers.extends({}, m(o, t), r("useWebBloksCollectionGridAspectRatioProps")(n, t, a));
        return s.jsx(r("WebBloksCollectionChildBase"), {
            collectionNode: t,
            node: o,
            scrollerRef: a,
            extraStyles: i
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = d
}), 98)