__d("IGDSAvatar.react", ["CometImage.react", "CometPressable.react", "IGDSConstants", "isStringNullOrEmpty", "react", "react-compiler-runtime", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = {
            button: {
                appearance: "xjyslct",
                backgroundColor: "xjbqb8w",
                borderTopStyle: "x1ejq31n",
                borderInlineEndStyle: "x18oe1m7",
                borderBottomStyle: "x1sy0etr",
                borderInlineStartStyle: "xstzfhl",
                cursor: "x1ypdohk",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                $$css: !0
            },
            container: {
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                display: "x1lliihq",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                position: "x1n2onr6",
                "::after_borderTopColor": "xzfakq",
                "::after_borderInlineEndColor": "xhihtb0",
                "::after_borderBottomColor": "x1j8hi7x",
                "::after_borderInlineStartColor": "x172hklt",
                "::after_borderStartStartRadius": "xrw4ojt",
                "::after_borderStartEndRadius": "xg6frx5",
                "::after_borderEndEndRadius": "xw872ko",
                "::after_borderEndStartRadius": "xhgbb2x",
                "::after_borderTopStyle": "xynf4tj",
                "::after_borderInlineEndStyle": "xdjs2zz",
                "::after_borderBottomStyle": "x1r9ni5o",
                "::after_borderInlineStartStyle": "xvsnedh",
                "::after_borderTopWidth": "xoiy6we",
                "::after_borderInlineEndWidth": "x16ouz9t",
                "::after_borderBottomWidth": "x1qj619r",
                "::after_borderInlineStartWidth": "xsrjr5h",
                "::after_bottom": "x1xrz1ek",
                "::after_content": "x1s928wv",
                "::after_insetInlineEnd": "x1unh1gc",
                "::after_insetInlineStart": "x1iygr5g",
                "::after_left": null,
                "::after_right": null,
                "::after_pointerEvents": "x2q1x1w",
                "::after_position": "x1j6awrg",
                "::after_top": "x1m1drc7",
                $$css: !0
            },
            root: {
                height: "x5yr21d",
                objectFit: "xl1xv1r",
                width: "xh8yej3",
                $$css: !0
            }
        };

    function d(e) {
        var t = o("react-compiler-runtime").c(15),
            n = e.children,
            a = e.href,
            i = e.onClick,
            l = e.role,
            s = e.size,
            d = e.target,
            m = e.xstyle,
            p;
        t[0] !== a || t[1] !== d ? (p = a != null ? {
            target: d,
            url: a
        } : void 0, t[0] = a, t[1] = d, t[2] = p) : p = t[2];
        var _ = r("IGDSConstants").AVATAR_SIZES[s],
            f = r("IGDSConstants").AVATAR_SIZES[s],
            g;
        t[3] !== _ || t[4] !== f ? (g = {
            height: _,
            width: f
        }, t[3] = _, t[4] = f, t[5] = g) : g = t[5];
        var h;
        t[6] !== m ? (h = [c.button, c.container, m], t[6] = m, t[7] = h) : h = t[7];
        var y;
        return t[8] !== n || t[9] !== i || t[10] !== l || t[11] !== p || t[12] !== g || t[13] !== h ? (y = u.jsx(r("CometPressable.react"), {
            linkProps: p,
            onPress: i,
            overlayDisabled: !0,
            role: l,
            style: g,
            xstyle: h,
            children: n
        }), t[8] = n, t[9] = i, t[10] = l, t[11] = p, t[12] = g, t[13] = h, t[14] = y) : y = t[14], y
    }

    function m(t) {
        var n = o("react-compiler-runtime").c(29),
            a = t.alt,
            i = t.href,
            l = t.onClick,
            s = t.role,
            m = t.size,
            p = t.src,
            _ = t.target,
            f = t.xstyle,
            g = m === void 0 ? "medium" : m,
            h;
        n[0] !== p ? (h = r("isStringNullOrEmpty")(p), n[0] = p, n[1] = h) : h = n[1];
        var y = !h;
        if (i != null || l) {
            var C;
            n[2] !== a || n[3] !== y || n[4] !== g || n[5] !== p ? (C = y ? u.jsx(r("CometImage.react"), {
                alt: a,
                height: r("IGDSConstants").AVATAR_SIZES[g],
                src: p,
                width: r("IGDSConstants").AVATAR_SIZES[g],
                xstyle: c.root
            }) : null, n[2] = a, n[3] = y, n[4] = g, n[5] = p, n[6] = C) : C = n[6];
            var b;
            return n[7] !== i || n[8] !== l || n[9] !== s || n[10] !== g || n[11] !== C || n[12] !== _ || n[13] !== f ? (b = u.jsx(d, {
                href: i,
                onClick: l,
                role: s,
                size: g,
                target: _,
                xstyle: f,
                children: C
            }), n[7] = i, n[8] = l, n[9] = s, n[10] = g, n[11] = C, n[12] = _, n[13] = f, n[14] = b) : b = n[14], b
        }
        var v;
        n[15] !== f ? (v = (e || (e = r("stylex")))(c.container, f), n[15] = f, n[16] = v) : v = n[16];
        var S = r("IGDSConstants").AVATAR_SIZES[g],
            R = r("IGDSConstants").AVATAR_SIZES[g],
            L;
        n[17] !== S || n[18] !== R ? (L = {
            height: S,
            width: R
        }, n[17] = S, n[18] = R, n[19] = L) : L = n[19];
        var E;
        n[20] !== a || n[21] !== y || n[22] !== g || n[23] !== p ? (E = y ? u.jsx(r("CometImage.react"), {
            alt: a,
            height: r("IGDSConstants").AVATAR_SIZES[g],
            src: p,
            width: r("IGDSConstants").AVATAR_SIZES[g],
            xstyle: c.root
        }) : null, n[20] = a, n[21] = y, n[22] = g, n[23] = p, n[24] = E) : E = n[24];
        var k;
        return n[25] !== v || n[26] !== L || n[27] !== E ? (k = u.jsx("span", {
            className: v,
            style: L,
            children: E
        }), n[25] = v, n[26] = L, n[27] = E, n[28] = k) : k = n[28], k
    }
    l.default = m
}), 98)