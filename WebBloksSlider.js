__d("WebBloksSlider", ["WebBloksComponentContext", "WebBloksConstants", "WebBloksEnvironmentContext", "WebBloksMutations", "WebBloksStyle", "WebBloksTheme", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    var e = ["onChange", "onChangeEnd", "onChangeStart", "railColor", "thumbColor", "thumbSize", "trackColor", "trackHeight", "value"],
        s = ["aria-label", "disabled"],
        u, c = u || (u = o("react")),
        d = u,
        m = d.useCallback,
        p = d.useEffect,
        _ = d.useMemo,
        f = d.useRef,
        g = d.useState,
        h = 0,
        y = 100,
        C = o("WebBloksStyle").createStyles({
            wrapper: {
                touchAction: "none",
                pointerEvents: "all",
                position: "relative",
                cursor: "pointer",
                width: "100%"
            },
            rail: {
                borderRadius: 2,
                width: "100%",
                position: "absolute",
                top: 0,
                bottom: 0,
                marginTop: "auto",
                marginBottom: "auto"
            },
            track: {
                borderRadius: 2,
                position: "absolute",
                top: 0,
                bottom: 0,
                marginTop: "auto",
                marginBottom: "auto"
            },
            thumbWrapper: {
                position: "relative"
            },
            thumb: {
                borderRadius: "50%",
                boxShadow: "0 0 5px gainsboro",
                position: "absolute",
                cursor: "pointer",
                transform: "translate(-50%, 0)"
            }
        });

    function b(e) {
        var t, n = e.node,
            r = e.externalStyle,
            a = n.get("thumb_diameter"),
            i = n.get("track_height"),
            l = n.getSubNode("thumb_color"),
            s = n.getSubNode("unfilled_track_color"),
            u = n.getSubNode("filled_track_color"),
            d = n.get("initial_value"),
            m = n.get("progress"),
            _ = n.getExpression("on_change"),
            f = n.getExpression("on_start_touch"),
            h = n.getExpression("on_end_touch"),
            C = o("WebBloksComponentContext").useWebBloksContext(),
            b = C.bloksContext,
            S = C.executeCatch,
            R = o("WebBloksTheme").useTheme().getTheme(),
            L = o("WebBloksStyle").useStyle(n, r),
            E = L.wrapper,
            k = L.wrapperProps,
            I = a != null ? parseFloat(a) : 24,
            T = i != null ? parseFloat(i) : 4,
            D = l != null ? o("WebBloksUtils").getRGBColorWithTheme(l, R) : o("WebBloksTheme").WebBloksThemeVars["primary-bg"],
            x = s != null ? o("WebBloksUtils").getRGBColorWithTheme(s, R) : "#DBDBDB",
            $ = u != null ? o("WebBloksUtils").getRGBColorWithTheme(u, R) : o("WebBloksTheme").WebBloksThemeVars["fds-gray-65"],
            P = g(((t = d != null ? d : m) != null ? t : 0) * y),
            N = P[0],
            M = P[1],
            w = g(!1),
            A = w[0],
            F = w[1];
        p(function() {
            !A && m != null && (M(m * y), o("WebBloksMutations").updateProperty(b.treeManager, n, "progress", null))
        }, [b.treeManager, A, n, m, N]);
        var O = function(t) {
                _ != null && S(n, _, [Number(t) / y, b]), M(Number(t))
            },
            B = function(t) {
                f != null && S(n, f, [t, b]), F(!0)
            },
            W = function(t) {
                h != null && S(n, h, [t, b]), F(!1)
            };
        return E(c.jsx(v, babelHelpers.extends({}, k, {
            onChange: O,
            onChangeStart: B,
            onChangeEnd: W,
            value: N,
            thumbSize: I,
            railColor: x,
            trackColor: $,
            trackHeight: T,
            thumbColor: D
        })))
    }
    b.displayName = b.name + " [from " + i.id + "]";

    function v(t) {
        var n = t.onChange,
            r = t.onChangeEnd,
            a = t.onChangeStart,
            i = t.railColor,
            l = t.thumbColor,
            u = t.thumbSize,
            d = t.trackColor,
            p = t.trackHeight,
            _ = t.value,
            f = babelHelpers.objectWithoutPropertiesLoose(t, e),
            b = o("WebBloksEnvironmentContext").useWebBloksEnvironment().isRtl,
            v = m(function(e) {
                a == null || a(e)
            }, [a]),
            L = m(function(e) {
                n == null || n(e)
            }, [n]),
            E = m(function(e) {
                r == null || r(e)
            }, [r]),
            k = b ? y - _ : _,
            I = S(k, b),
            T = I.trackStart,
            D = I.trackEnd,
            x = R({
                onChange: L,
                onChangeStart: v,
                onChangeEnd: E,
                min: h,
                max: y,
                isRTL: b,
                value: _
            }),
            $ = x.onMouseDown,
            P = x.onPointerDown,
            N = x.onTouchStart,
            M = x.thumbRef,
            w = x.wrapperRef,
            A = g(!1),
            F = A[0],
            O = A[1],
            B = m(function(e) {
                var t = _;
                if (e.keyCode === o("WebBloksConstants").KEY_LEFT) t -= 1;
                else if (e.keyCode === o("WebBloksConstants").KEY_RIGHT) t += 1;
                else return;
                F || (O(!0), v(t)), L(t)
            }, [F, L, v, _]),
            W = m(function(e) {
                e.keyCode !== o("WebBloksConstants").KEY_LEFT && e.keyCode !== o("WebBloksConstants").KEY_RIGHT || (O(!1), E(_))
            }, [E, _]),
            q = f["aria-label"],
            U = f.disabled,
            V = babelHelpers.objectWithoutPropertiesLoose(f, s);
        return c.jsxs("div", babelHelpers.extends({}, V, {
            ref: w,
            className: C.wrapper,
            onMouseDown: $,
            onPointerDown: P,
            onTouchStart: N,
            style: {
                height: u
            },
            children: [c.jsx("div", {
                className: C.rail,
                style: {
                    height: p,
                    backgroundColor: i
                }
            }), c.jsx("div", {
                className: C.track,
                style: {
                    left: T + "%",
                    right: D + "%",
                    height: p,
                    backgroundColor: d
                }
            }), c.jsx("div", {
                className: C.thumbWrapper,
                style: {
                    marginLeft: u / 2,
                    marginRight: u / 2
                },
                children: c.jsx("div", {
                    ref: M,
                    className: C.thumb,
                    role: "slider",
                    "aria-label": q,
                    "aria-valuenow": _,
                    "aria-valuemin": h,
                    "aria-valuemax": y,
                    disabled: U,
                    onKeyDown: B,
                    onKeyUp: W,
                    tabIndex: 0,
                    style: {
                        left: k + "%",
                        height: u,
                        width: u,
                        backgroundColor: l
                    }
                })
            })]
        }))
    }
    v.displayName = v.name + " [from " + i.id + "]";

    function S(e, t) {
        var n, r;
        if (n = h, r = y - e, t) {
            var o = n;
            n = r, r = o
        }
        return {
            trackStart: n,
            trackEnd: r
        }
    }

    function R(e) {
        var t = e.max,
            n = e.min,
            r = e.onChange,
            o = e.onChangeEnd,
            a = e.onChangeStart,
            i = e.isRTL,
            l = e.value,
            s = f(null),
            u = f(null),
            c = f(null),
            d = m(function(e) {
                var o, l = e.clientX;
                if (s.current != null) {
                    var c = E(s.current, l, n, t, i);
                    (o = u.current) == null || o.focus(), a == null || a(c), r == null || r(c)
                }
            }, [t, n, r, a, u, s, i]),
            p = m(function(e) {
                var o = e.clientX;
                if (s.current != null) {
                    var a = E(s.current, o, n, t, i);
                    r == null || r(a)
                }
            }, [i, t, n, r, s]),
            g = m(function() {
                o == null || o(l)
            }, [o, l]);
        return _(function() {
            if (window.PointerEvent === void 0) {
                var e = function(t) {
                        t.button === 0 && (p == null || p({
                            clientX: t.clientX,
                            pageX: t.pageX,
                            pageY: t.pageY
                        }))
                    },
                    t = function(r) {
                        r.button === 0 && (g == null || g(), window.removeEventListener("mousemove", e, !1), window.removeEventListener("mouseup", t, !1))
                    },
                    n = function(r) {
                        r.button === 0 && (d == null || d({
                            clientX: r.clientX,
                            pageX: r.pageX,
                            pageY: r.pageY
                        }), r.stopPropagation(), r.preventDefault(), window.addEventListener("mousemove", e, !1), window.addEventListener("mouseup", t, !1))
                    },
                    r = function(t) {
                        var e = L(t, c);
                        if (e != null) {
                            var n = e.clientX,
                                r = e.pageX,
                                o = e.pageY;
                            p == null || p({
                                clientX: n,
                                pageX: r,
                                pageY: o
                            })
                        }
                    },
                    o = function(t) {
                        var e = L(t, c);
                        e != null && (g == null || g(), c.current = null, window.removeEventListener("touchmove", r, !1), window.removeEventListener("touchend", o, !1), window.removeEventListener("touchcancel", o, !1))
                    },
                    a = function(t) {
                        if (!(t.changedTouches.length === 0 || c.current != null)) {
                            var e = t.changedTouches[0];
                            t.stopPropagation(), t.preventDefault(), c.current = e.identifier, d == null || d({
                                clientX: e.clientX,
                                pageX: e.pageX,
                                pageY: e.pageY
                            }), window.addEventListener("touchmove", r, !1), window.addEventListener("touchend", o, !1), window.addEventListener("touchcancel", o, !1)
                        }
                    };
                return {
                    onMouseDown: n,
                    onTouchStart: a,
                    wrapperRef: s,
                    thumbRef: u
                }
            } else {
                var i = function(t) {
                        t.pointerId === c.current && (p == null || p({
                            clientX: t.clientX,
                            pageX: t.pageX,
                            pageY: t.pageY
                        }))
                    },
                    l = function(t) {
                        t.pointerId === c.current && (g == null || g(), c.current = null, window.removeEventListener("pointermove", i, !1), window.removeEventListener("pointerup", l, !1), window.removeEventListener("pointercancel", l, !1))
                    },
                    m = function(t) {
                        t.button === 0 && c.current == null && (d == null || d({
                            clientX: t.clientX,
                            pageX: t.pageX,
                            pageY: t.pageY
                        }), t.stopPropagation(), t.preventDefault(), c.current = t.pointerId, window.addEventListener("pointermove", i, !1), window.addEventListener("pointerup", l, !1), window.addEventListener("pointercancel", l, !1))
                    };
                return {
                    onPointerDown: m,
                    wrapperRef: s,
                    thumbRef: u
                }
            }
        }, [d, p, g])
    }

    function L(e, t) {
        var n = Array.from(e.changedTouches).findIndex(function(e) {
            var n = e.identifier;
            return n === t.current
        });
        return n < 0 ? null : e.changedTouches[n]
    }

    function E(e, t, n, r, o) {
        var a = e.getBoundingClientRect(),
            i = a.left,
            l = a.width,
            s = t - i;
        return o && (s = i + l - t), k(s / l * (r - n) + n, n, r)
    }

    function k(e, t, n) {
        return Math.min(Math.max(Math.round(e), t), n)
    }
    l.default = b
}), 98)