__d("WebBloksCAAGetKeyboardDetailsExtension", ["UserAgent", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = r("react")),
        u = 60,
        c = 230,
        d = 12,
        m = r("UserAgent").isDevice("iPhone"),
        p = r("UserAgent").isPlatform("Android"),
        _ = {
            hasLayoutWrapper: function() {
                return !1
            },
            wrap: function(t, n) {
                return s.jsxs(s.Fragment, {
                    children: [s.jsx("style", {
                        children: "\n          @keyframes blink_input_opacity_to_prevent_scrolling_when_focus {\n            0% { opacity: 0; }\n            100% { opacity: 1; }\n          }\n          input:focus {\n              animation: blink_input_opacity_to_prevent_scrolling_when_focus 0.01s;\n          }\n        "
                    }), n]
                })
            },
            onMount: function(t, n, r) {
                var e = window.visualViewport;
                if (e) {
                    var o = c,
                        a, i = y(n);
                    if (i) {
                        var l = i.domNode,
                            s = i.topOffset,
                            d = i.onKeyboardChange,
                            m = i.cleanup,
                            p = C(t, n, r),
                            _ = function(t) {
                                t.target instanceof HTMLInputElement && (window.clearTimeout(a), p(o - s, d))
                            },
                            f = function(t) {
                                t.target instanceof HTMLInputElement && (t.relatedTarget instanceof HTMLInputElement || (a = window.setTimeout(function() {
                                    p(0, d)
                                }, 100)))
                            },
                            g = function(t) {
                                var e, n, r, a, i = (e = (n = document.body) == null ? void 0 : n.clientHeight) != null ? e : 0,
                                    l = (r = (a = document.body) == null ? void 0 : a.clientWidth) != null ? r : 0;
                                if (i < l) {
                                    p(0, d);
                                    return
                                }
                                var s = i - t.target.height * t.target.scale;
                                s > u && (o = s)
                            };
                        return l.addEventListener("focusin", _), l.addEventListener("focusout", f), e.addEventListener("resize", g),
                            function() {
                                l.removeEventListener("focusin", _), l.removeEventListener("focusout", f), e.removeEventListener("resize", g), m()
                            }
                    }
                }
            }
        },
        f = {
            hasLayoutWrapper: function() {
                return !1
            },
            onMount: function(t, n, r) {
                var e = window.visualViewport;
                if (e) {
                    var o = y(n);
                    if (o) {
                        var a = o.topOffset,
                            i = o.onKeyboardChange,
                            l = o.cleanup,
                            s = C(t, n, r),
                            c = !1,
                            d = function(t) {
                                var e, n, r, o, l = (e = (n = document.body) == null ? void 0 : n.clientHeight) != null ? e : 0,
                                    d = (r = (o = document.body) == null ? void 0 : o.clientWidth) != null ? r : 0;
                                if (l < d) {
                                    s(0, i);
                                    return
                                }
                                var m = l - t.target.height * t.target.scale - a;
                                m = m < u ? 0 : m;
                                var p = !1;
                                !c && m > u ? (c = !0, p = !0) : c && m <= u && (c = !1, p = !0), p && s(m, i)
                            };
                        return e.addEventListener("resize", d),
                            function() {
                                e.removeEventListener("resize", d), l()
                            }
                    }
                }
            }
        },
        g = p ? f : m ? _ : {},
        h = g,
        y = function(t) {
            var e, n, r = (e = t.current.uiMutableContainer.domNode) == null ? void 0 : e.current;
            if (!r) return null;
            var o = Math.max(0, r.getBoundingClientRect().top - d),
                a = (n = document.body) != null ? n : r,
                i = {
                    transition: a.style.transition,
                    transform: a.style.transform
                };
            m && (a.style.transition = "all 180ms ease-in-out");

            function l(e) {
                if (a) {
                    var t = e ? "-" + o + "px" : 0;
                    a.style.transform = "translateY(" + t + ")"
                }
            }

            function s() {
                a.style.transform = i.transform, a.style.transition = i.transition
            }
            return {
                domNode: r,
                topOffset: o,
                onKeyboardChange: l,
                cleanup: s
            }
        },
        C = function(t, n, r) {
            var e = r.executeCatch,
                o = t.getExpression("on_keyboard_size_change");
            return function(t, a) {
                o != null && (e(n.current, o, [t, n.current, r]), a && a(t > 0))
            }
        };
    l.default = h
}), 98)