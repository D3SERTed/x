__d("useWebBloksCollectionScrollingElementStyle", ["WebBloksStyle", "WebBloksTheme", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = (e || (e = o("react"))).useMemo;

    function u(e) {
        var t = e.snap,
            n = e.background_themed_color,
            r = e.is_scroll_enabled,
            a = e.fading_edge_length,
            i = e.direction,
            l = e.shows_scroll_indicator,
            u = o("WebBloksTheme").useTheme().getTheme(),
            p = i === "column";
        return s(function() {
            var e = [],
                i = {};
            if (t == null || t === "none" ? e.push(d.none) : p ? e.push(d.y) : e.push(d.x), r === !1 ? e.push(c.none) : p ? e.push(c.y) : e.push(c.x), a != null) {
                var s = "linear-gradient(\n        to " + (p ? "bottom" : "right") + ",\n        transparent 0,\n        black " + o("WebBloksUtils").toPx(a) + ",\n        black calc(100% - " + o("WebBloksUtils").toPx(a) + "),\n        transparent\n      )";
                i = babelHelpers.extends({}, i, {
                    maskImage: s,
                    WebkitMaskImage: s
                })
            }
            return p || (i = babelHelpers.extends({}, i, {
                whiteSpace: "nowrap"
            })), n && (i = babelHelpers.extends({}, i, {
                backgroundColor: o("WebBloksUtils").getRGBColorWithTheme(n, u)
            })), l === !1 && e.push(m.noScrollbar), {
                scrollingElementStyle: i,
                scrollingElementClassNames: e
            }
        }, [n, a, p, r, l, t, u])
    }
    var c = o("WebBloksStyle").createStyles({
            none: {
                overflowY: "hidden",
                overflowX: "hidden"
            },
            y: {
                overflowY: "auto",
                overflowX: "hidden"
            },
            x: {
                overflowY: "hidden",
                overflowX: "auto"
            }
        }),
        d = o("WebBloksStyle").createStyles({
            none: {
                scrollSnapType: "none"
            },
            y: {
                scrollSnapType: "y mandatory"
            },
            x: {
                scrollSnapType: "x mandatory"
            }
        }),
        m = o("WebBloksStyle").createStyles({
            noScrollbar: function(t) {
                var e;
                return e = {}, e[t] = {
                    scrollbarWidth: "none"
                }, e[t + "::-webkit-scrollbar"] = {
                    display: "none"
                }, e
            }
        });
    l.default = u
}), 98)