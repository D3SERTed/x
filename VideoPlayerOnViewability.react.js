__d("VideoPlayerOnViewability.react", ["DOMRectIsEqual", "DOMRectReadOnly", "VideoPlayerViewabilityConstants", "emptyFunction", "react", "useIntersectionObserver", "useUnsafeRef_DEPRECATED"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useMemo,
        p = c.useRef,
        _ = 10,
        f = [.25, .75, .99, 1].concat(new Array(10).fill().map(function(e, t) {
            return t / 10
        }));

    function g(t) {
        var n = t.viewportMargins,
            o = p(-1),
            a = p(-1),
            i = p(r("DOMRectReadOnly").fromRect({
                height: 0,
                width: 0,
                x: 0,
                y: 0
            })),
            l = p(null),
            s = p(null),
            c = -n.top + "px " + -n.right + "px " + -n.bottom + "px " + -n.left + "px",
            g = t.onVideoPlayerViewabilityInfoChange || r("emptyFunction"),
            h = _,
            y = d(function(e) {
                if (e.time > a.current && !r("DOMRectIsEqual")(e.boundingClientRect, i.current)) {
                    var t = e.boundingClientRect,
                        n = t.height,
                        o = t.width,
                        s = t.x,
                        u = t.y,
                        c = l.current,
                        d = r("DOMRectReadOnly").fromRect({
                            height: n,
                            width: o,
                            x: s,
                            y: u
                        });
                    if (i.current = d, a.current = e.time, c === null || c <= 0 || c <= r("VideoPlayerViewabilityConstants").DEFAULT_VIEWABILITY_PERCENTAGE_FOR_PAUSE) return;
                    g({
                        positionToViewport: d,
                        visiblePercentage: c
                    })
                }
            }, [i, l, g]),
            C = d(function(e) {
                if (e.time > o.current && (e.intersectionRatio !== l.current || !r("DOMRectIsEqual")(e.boundingClientRect, i.current))) {
                    var t = e.boundingClientRect,
                        n = t.height,
                        u = t.width,
                        c = t.x,
                        d = t.y,
                        m = e.intersectionRatio,
                        p = r("DOMRectReadOnly").fromRect({
                            height: n,
                            width: u,
                            x: c,
                            y: d
                        }),
                        _ = s.current,
                        f = _,
                        h = !1,
                        y = Math.abs((_ || 0) * 100 - (m || 0) * 100);
                    (m !== null && y >= 1 || y > 0 && m < (_ || 0)) && (f = m, s.current = m, h = !0), l.current = m, o.current = e.time;
                    var C = i.current;
                    if (i.current = p, a.current = e.time, !h && r("DOMRectIsEqual")(C, p)) return;
                    f !== null && g({
                        positionToViewport: p,
                        visiblePercentage: f
                    })
                }
            }, [a, i, l, g, o]),
            b = m(function() {
                for (var e = [], t = 1; t <= h; t++) e.push("-" + (100 - t / h * 100) + "% 0% 0% 0%");
                return e
            }, [h]),
            v = (e || (e = r("useUnsafeRef_DEPRECATED")))([]);
        v.current = [];
        for (var S = 0; S < b.length; S++) v.current.push(d(r("useIntersectionObserver")(y, {
            root: null,
            rootMargin: b[S],
            threshold: f
        }), [b[S], f, r("useIntersectionObserver")]));
        var R = v.current.length,
            L = d(function(e) {
                for (var t = 0; t < R; t++) v.current[t](e)
            }, [R, v]),
            E = d(r("useIntersectionObserver")(C, {
                root: null,
                rootMargin: c,
                threshold: f
            }), [C, c, f, r("useIntersectionObserver")]),
            k = d(function(e) {
                E(e), L(e)
            }, [E, L]);
        return u.jsx("div", {
            className: "x5yr21d x1uhb9sk xh8yej3",
            ref: k,
            children: u.Children.only(t.children)
        })
    }
    g.displayName = g.name + " [from " + i.id + "]", l.default = g
}), 98)