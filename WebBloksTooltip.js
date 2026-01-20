__d("WebBloksTooltip", ["WebBloksComponentContext", "WebBloksDecoration", "WebBloksPortal", "WebBloksStyle", "WebBloksTheme", "WebBloksTooltipUtils", "WebBloksUtils", "react", "useWebBloksAccessibilityModule"], (function(t, n, r, o, a, i, l) {
    var e, s, u = s || (s = o("react")),
        c = e || (e = r("react")),
        d = u.useCallback,
        m = u.useMemo,
        p = u.useRef,
        _ = o("WebBloksStyle").createStyles({
            root: {
                position: "absolute",
                zIndex: 9999
            },
            anchor: {
                position: "absolute",
                height: "100%",
                width: "100%"
            },
            contentWrapper: {
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center"
            },
            content: {
                display: "inline-block"
            },
            arrow: {
                height: o("WebBloksTooltipUtils").ARROW_SIZE,
                width: o("WebBloksTooltipUtils").TOOLTIP_HYPOTENUSE,
                zIndex: 1
            },
            arrowDropShadow: {
                zIndex: -1,
                position: "absolute"
            }
        });

    function f(e) {
        var t = e.ref,
            n = e.node,
            a = e.externalStyle,
            i = o("WebBloksComponentContext").useWebBloksContext(),
            l = i.renderNode,
            s = l(n.getSubNode("child")),
            u = n.getValues(),
            f = n.get("decoration"),
            g = o("WebBloksStyle").useStyle(n, a),
            h = g.wrapperProps,
            y = g.ref,
            C = r("WebBloksDecoration")(u, y),
            b = r("useWebBloksAccessibilityModule")(),
            v = b.FocusRegion,
            S = p(null),
            R = n == null ? void 0 : n.get("arrow_type"),
            L = o("WebBloksTooltipUtils").useCalculatePosition(S, n.get("position"), R),
            E = L[0],
            k = L[1],
            I = o("WebBloksTooltipUtils").useCalculatePositionStyle(S, k),
            T = o("WebBloksUtils").toPx(n.get("width")),
            D = o("WebBloksUtils").toPx(n.get("height")),
            x = o("WebBloksUtils").toPx(n.get("offset_horizontal")),
            $ = o("WebBloksUtils").toPx(n.get("offset_vertical")),
            P = m(function() {
                var e = babelHelpers.extends({}, I),
                    t = parseFloat(x);
                R === "shark-fin" && t > 0 ? e.marginLeft = t + o("WebBloksTooltipUtils").ARROW_SIZE / 2 : R === "shark-fin" ? e.marginLeft = o("WebBloksTooltipUtils").ARROW_SIZE / 2 : t > 0 && (e.marginLeft = t);
                var n = parseFloat($);
                return n > 0 && (k === "top" ? e.marginBottom = n : k === "bottom" && (e.marginTop = n)), e
            }, [R, x, $, I, k]),
            N = m(function() {
                var e = {};
                return k === "bottom" && (e.flexDirection = "column-reverse"), e
            }, [k]),
            M = o("WebBloksUtils").toPx(f == null ? void 0 : f.get("border_width")),
            w = parseFloat(M),
            A = n.get("margin"),
            F = o("WebBloksUtils").toPx(A == null ? void 0 : A.get("start")),
            O = o("WebBloksUtils").toPx(A == null ? void 0 : A.get("end")),
            B = m(function() {
                var e = babelHelpers.extends({}, C);
                return parseFloat(T) > 0 && (e.width = T), parseFloat(D) > 0 && (e.height = D), R === "none" ? (e.marginTop = o("WebBloksTooltipUtils").ARROW_SIZE, e.marginBottom = o("WebBloksTooltipUtils").ARROW_SIZE) : (e.marginTop = -w, e.marginBottom = -w), F != null && (e.marginLeft = F), O != null && (e.marginRight = O), e
            }, [R, w, C, D, O, F, T]),
            W = o("WebBloksTheme").useTheme().getTheme(),
            q = R != null && R !== "none",
            U = m(function() {
                var e = f == null ? void 0 : f.get("border_color"),
                    t = f == null ? void 0 : f.get("border_themed_color");
                return t != null ? o("WebBloksUtils").getRGBColorWithTheme(t, W) : e != null ? o("WebBloksUtils").convertRGBArrToString(o("WebBloksUtils").convertRGBOrHexStringToArr(e)) : null
            }, [f, W]),
            V = m(function() {
                return w * (100 / 16)
            }, [w]),
            H = o("WebBloksTooltipUtils").getArrowPolyLinePoints(E, k, R, V),
            G = C.boxShadow != null,
            z = m(function() {
                var e = {};
                return G && (C.boxShadow != null && (e.filter = "drop-shadow(" + C.boxShadow + ")"), k === "top" ? e.bottom = 0 : k === "bottom" && (e.top = 0)), e
            }, [C.boxShadow, G, k]),
            j = d(function(e) {
                return e.stopPropagation()
            }, []),
            K = c.jsx("div", babelHelpers.extends({}, h, {
                className: _.root,
                style: P,
                onScroll: j,
                children: c.jsxs("span", {
                    className: _.contentWrapper,
                    style: N,
                    children: [q && C.boxShadow != null ? c.jsxs("svg", {
                        label: "",
                        preserveAspectRatio: "none",
                        className: o("WebBloksStyle").classNames(_.arrow, _.arrowDropShadow),
                        style: z,
                        viewBox: "0 0 100 100",
                        children: [c.jsx("title", {
                            children: "Arrow drop shadow"
                        }), c.jsx("polygon", {
                            points: H
                        })]
                    }) : null, c.jsx("span", {
                        style: B,
                        className: _.content,
                        children: c.jsx(v, {
                            children: s
                        })
                    }), q ? c.jsxs("svg", {
                        label: "",
                        preserveAspectRatio: "none",
                        className: _.arrow,
                        viewBox: "0 0 100 100",
                        children: [c.jsx("title", {
                            children: "Arrow pointing to tooltip"
                        }), c.jsx("polyline", {
                            points: H,
                            strokeWidth: V,
                            stroke: U,
                            fill: B == null ? void 0 : B.background
                        })]
                    }) : null]
                })
            }));
        return c.jsxs(c.Fragment, {
            children: [c.jsx("span", {
                ref: S,
                className: _.anchor
            }), c.jsx(r("WebBloksPortal"), {
                target: t == null ? void 0 : t.current,
                children: K
            })]
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)