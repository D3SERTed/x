__d("IGDSIconButton.react", ["BaseButton.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState,
        c = {
            root: {
                alignItems: "x6s0dn4",
                backgroundColor: "xjbqb8w",
                borderTopStyle: "x1ejq31n",
                borderInlineEndStyle: "x18oe1m7",
                borderBottomStyle: "x1sy0etr",
                borderInlineStartStyle: "xstzfhl",
                cursor: "x1ypdohk",
                display: "x78zum5",
                justifyContent: "xl56j7k",
                paddingTop: "x1y1aw1k",
                paddingInlineEnd: "xf159sx",
                paddingBottom: "xwib8y2",
                paddingInlineStart: "xmzvs34",
                ":active_opacity": "xcdnw81",
                $$css: !0
            },
            rootNoPadding: {
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                $$css: !0
            },
            rootWithRefresh: {
                transition: "x1epzrsm",
                ":active_opacity": "x4gyw5p",
                ":active_transform": "x1jplu5e",
                ":hover_opacity": "x1o7uuvo",
                ":hover_transform": "x14snt5h",
                $$css: !0
            }
        };

    function d(e) {
        var t = o("react-compiler-runtime").c(24),
            n = e["aria-expanded"],
            a = e["aria-label"],
            i = e.children,
            l = e["data-testid"],
            d = e.hover,
            m = e.id,
            p = e.innerRef,
            _ = e.isDisabled,
            f = e.label,
            g = e.onClick,
            h = e.onHoverEnd,
            y = e.onHoverStart,
            C = e.onPressStart,
            b = e.padding,
            v = e.xstyle,
            S = _ === void 0 ? !1 : _,
            R = b === void 0 ? 8 : b,
            L = u(!1),
            E = L[0],
            k = L[1],
            I;
        t[0] !== h ? (I = function(t) {
            k(!1), h == null || h(t)
        }, t[0] = h, t[1] = I) : I = t[1];
        var T;
        t[2] !== y ? (T = function(t) {
            k(!0), y == null || y(t)
        }, t[2] = y, t[3] = T) : T = t[3];
        var D = R === 0 && c.rootNoPadding,
            x;
        t[4] !== D || t[5] !== v ? (x = [c.root, c.rootWithRefresh, D, v], t[4] = D, t[5] = v, t[6] = x) : x = t[6];
        var $;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
            className: "x6s0dn4 x78zum5 xdt5ytf xl56j7k"
        }, t[7] = $) : $ = t[7];
        var P = d != null && E ? d : i,
            N;
        t[8] !== P ? (N = s.jsx("div", babelHelpers.extends({}, $, {
            children: P
        })), t[8] = P, t[9] = N) : N = t[9];
        var M;
        return t[10] !== n || t[11] !== a || t[12] !== m || t[13] !== p || t[14] !== S || t[15] !== f || t[16] !== g || t[17] !== C || t[18] !== I || t[19] !== T || t[20] !== x || t[21] !== N || t[22] !== l ? (M = s.jsx(r("BaseButton.react"), {
            "aria-expanded": n,
            "aria-label": a,
            disabled: S,
            id: m,
            label: f,
            onClick: g,
            onHoverEnd: I,
            onHoverStart: T,
            onPressStart: C,
            ref: p,
            testid: void 0,
            xstyle: x,
            children: N
        }), t[10] = n, t[11] = a, t[12] = m, t[13] = p, t[14] = S, t[15] = f, t[16] = g, t[17] = C, t[18] = I, t[19] = T, t[20] = x, t[21] = N, t[22] = l, t[23] = M) : M = t[23], M
    }
    l.default = d
}), 98)