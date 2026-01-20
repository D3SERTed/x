__d("useWebBloksCollectionScrollHandlers", ["WebBloksCollectionChildSizesLayoutReady", "WebBloksCollectionScrollTo", "WebBloksComponentContext", "react", "useOnScrollSnap"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useLayoutEffect;

    function d(e) {
        var t = e.getExpression("on_scroll_snap"),
            n = e.getExpression("on_scroll_callback"),
            a = e.getExpression("on_page_scroll"),
            i = o("WebBloksComponentContext").useWebBloksContext(),
            l = i.bloksContext,
            s = i.executeCatch,
            c = u(function(n) {
                n != null && t != null && s(e, t, [n, l])
            }, [e, t, s, l]),
            d = u(function(t, n, r) {
                a != null && s(e, a, [l, t, r, n])
            }, [a, s, e, l]),
            p = u(function() {
                n != null && s(e, n, [l])
            }, [e, n, s, l]);
        r("useOnScrollSnap")(e, {
            onScrollSnap: t != null ? c : void 0,
            onScroll: n != null ? p : void 0,
            onPageScroll: a != null ? d : void 0
        }), m(e)
    }

    function m(e) {
        var t = e.getValues(),
            n = t.stack_from_end,
            r = t.starting_index;
        c(function() {
            var t, a = r,
                i = function() {
                    a != null && a > 0 ? o("WebBloksCollectionScrollTo").scrollWebBloksCollectionToIndex(e, {
                        index: a,
                        isAnimated: !1
                    }) : n === !0 && o("WebBloksCollectionScrollTo").scrollWebBloksCollectionToEnd(e, {
                        isAnimated: !1
                    })
                };
            i(), (t = e.uiMutableContainer) == null || (t = t.domNode) == null || (t = t.current) == null || t.addEventListener(o("WebBloksCollectionChildSizesLayoutReady").LAYOUT_READY_EVENT_NAME, function() {
                i()
            }, {
                once: !0
            })
        }, [r, n, e.clientId])
    }
    l.default = d
}), 98)