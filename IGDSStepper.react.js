__d("IGDSStepper.react", ["fbt", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e.step,
            r = e.totalSteps,
            a;
        t[0] !== n || t[1] !== r ? (a = s._( /*BTDS*/ "Progress, step {current step} of {total number of steps}", [s._param("current step", n), s._param("total number of steps", r)]), t[0] = n, t[1] = r, t[2] = a) : a = t[2];
        var i;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (i = {
            className: "x1qjc9v5 xt6orni x1q0q8m5 x1qhh985 x18b5jzi x10w94by x1t7ytsu x14e42zd x13fuv20 x972fbf x9f619 x78zum5 x1q0g3np x1iyjqo2 xs83m0k xozqiw3 x1szn6h9 xat24cr x14z9mp x1lziwak xdj266r x2lwn1j xeuugli x18d9i69 xyri2b x1c1uobl xexx8yu x1n2onr6 xh8yej3 x1ja2u2z"
        }, t[3] = i) : i = t[3];
        var l;
        t[4] !== n || t[5] !== r ? (l = Array(r).fill().map(function(e, t) {
            var o = t < n;
            return u.jsx("div", {
                className: {
                    0: "x9f619 xpcrz0c x18b5jzi x1alpsbp x1vpptxl x1t7ytsu xyumdvf",
                    2: "x9f619 xpcrz0c x18b5jzi x1alpsbp x1vpptxl xyumdvf xstzfhl",
                    1: "x9f619 xpcrz0c x1alpsbp x1vpptxl x1t7ytsu xyumdvf x18oe1m7",
                    3: "x9f619 xpcrz0c x1alpsbp x1vpptxl xyumdvf xstzfhl x18oe1m7"
                } [(t === 0) << 1 | (t === r - 1) << 0],
                style: {
                    width: "calc(100% / " + r + ")"
                },
                children: u.jsx("div", babelHelpers.extends({}, {
                    0: {
                        className: "x1hmx34t x36qwtl"
                    },
                    1: {
                        className: "x36qwtl"
                    }
                } [!!o << 0]))
            }, t)
        }), t[4] = n, t[5] = r, t[6] = l) : l = t[6];
        var c;
        return t[7] !== a || t[8] !== l ? (c = u.jsx("div", babelHelpers.extends({
            "aria-label": a
        }, i, {
            role: "img",
            children: l
        })), t[7] = a, t[8] = l, t[9] = c) : c = t[9], c
    }
    l.default = c
}), 226)