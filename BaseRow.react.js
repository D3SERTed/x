__d("BaseRow.react", ["BaseRowContext", "BaseView.react", "react", "useBaseRowA11yWrap", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref", "align", "children", "columns", "direction", "expanding", "role", "verticalAlign", "wrap", "xstyle"],
        s, u = s || (s = o("react")),
        c = s.useMemo,
        d = {
            expanding: {
                flexBasis: "x1r8uery",
                flexGrow: "x1iyjqo2",
                flexShrink: "xs83m0k",
                minWidth: "xeuugli",
                $$css: !0
            },
            row: {
                display: "x78zum5",
                flexShrink: "x2lah0s",
                position: "x1n2onr6",
                $$css: !0
            }
        },
        m = {
            center: {
                justifyContent: "xl56j7k",
                $$css: !0
            },
            end: {
                justifyContent: "x13a6bvl",
                $$css: !0
            },
            justify: {
                justifyContent: "x1qughib",
                $$css: !0
            },
            start: {
                justifyContent: "x1nhvcw1",
                $$css: !0
            }
        },
        p = {
            bottom: {
                alignItems: "xuk3077",
                $$css: !0
            },
            center: {
                alignItems: "x6s0dn4",
                $$css: !0
            },
            stretch: {
                alignItems: "x1qjc9v5",
                $$css: !0
            },
            top: {
                alignItems: "x1cy8zhl",
                $$css: !0
            }
        },
        _ = {
            backward: {
                flexDirection: "x15zctf7",
                $$css: !0
            },
            forward: {
                flexDirection: "x1q0g3np",
                $$css: !0
            }
        },
        f = {
            backward: {
                flexWrap: "x8hhl5t",
                $$css: !0
            },
            forward: {
                flexWrap: "x1a02dak",
                $$css: !0
            },
            none: {
                flexWrap: "xozqiw3",
                $$css: !0
            }
        },
        g = {
            end: "start",
            start: "end"
        };

    function h(t) {
        var n = t.ref,
            o = t.align,
            a = o === void 0 ? "justify" : o,
            i = t.children,
            l = t.columns,
            s = l === void 0 ? 0 : l,
            h = t.direction,
            y = h === void 0 ? "forward" : h,
            C = t.expanding,
            b = C === void 0 ? !1 : C,
            v = t.role,
            S = t.verticalAlign,
            R = S === void 0 ? "stretch" : S,
            L = t.wrap,
            E = L === void 0 ? "none" : L,
            k = t.xstyle,
            I = babelHelpers.objectWithoutPropertiesLoose(t, e),
            T = c(function() {
                return {
                    columns: s,
                    wrap: E
                }
            }, [s, E]),
            D = r("useBaseRowA11yWrap")(y === "forward" && E === "backward"),
            x = D[0],
            $ = D[1],
            P = r("useMergeRefs")(n, $),
            N = i;
        if (y === "forward" && E === "backward" && x && Array.isArray(i)) {
            var M = i;
            if (M.length === 2) {
                var w = M[0],
                    A = M[1];
                N = [A, w]
            }
        }
        return u.jsx(r("BaseView.react"), babelHelpers.extends({}, I, {
            ref: P,
            role: v,
            xstyle: [d.row, b && d.expanding, m[y === "backward" && (a === "start" || a === "end") ? g[a] : a], p[R], f[E], x && y === "forward" && E === "backward" && Array.isArray(i) && i.length === 2 && f.forward, _[y], k],
            children: u.jsx(r("BaseRowContext").Provider, {
                value: T,
                children: N
            })
        }))
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 98)