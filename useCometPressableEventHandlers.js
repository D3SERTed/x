__d("useCometPressableEventHandlers", ["ExecutionEnvironment", "XPlatReactNestedPressableContext", "emptyObject", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useContext,
        p = c.useEffect,
        _ = c.useLayoutEffect,
        f = c.useRef,
        g = c.useState,
        h = new Set;
    (e || (e = r("ExecutionEnvironment"))).canUseDOM && document.addEventListener("mousedown", function() {
        h.forEach(function(e) {
            return e()
        })
    }, !0);
    var y = function(t) {
            return h.add(t),
                function() {
                    h.delete(t)
                }
        },
        C = new Set;
    (e || (e = r("ExecutionEnvironment"))).canUseDOM && document.addEventListener("keydown", function(e) {
        switch (e.key) {
            case "ArrowUp":
            case "ArrowRight":
            case "ArrowDown":
            case "ArrowLeft":
            case "Tab":
            case "Enter":
            case " ":
            case "Escape":
                C.forEach(function(e) {
                    return e()
                })
        }
    }, !0);
    var b = function(t) {
            return C.add(t),
                function() {
                    C.delete(t)
                }
        },
        v = (e || (e = r("ExecutionEnvironment"))).canUseDOM ? null : !0;

    function S() {
        return v == null && (v = !window.matchMedia("(pointer: coarse)").matches), v
    }
    var R = 0,
        L = 1;

    function E(e) {
        var t = e.clickOnSpace,
            n = t === void 0 ? !1 : t,
            o = e.disabled,
            a = o === void 0 ? !1 : o,
            i = e.onFocusChange,
            l = e.onFocusIn,
            s = e.onFocusOut,
            c = e.onFocusVisibleChange,
            h = e.onHoverChange,
            C = e.onHoverIn,
            v = e.onHoverOut,
            E = e.onPress,
            k = e.onPressChange,
            I = e.onPressIn,
            T = e.onPressOut,
            D = e.testOnly_pressed,
            x = D === void 0 ? !1 : D,
            $ = m(r("XPlatReactNestedPressableContext")),
            P = f(R),
            N = g(!1),
            M = N[0],
            w = N[1],
            A = g(a),
            F = A[0],
            O = A[1],
            B = g(x),
            W = B[0],
            q = B[1],
            U = g(!1),
            V = U[0],
            H = U[1],
            G = g(!1),
            z = G[0],
            j = G[1],
            K = g(!1),
            Q = K[0],
            X = K[1];
        p(function() {
            var e = y(function() {
                    P.current = R
                }),
                t = b(function() {
                    P.current = L
                });
            return function() {
                e(), t()
            }
        }, []);
        var Y = d(function(e) {
                q(e), k && k(e)
            }, [k]),
            J = d(function(e) {
                H(e), i && i(e), (P.current === L || !e && z) && (j(e), c && c(e))
            }, [i, c, z]),
            Z = d(function(e) {
                X(e), h && h(e)
            }, [h]),
            ee = g(x),
            te = ee[0],
            ne = ee[1];
        _(function() {
            x !== te && (Y(x), ne(x))
        }, [te, Y, x]);
        var re = f(null),
            oe = d(function(e) {
                J(!0), l && l(e)
            }, [l, J]),
            ae = d(function(e) {
                V && (J(!1), s && s(e))
            }, [V, s, J]),
            ie = d(function(e) {
                S() && (M && (Y(!0), !W && I && I(e)), Z(!0), C && C(e))
            }, [M, C, I, W, Z, Y]),
            le = d(function(e) {
                W && (Y(!1), T && T(e)), Q && (Z(!1), v && v(e))
            }, [Q, v, T, W, Z, Y]),
            se = d(function(e) {
                w(!0), Y(!0), I && I(e)
            }, [I, Y]),
            ue = d(function(e) {
                w(!1), W && (Y(!1), T && T(e))
            }, [T, W, Y]),
            ce = f(!1),
            de = d(function(e) {
                ce.current = e.touches.length === 1, Y(ce.current), ce.current && I != null && I(e)
            }, [I, Y]),
            me = d(function(e) {
                ce.current = !1, W && (Y(!1), T && T(e))
            }, [T, W, Y]),
            pe = d(function(e) {
                W && (Y(!1), ce.current && e.touches.length === 1 && T && T(e))
            }, [T, W, Y]);
        p(function() {
            if (M && !Q) {
                var e = function() {
                    w(!1)
                };
                return document.addEventListener("mouseup", e, {
                        capture: !0,
                        passive: !0
                    }),
                    function() {
                        document.removeEventListener("mouseup", e, {
                            capture: !0
                        })
                    }
            }
            return function() {}
        }, [$, M, Y, Q]);
        var _e = d(function(e) {
                var t = e.target;
                E != null && t instanceof HTMLElement && t.tagName === "LABEL" && e.preventDefault(), w(!1), E && E(e)
            }, [E]),
            fe = d(function(e) {
                e.key === "Enter" && E && E(e), e.key === " " && n && E && E(e)
            }, [n, E]);
        a !== F && (a && (Y(!1), J(!1), Z(!1)), O(a));
        var ge = a ? r("emptyObject") : {
                onBlur: ae,
                onClick: _e,
                onFocus: oe,
                onKeyDown: fe,
                onMouseDown: se,
                onMouseEnter: ie,
                onMouseLeave: le,
                onMouseUp: ue,
                onTouchEnd: pe,
                onTouchMove: me,
                onTouchStart: de
            },
            he = d(function(e) {
                var t = e.children;
                return u.jsx(r("XPlatReactNestedPressableContext").Provider, {
                    value: !0,
                    children: t
                })
            }, []);
        return [re, $, {
            disabled: a,
            focused: V,
            focusVisible: z,
            hovered: Q,
            pressed: W
        }, ge, he]
    }
    l.default = E
}), 98)