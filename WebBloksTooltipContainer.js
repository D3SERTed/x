__d("WebBloksTooltipContainer", ["WebBloksComponentContext", "WebBloksConstants", "WebBloksSSRUtils", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useLayoutEffect,
        m = o("WebBloksStyle").createStyles({
            root: {
                alignSelf: "stretch",
                position: "relative",
                display: "flex",
                zIndex: 99
            }
        });

    function p(e) {
        var t = e.node,
            n = o("WebBloksStyle").useStyle(t),
            r = n.wrapper,
            a = n.wrapperProps,
            i = o("WebBloksComponentContext").useWebBloksContext(),
            l = i.bloksContext,
            u = i.renderNode,
            p = i.executeCatch,
            _ = !!t.get("tooltip_visibility"),
            f = t.getExpression("on_visibility_update"),
            g = t.getExpression("on_touch_outside"),
            h = u(t.getSubNode("tooltip")),
            y = u(t.getSubNode("child"));
        l.initAssociatedObject_INTERNAL(t, o("WebBloksConstants").TOOLTIP_VISIBILITY_ASSOCIATED_OBJECT, {
            visible: _
        });
        var C = c(function() {
                f != null && p(t, f, [t, !1]), g != null && p(t, g, [t, !1]), l.updateAssociatedObject_INTERNAL(t, o("WebBloksConstants").TOOLTIP_VISIBILITY_ASSOCIATED_OBJECT, {
                    visible: !1
                })
            }, [p, t, g, f, l]),
            b = l.getAssociatedObject_INTERNAL(t, o("WebBloksConstants").TOOLTIP_VISIBILITY_ASSOCIATED_OBJECT);
        d(function() {
            if (!(!o("WebBloksSSRUtils").canUseDOM || !b)) {
                var e = document.documentElement;
                return e.addEventListener("click", C, {
                        passive: !0,
                        once: !0
                    }),
                    function() {
                        e.removeEventListener("click", C)
                    }
            }
        }, [b, C]), d(function() {
            if (!(!o("WebBloksSSRUtils").canUseDOM || !b)) {
                var e = document.documentElement;
                return e.addEventListener("scroll", C, {
                        passive: !0,
                        once: !0
                    }),
                    function() {
                        e.removeEventListener("scroll", C)
                    }
            }
        }, [b, C]);
        var v = c(function(e) {
            e.key === "Escape" && (e.stopPropagation(), C())
        }, [C]);
        return r(s.jsxs("div", babelHelpers.extends({}, a, {
            className: m.root,
            onKeyPress: v,
            children: [b != null && b.visible ? h : null, y]
        })))
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)