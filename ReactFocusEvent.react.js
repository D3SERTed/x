__d("ReactFocusEvent.react", ["ReactDOM", "ReactEventHelpers", "ReactEventHookPropagation", "ReactUseEvent.react", "react", "useUnsafeRef_DEPRECATED"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = u.useCallback,
        d = u.useEffect,
        m = u.useLayoutEffect,
        p = u.useMemo,
        _ = u.useRef,
        f = o("ReactEventHelpers").hasPointerEvents ? ["keydown", "pointermove", "pointerdown", "pointerup"] : ["keydown", "mousedown", "mousemove", "mouseup", "touchmove", "touchstart", "touchend"],
        g = {
            passive: !0
        },
        h = !0,
        y = !1;

    function C() {
        return h
    }

    function b() {
        f.forEach(function(e) {
            window.addEventListener(e, R, !0)
        })
    }

    function v(e) {
        var t = e.metaKey,
            n = e.altKey,
            r = e.ctrlKey;
        return !(t || !o("ReactEventHelpers").isMac && n || r)
    }

    function S(e) {
        var t = e.key,
            n = e.target;
        if (t === "Tab" || t === "Escape") return !1;
        var r = n.isContentEditable,
            o = n.tagName;
        return o === "INPUT" || o === "TEXTAREA" || r
    }

    function R(e) {
        if (e.type === "keydown") v(e) && (h = !0);
        else {
            var t = e.target.nodeName;
            if (t === "HTML") return;
            h = !1
        }
    }

    function L(e, t, n) {
        if (e.type === "keydown") {
            var r = e.nativeEvent;
            v(r) && !S(r) && n(!0)
        } else t.isFocused ? n(t.isFocusVisible) : (h = !1, n(!1))
    }

    function E(e, t, n, r) {
        e.forEach(function(e) {
            e.setListener(t, function(e) {
                return L(e, n, r)
            })
        })
    }

    function k() {
        var e = r("ReactUseEvent.react")("mousedown", g),
            t = r("ReactUseEvent.react")(o("ReactEventHelpers").hasPointerEvents ? "pointerdown" : "touchstart", g),
            n = r("ReactUseEvent.react")("keydown", g);
        return p(function() {
            return [e, t, n]
        }, [n, e, t])
    }

    function I() {
        d(function() {
            y || (y = !0, b())
        }, [])
    }

    function T(e, t) {
        var n = t.disabled,
            a = t.onBlur,
            i = t.onFocus,
            l = t.onFocusChange,
            s = t.onFocusVisibleChange,
            u = _({
                isFocused: !1,
                isFocusVisible: !1
            }),
            c = r("ReactUseEvent.react")("focusin", g),
            p = r("ReactUseEvent.react")("focusout", g),
            f = k();
        m(function() {
            var t = e.current,
                r = u.current;
            if (t !== null && t.nodeType === 1) {
                r.isFocused = document.activeElement === t, E(f, t, r, function(e) {
                    r.isFocused && r.isFocusVisible !== e && (r.isFocusVisible = e, s && s(e))
                });
                var d = function(t) {
                    r.isFocused && (r.isFocused = !1, a && a(t), l && l(!1), r.isFocusVisible && s && s(!1), r.isFocusVisible = h)
                };
                c.setListener(t, function(e) {
                    n !== !0 && (o("ReactEventHookPropagation").hasEventHookPropagationStopped(e, "useFocus") || (o("ReactEventHookPropagation").stopEventHookPropagation(e, "useFocus"), !r.isFocused && t === e.target && (r.isFocused = !0, r.isFocusVisible = h, i && i(e), l && l(!0), r.isFocusVisible && s && s(!0))))
                }), p.setListener(t, function(e) {
                    n !== !0 && (o("ReactEventHookPropagation").hasEventHookPropagationStopped(e, "useFocus") || (o("ReactEventHookPropagation").stopEventHookPropagation(e, "useFocus"), d(e)))
                })
            }
        }, [p, n, c, e, f, a, i, l, s]), d(function() {
            var t = e.current,
                n = u.current;
            return function() {
                if (e.current === null && n.isFocused) {
                    n.isFocused = !1;
                    var r = new window.FocusEvent("blur");
                    Object.defineProperty(r, "target", {
                        value: t
                    }), a && a(r), l && l(!1), n.isFocusVisible && s && s(!1), n.isFocusVisible = h
                }
            }
        }, void 0), I()
    }

    function D(e, t) {
        var n, a = t.disabled,
            i = t.onAfterBlurWithin,
            l = t.onBeforeBlurWithin,
            s = t.onBlurWithin,
            u = t.onFocusWithin,
            d = t.onFocusWithinChange,
            m = t.onFocusWithinVisibleChange,
            p = _({
                isFocused: !1,
                isFocusVisible: !1
            }),
            f = (n = r("ReactUseEvent.react"))("focusin", g),
            y = n("focusout", g),
            C = n("afterblur", g),
            b = n("beforeblur", g),
            v = k(),
            S = c(function(t) {
                typeof e == "function" ? e(t) : e.current = t;
                var n = p.current;
                t !== null && n !== null && (E(v, t, n, function(e) {
                    n.isFocused && n.isFocusVisible !== e && (n.isFocusVisible = e, m && m(e))
                }), f.setListener(t, function(e) {
                    a !== !0 && (o("ReactEventHookPropagation").hasEventHookPropagationStopped(e, "useFocusWithin") || (n.isFocused || (n.isFocused = !0, n.isFocusVisible = h, d && d(!0), n.isFocusVisible && m && m(!0)), !n.isFocusVisible && h && (n.isFocusVisible = h, m && m(!0)), u && u(e)))
                }), y.setListener(t, function(e) {
                    if (a !== !0) {
                        var r = e.nativeEvent.relatedTarget;
                        o("ReactEventHookPropagation").hasEventHookPropagationStopped(e, "useFocusWithin") || (n.isFocused && !o("ReactEventHelpers").isRelatedTargetWithin(t, r) ? (n.isFocused = !1, d && d(!1), n.isFocusVisible && m && m(!1), s && s(e)) : o("ReactEventHookPropagation").stopEventHookPropagation(e, "useFocusWithin"))
                    }
                }), b.setListener(t, function(e) {
                    a !== !0 && l && (l(e), C.setListener(document, function(e) {
                        i && i(e), C.setListener(document, null)
                    }))
                }))
            }, [C, b, y, a, f, v, e, i, l, s, u, d, m]);
        return I(), S
    }

    function x() {
        var e = P("mousedown", g),
            t = P(o("ReactEventHelpers").hasPointerEvents ? "pointerdown" : "touchstart", g),
            n = P("keydown", g);
        return p(function() {
            return [e, t, n]
        }, [n, e, t])
    }

    function $(e) {
        var t = e.disabled,
            n = e.onAfterBlurWithin,
            r = e.onBeforeBlurWithin,
            a = e.onBlurWithin,
            i = e.onFocusWithin,
            l = e.onFocusWithinChange,
            s = e.onFocusWithinVisibleChange,
            u = e.initializer,
            d = _({
                isFocused: !1,
                isFocusVisible: !1
            }),
            m = P("focusin", g),
            p = P("focusout", g),
            f = P("afterblur", g),
            y = P("beforeblur", g),
            C = x(),
            b = c(function(e) {
                var c = d.current,
                    _ = null;
                e !== null && c !== null ? (u && (_ = u(e)), E(C, e, c, function(e) {
                    c.isFocused && c.isFocusVisible !== e && (c.isFocusVisible = e, s && s(e))
                }), m.setListener(e, function(e) {
                    t !== !0 && (o("ReactEventHookPropagation").hasEventHookPropagationStopped(e, "useFocusWithin") || (c.isFocused || (c.isFocused = !0, c.isFocusVisible = h, l && l(!0), c.isFocusVisible && s && s(!0)), !c.isFocusVisible && h && (c.isFocusVisible = h, s && s(!0)), i && i(e)))
                }), p.setListener(e, function(n) {
                    if (t !== !0) {
                        var r = n.nativeEvent.relatedTarget;
                        o("ReactEventHookPropagation").hasEventHookPropagationStopped(n, "useFocusWithin") || (c.isFocused && !o("ReactEventHelpers").isRelatedTargetWithin(e, r) ? (c.isFocused = !1, l && l(!1), c.isFocusVisible && s && s(!1), a && a(n)) : o("ReactEventHookPropagation").stopEventHookPropagation(n, "useFocusWithin"))
                    }
                }), y.setListener(e, function(e) {
                    t !== !0 && r && (r(e), f.setListener(document, function(e) {
                        n && n(e), f.setListener(document, null)
                    }))
                })) : e === null && (m.clear(), p.clear(), y.clear(), _ != null && (_(), _ = null))
            }, [f, y, p, t, m, C, u, n, r, a, i, l, s]);
        return I(), b
    }

    function P(t, n) {
        var a = (e || (e = r("useUnsafeRef_DEPRECATED")))(null),
            i = a.current;
        if (n && (n.passive = void 0), i === null) {
            var l = o("ReactDOM").unstable_createEventHandle(t, n),
                s = new Map;
            i = {
                setListener: function(t, n) {
                    var e = s.get(t);
                    if (e !== void 0 && e(), n === null) {
                        s.delete(t);
                        return
                    }
                    e = l(t, function() {
                        n.apply(void 0, arguments)
                    }), s.set(t, e)
                },
                clear: function() {
                    for (var e = Array.from(s.values()), t = 0; t < e.length; t++) e[t]();
                    s.clear()
                }
            }, a.current = i
        }
        return i
    }
    l.getGlobalFocusVisible = C, l.useFocus = T, l.useFocusWithin_DEPRECATED = D, l.useFocusWithin = $
}), 98)