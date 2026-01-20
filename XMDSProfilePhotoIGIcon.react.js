__d("XMDSProfilePhotoIGIcon.react", ["MetaBrandInstagramFilled24Icon.react", "react", "useCurrentDisplayMode", "useSetAttributeRef"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useId;

    function m(e) {
        var t = e.viewBox,
            n = t === void 0 ? null : t,
            o = r("useCurrentDisplayMode")() === "dark",
            a = d(),
            i = r("useSetAttributeRef")("id", a),
            l = d(),
            u = r("useSetAttributeRef")("id", l),
            c = "url(#" + a + ")",
            m = "url(#" + l + ")",
            _ = p(c, m),
            f = s.jsx(r("MetaBrandInstagramFilled24Icon.react"), babelHelpers.extends({}, {
                0: {
                    className: "xe3v8dz"
                },
                1: {
                    className: "xtehgxx"
                }
            } [!!o << 0], {
                height: "100%",
                width: "100%"
            }));
        return s.jsx("svg", {
            className: "x5yr21d xh8yej3",
            viewBox: n,
            children: o ? s.jsx(s.Fragment, {
                children: f
            }) : s.jsxs(s.Fragment, {
                children: [s.jsxs("defs", {
                    children: [s.jsxs("linearGradient", {
                        id: a,
                        ref: i,
                        suppressHydrationWarning: !0,
                        x1: "69.27%",
                        x2: "128.20%",
                        y1: "129.46%",
                        y2: "29.46%",
                        children: [s.jsx("stop", {
                            offset: "0",
                            stopColor: "#FDD074"
                        }), s.jsx("stop", {
                            offset: "25%",
                            stopColor: "#F77F34"
                        }), s.jsx("stop", {
                            offset: "50%",
                            stopColor: "#DD326E"
                        }), s.jsx("stop", {
                            offset: "75%",
                            stopColor: "#D82B7E"
                        }), s.jsx("stop", {
                            offset: "100%",
                            stopColor: "#A432B1"
                        })]
                    }), s.jsx("mask", {
                        id: l,
                        ref: u,
                        suppressHydrationWarning: !0,
                        children: f
                    })]
                }), s.jsx("rect", {
                    fill: c,
                    height: "100%",
                    mask: m,
                    ref: _,
                    suppressHydrationWarning: !0,
                    width: "100%"
                })]
            })
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e, t) {
        return c(function(n) {
            n != null && (n.setAttribute("fill", e), n.setAttribute("mask", t))
        }, [e, t])
    }
    l.default = m
}), 98)