__d("PolarisLoggedOutCarouselCard.react", ["CometImage.react", "IGDSBox.react", "PolarisHSnapScroll.react", "PolarisStepIndicator.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState,
        c = {
            image: {
                display: "x1lliihq",
                height: "x5yr21d",
                width: "x14atkfc",
                $$css: !0
            }
        };

    function d(e) {
        var t = o("react-compiler-runtime").c(20),
            n = e.images,
            a = e.texts,
            i = u(0),
            l = i[0],
            d = i[1],
            p;
        t[0] !== l || t[1] !== n.length ? (p = function(t) {
            var e = t.startPct,
                r = Math.round(e),
                o = Math.max(0, Math.min(r, n.length - 1));
            o !== l && d(o)
        }, t[0] = l, t[1] = n.length, t[2] = p) : p = t[2];
        var _ = p,
            f;
        if (t[3] !== n || t[4] !== a) {
            var g;
            t[6] !== a ? (g = function(t, n) {
                return s.jsxs("div", {
                    className: "x6s0dn4 x78zum5 xdt5ytf xl56j7k x1g81zrj xn9wirt",
                    children: [s.jsx("div", {
                        className: "x6s0dn4 x78zum5 xdt5ytf x1vd4hg5 xl56j7k x6ikm8r x10wlt62 x14atkfc",
                        children: s.jsx(r("CometImage.react"), {
                            src: t,
                            xstyle: c.image
                        })
                    }), s.jsx("div", {
                        className: "x1qz8m4s xnh215r xddofbv x1j61x8r xo1l8bm xkds0cx x1ls015a xat24cr xotxm5o x11fxgd9 x2b8uid",
                        children: a[n] || ""
                    })]
                }, n)
            }, t[6] = a, t[7] = g) : g = t[7], f = n.map(g), t[3] = n, t[4] = a, t[5] = f
        } else f = t[5];
        var h = f,
            y;
        t[8] === Symbol.for("react.memo_cache_sentinel") ? (y = {
            className: "x16nrsnc xdj266r xpwdb9g xat24cr xefazk8 x1n2onr6 xh8yej3"
        }, t[8] = y) : y = t[8];
        var C;
        t[9] === Symbol.for("react.memo_cache_sentinel") ? (C = {
            next: !0,
            previous: !0
        }, t[9] = C) : C = t[9];
        var b;
        t[10] !== h || t[11] !== _ || t[12] !== n.length ? (b = s.jsx(r("PolarisHSnapScroll.react"), {
            animationDuration: 150,
            enableMouseSwipe: !0,
            gutterWidth: 0,
            itemCount: n.length,
            itemWidth: window.innerWidth,
            onInteract: m,
            onVisibilityChange: _,
            pagerDisabled: C,
            swipeSize: 1,
            children: h
        }), t[10] = h, t[11] = _, t[12] = n.length, t[13] = b) : b = t[13];
        var v;
        t[14] !== l || t[15] !== n.length ? (v = n.length > 1 && s.jsx(r("PolarisStepIndicator.react"), {
            className: "x6s0dn4 xxzp1fc x1f889gz xrr41r3 xl56j7k x10l6tqk",
            numSteps: n.length,
            selectedStep: l,
            style: "lightContrast"
        }), t[14] = l, t[15] = n.length, t[16] = v) : v = t[16];
        var S;
        return t[17] !== b || t[18] !== v ? (S = s.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            display: "flex",
            justifyContent: "center",
            position: "relative",
            children: s.jsxs("div", babelHelpers.extends({}, y, {
                children: [b, v]
            }))
        }), t[17] = b, t[18] = v, t[19] = S) : S = t[19], S
    }

    function m() {}
    l.default = d
}), 98)