__d("useIntersectionObserver", ["DOMRectReadOnly", "ExecutionEnvironment", "JSScheduler", "observeIntersection", "react", "useDynamicCallbackDANGEROUS"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = s || (s = o("react")),
        d = s,
        m = d.useCallback,
        p = d.useLayoutEffect,
        _ = d.useRef,
        f = {
            bottom: 0,
            left: 0,
            right: 0,
            top: 0
        },
        g = r("DOMRectReadOnly").fromRect(),
        h = {
            bottom: 0,
            height: 0,
            left: 0,
            right: 0,
            top: 0,
            width: 0,
            x: 0,
            y: 0
        };

    function y(e) {
        var t;
        if (e == null) t = f;
        else {
            if (typeof e == "string") return e;
            typeof e == "number" ? t = {
                bottom: e,
                left: e,
                right: e,
                top: e
            } : t = babelHelpers.extends({}, f, e)
        }
        var n = t,
            r = n.bottom,
            o = n.left,
            a = n.right,
            i = n.top;
        return i + "px " + a + "px " + r + "px " + o + "px"
    }

    function C(e, t, n, o) {
        var a = t.root,
            i = t.rootMargin,
            l = t.scrollMargin,
            s = t.threshold,
            u = a === null ? null : a(),
            c = e == null || e.element !== n || e.onIntersect !== o || e.observedRoot !== u || e.rootMargin !== i || e.scrollMargin !== l || e.threshold !== s;
        if (c) {
            e && e.subscription.remove();
            var d = r("observeIntersection")(n, o, {
                root: u,
                rootMargin: y(i),
                scrollMargin: y(l),
                threshold: s
            });
            return babelHelpers.extends({}, t, {
                element: n,
                observedRoot: u,
                onIntersect: o,
                subscription: d
            })
        }
        return e
    }

    function b(e, t) {
        var n = t.root,
            a = t.rootMargin,
            i = t.scrollMargin,
            l = t.threshold,
            s = t.disabled,
            c = s === void 0 ? !1 : s,
            d = _(null),
            f = _(null),
            y = _(null),
            b = _(null),
            v = _(!1),
            S = r("useDynamicCallbackDANGEROUS")(e),
            R = m(function(e) {
                if (d.current !== e) {
                    if (d.current != null && e == null) {
                        b.current != null && (u || (u = o("JSScheduler"))).cancelCallback(b.current);
                        var t = d.current;
                        b.current = (u || (u = o("JSScheduler"))).scheduleImmediatePriCallback(function() {
                            d.current === null && v.current === !1 && S({
                                boundingClientRect: h,
                                intersectionRatio: 0,
                                intersectionRect: h,
                                isIntersecting: !1,
                                isVisible: !1,
                                rootBounds: g,
                                target: t,
                                time: Date.now()
                            }), b.current = null
                        })
                    }
                    d.current = e, f.current != null && (f.current.subscription.remove(), f.current = null), y.current != null && (u || (u = o("JSScheduler"))).cancelCallback(y.current), y.current = (u || (u = o("JSScheduler"))).scheduleImmediatePriCallback(function() {
                        d.current != null && (f.current = C(f.current, {
                            root: n,
                            rootMargin: a,
                            scrollMargin: i,
                            threshold: l
                        }, d.current, S)), y.current = null
                    })
                }
            }, [S, n, a, i, l]);
        return p(function() {
            if (!c) return y.current != null && (u || (u = o("JSScheduler"))).cancelCallback(y.current), y.current = (u || (u = o("JSScheduler"))).scheduleImmediatePriCallback(function() {
                    d.current != null && (f.current = C(f.current, {
                        root: n,
                        rootMargin: a,
                        scrollMargin: i,
                        threshold: l
                    }, d.current, S)), y.current = null
                }),
                function() {
                    f.current != null && (f.current.subscription.remove(), f.current = null), y.current != null && ((u || (u = o("JSScheduler"))).cancelCallback(y.current), y.current = null)
                }
        }, [S, n, c, a, i, l]), p(function() {
            return v.current = !1,
                function() {
                    v.current = !0
                }
        }, []), R
    }

    function v(e, t, n) {
        return function(e) {}
    }
    var S = (e || (e = r("ExecutionEnvironment"))).canUseDOM ? b : v;
    l.default = S
}), 98)