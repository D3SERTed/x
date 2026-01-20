__d("WebBloksGlimmer", ["WebBloksStyle", "WebBloksTheme", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e.useMemo,
        c = 200;

    function d(e, t) {
        return o("WebBloksStyle").keyframes({
            "0%": {
                opacity: e
            },
            "50%": {
                opacity: t
            },
            "100%": {
                opacity: e
            }
        })
    }
    var m = d(.04, .17),
        p = d(.04, .07),
        _ = d(.65, 1);

    function f(e, t) {
        var n = o("WebBloksTheme").WebBloksThemeVars["fds-gray-65"],
            r = m;
        return e === "background" && (t === "wash" ? (n = o("WebBloksTheme").WebBloksThemeVars["fds-white"], r = _) : t === "default" && (r = p)), {
            background: n,
            animationName: r
        }
    }

    function g(e) {
        var t, n, r, a = e.node,
            i = e.externalStyle,
            l = o("WebBloksStyle").useStyle(a, i),
            d = l.wrapperProps,
            m = l.wrapper,
            p = l.style,
            _ = a.get("shape"),
            g = a.get("corner_radius"),
            y = (t = a.get("index")) != null ? t : 0,
            C = (n = a.get("component_style")) != null ? n : "default",
            b = (r = a.get("surface_background_color")) != null ? r : "default",
            v = u(function() {
                return f(C, b)
            }, [C, b]),
            S = v.background,
            R = v.animationName,
            L = _ === "circle" ? "50%" : g,
            E = u(function() {
                return babelHelpers.extends({}, p, {
                    borderRadius: L,
                    background: S,
                    animationName: R,
                    animationDelay: y * c + "ms"
                })
            }, [p, L, S, R, y]);
        return m(s.jsx("div", babelHelpers.extends({}, d, {
            "data-visualcompletion": "loading-state",
            className: o("WebBloksStyle").classNames(o("WebBloksStyle").WebBloksStyles.container, h.root),
            style: E
        })))
    }
    g.displayName = g.name + " [from " + i.id + "]";
    var h = o("WebBloksStyle").createStyles({
        root: {
            animationDuration: "2s",
            animationIterationCount: "infinite",
            animationTimingFunction: "cubic-bezier(0.5, 0, 0.5, 1)",
            animationFillMode: "backwards"
        }
    });
    l.default = g
}), 98)