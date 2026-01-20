__d("BaseScrollRegionObserver.react", ["intersectionObserverEntryIsIntersecting", "react", "stylex", "useIntersectionObserver"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useMemo,
        d = {
            end: {
                bottom: "x1ey2m1c",
                $$css: !0
            },
            start: {
                top: "x13vifvy",
                $$css: !0
            },
            target: {
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                opacity: "xg01cxk",
                position: "x10l6tqk",
                zIndex: "x8knxv4",
                $$css: !0
            }
        };

    function m(e) {
        var t = e.end,
            n = e.rootRef,
            r = e.start,
            o = r ? u.jsx(p, {
                callback: r.callback,
                rootRef: n,
                xstyle: [d.target, d.start, r.heightXStyle]
            }) : null,
            a = t ? u.jsx(p, {
                callback: t.callback,
                rootRef: n,
                xstyle: [d.target, d.end, t.heightXStyle]
            }) : null;
        return u.jsxs(u.Fragment, {
            children: [o, a]
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(t) {
        var n = t.callback,
            o = t.rootRef,
            a = t.xstyle,
            i = c(function() {
                return {
                    root: function() {
                        return o == null ? void 0 : o.current
                    },
                    rootMargin: {
                        bottom: 0,
                        left: 0,
                        right: 0,
                        top: 0
                    },
                    threshold: 0
                }
            }, [o]),
            l = r("useIntersectionObserver")(function(e) {
                var t = r("intersectionObserverEntryIsIntersecting")(e);
                n(t)
            }, i);
        return u.jsx("div", babelHelpers.extends({}, (e || (e = r("stylex"))).props(a), {
            ref: l
        }))
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = m
}), 98)