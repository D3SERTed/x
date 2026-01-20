__d("WebBloksCDSBottomSheetContainer.react", ["WebBloksCDSScreenModeContext.react", "WebBloksStyle", "WebBloksTheme", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = u.useEffect,
        p = u.useRef;

    function _(e) {
        var t = e.children,
            n = e.context,
            a = c(function() {
                n.objectSet.navigationManager.pop()
            }, [n]),
            i = h(a),
            l = i.touchEvents,
            u = i.draggableRef,
            m = d(r("WebBloksCDSScreenModeContext.react")),
            p = m === "flexible_sheet",
            _ = m === "half_sheet" || m === "auto_sheet" || m === "flexible_sheet",
            g = m === "full_sheet";
        return s.jsx("div", {
            className: C.root,
            onClick: a,
            role: "presentation",
            children: s.jsxs("div", babelHelpers.extends({
                className: o("WebBloksStyle").classNames(C.container, !p && C.containerGrowHeight, _ && C.containerMaxHeight75, g && C.containerMaxHeight100),
                onClick: f,
                ref: u
            }, l, {
                role: "presentation",
                children: [s.jsx("div", {
                    className: C.top,
                    children: s.jsx("div", {
                        className: C.swipe
                    })
                }), t]
            }))
        })
    }
    _.displayName = _.name + " [from " + i.id + "]";

    function f(e) {
        e.preventDefault(), e.stopPropagation()
    }

    function g(e) {
        return e.touches != null ? e.touches[0].pageY : e.clientY
    }

    function h(e) {
        var t = p(null),
            n = p(null),
            r = c(function(e) {
                e.stopPropagation(), n.current = {
                    startY: g(e),
                    endY: g(e)
                }
            }, []),
            o = c(function(e) {
                e.stopPropagation();
                var r = n.current;
                if (r) {
                    r.endY = g(e);
                    var o = r.endY - r.startY;
                    o > 20 && t.current && (t.current.style.transform = "translateY(" + o + "px)")
                }
            }, []),
            a = c(function(r) {
                r.stopPropagation(), t.current && (t.current.style.transform = ""), n.current && t.current && n.current.endY - n.current.startY > t.current.clientHeight / 2 && e(), n.current = null
            }, [e]),
            i = c(function(e) {
                e.stopPropagation(), n.current = null, t.current && (t.current.style.transform = "")
            }, []);
        return m(function() {
            if (document.body) {
                var e = document.body.style.overscrollBehaviorY,
                    t = document.body.style.touchAction;
                return document.body.style.overscrollBehaviorY = "none", document.body.style.touchAction = "none",
                    function() {
                        document.body.style.overscrollBehaviorY = e, document.body.style.touchAction = t
                    }
            }
        }, []), {
            draggableRef: t,
            touchEvents: {
                onTouchStart: r,
                onMouseDown: r,
                onTouchMove: o,
                onMouseMove: o,
                onTouchEnd: a,
                onMouseUp: a,
                onTouchCancel: i
            }
        }
    }
    var y = 44,
        C = o("WebBloksStyle").createStyles({
            root: {
                backgroundColor: o("WebBloksTheme").WebBloksThemeVars["cds-overlay-alpha-80"],
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0
            },
            container: {
                borderRadius: "16px 16px 0px 0px",
                bottom: 0,
                display: "flex",
                flexDirection: "column",
                left: 0,
                overflow: "hidden",
                position: "absolute",
                right: 0,
                minHeight: "calc(" + y + "px * 3)"
            },
            containerGrowHeight: {
                height: "100%"
            },
            containerMaxHeight75: {
                maxHeight: "75%"
            },
            containerMaxHeight100: {
                maxHeight: "calc(100% - 16px)"
            },
            top: {
                alignItems: "center",
                display: "flex",
                justifyContent: "center",
                zIndex: 1
            },
            swipe: {
                backgroundColor: o("WebBloksTheme").WebBloksThemeVars["cds-close-handle"],
                border: "none",
                borderRadius: 2.5,
                height: 4,
                width: 36,
                marginTop: 12
            }
        });
    l.default = _
}), 98)