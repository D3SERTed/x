__d("WebBloksRichTextResizeToFit", ["WebBloksRichTextContext", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = u.useLayoutEffect,
        p = u.useRef,
        _ = u.useState,
        f = 12,
        g = 128;

    function h(e) {
        var t = e.children,
            n = e.node,
            o = p(null),
            a = p(null),
            i = p(null),
            l = d(r("WebBloksRichTextContext")),
            u = l.maxNumberOfLines,
            h = n.get("styles"),
            b = C(h),
            v = b.maxFontSize,
            S = b.minFontSize,
            R = _(function() {
                return y(f, g)
            }),
            L = R[0],
            E = R[1],
            k = c(function() {
                var e = L.min,
                    t = L.max;

                function n() {
                    var e, t, n = (e = o == null || (t = o.current) == null ? void 0 : t.offsetHeight) != null ? e : 0,
                        r = window.getComputedStyle(o == null ? void 0 : o.current).getPropertyValue("line-height");
                    return Math.floor(n / parseInt(r, 10))
                }
                var r = n() <= u,
                    a = Math.floor((e + t) / 2);
                r ? e = L.mid + 1 : t = L.mid - 1, E(function(n) {
                    return babelHelpers.extends({}, n, {
                        mid: a,
                        max: t,
                        min: e
                    })
                })
            }, [u, L.max, L.mid, L.min]);
        return m(function() {
            return k()
        }, [k, u, L.max, L.mid, L.min]), m(function() {
            i.current !== u && (i.current = u, E(function() {
                return y(S - 1, v)
            }))
        }, [v, u, S]), m(function() {
            var e = o.current;
            if (e != null) {
                var t = new ResizeObserver(function() {
                    window.clearTimeout(a.current), a.current = window.setTimeout(function() {
                        E(function() {
                            return y(S, v)
                        })
                    }, 100)
                });
                return t.observe(e),
                    function() {
                        t.unobserve(e), window.clearTimeout(a.current)
                    }
            }
        }, [v, S]), s.jsx("span", {
            ref: o,
            style: {
                fontSize: L.mid + "px",
                display: "inline-block"
            },
            children: t
        })
    }
    h.displayName = h.name + " [from " + i.id + "]";

    function y(e, t) {
        return {
            min: e,
            max: t,
            mid: Math.floor(t / 2)
        }
    }

    function C(e) {
        var t = g,
            n = f;
        if (e != null)
            for (var r of e) switch (r == null ? void 0 : r.styleId) {
                case "bk.style.textspan.ResizeToFitStyle": {
                    var a = r.get("min_text_size");
                    a != null && (n = parseFloat(o("WebBloksUtils").toPx(a)));
                    var i = r.get("max_text_size");
                    i != null && (t = parseFloat(o("WebBloksUtils").toPx(i)))
                }
            }
        return {
            maxFontSize: t,
            minFontSize: n
        }
    }
    l.default = h
}), 98)