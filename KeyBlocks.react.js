__d("KeyBlocks.react", ["fbt", "CometScreenReaderText.react", "getKeyCombinationAsStringList", "intlList", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.command,
            n = e.displayType,
            o = e.isActive,
            a = {
                0: "x8cjs6t x3sou0m x80vd3b x12u81az x1i5p2am x1whfx0g xr2y4jy x1ihp6rs x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x1rg5ohu xo5v014 x7r5mf7 x1p8j9ns xahult9 x7phf20 x15byajp x1iorvi4 xjkvuk6 x1icxu4v x25sj25 x2b8uid",
                2: "x8cjs6t x3sou0m x80vd3b x12u81az x1i5p2am x1whfx0g xr2y4jy x1ihp6rs x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x1rg5ohu xo5v014 x7r5mf7 x1p8j9ns xahult9 x7phf20 x15byajp x1iorvi4 xjkvuk6 x1icxu4v x25sj25 x2b8uid xtvsq51 xtk6v10",
                1: "x8cjs6t x3sou0m x80vd3b x12u81az x1i5p2am x1whfx0g xr2y4jy x1ihp6rs x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x1rg5ohu xo5v014 x1p8j9ns x7phf20 x15byajp x1iorvi4 xjkvuk6 x1icxu4v x25sj25 x2b8uid xzueoph x1k70j0n",
                3: "x8cjs6t x3sou0m x80vd3b x12u81az x1i5p2am x1whfx0g xr2y4jy x1ihp6rs x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x1rg5ohu xo5v014 x1p8j9ns x7phf20 x15byajp x1iorvi4 xjkvuk6 x1icxu4v x25sj25 x2b8uid xtvsq51 xtk6v10 xzueoph x1k70j0n"
            } [(o === !0) << 1 | (n === "full") << 0];
        if (t.key === "") return u.jsx("span", babelHelpers.extends({}, {
            0: {
                className: "x1i5p2am x1whfx0g xr2y4jy x1ihp6rs x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x1rg5ohu xo5v014 x7r5mf7 x1p8j9ns xahult9 x7phf20 x15byajp x1iorvi4 xjkvuk6 x2b8uid x1v8p93f x1o3jo1z x16stqrj xv5lvn5 xyri2b x1c1uobl"
            },
            1: {
                className: "x1i5p2am x1whfx0g xr2y4jy x1ihp6rs x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x1rg5ohu xo5v014 x1p8j9ns x7phf20 x15byajp x1iorvi4 xjkvuk6 x2b8uid xzueoph x1k70j0n x1v8p93f x1o3jo1z x16stqrj xv5lvn5 xyri2b x1c1uobl"
            }
        } [(n === "full") << 0], {
            children: s._( /*BTDS*/ "Disabled")
        }));
        var i = r("getKeyCombinationAsStringList")(t),
            l = i[0],
            c = i[1];
        return u.jsxs("span", {
            children: [u.jsx("span", {
                "aria-hidden": "true",
                children: l.map(function(e, t) {
                    return u.jsxs(u.Fragment, {
                        children: [t !== 0 ? " + " : null, u.jsx("span", {
                            className: a,
                            children: e
                        })]
                    }, t)
                })
            }), u.jsx(r("CometScreenReaderText.react"), {
                text: r("intlList")(c, r("intlList").CONJUNCTIONS.AND)
            })]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)