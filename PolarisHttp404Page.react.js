__d("PolarisHttp404Page.react", ["PolarisHttp404PageBase.react", "PolarisHttp404PageBaseV2.react", "PolarisIsLoggedIn", "gkx", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(8),
            n = e.hideFooter,
            a = e.pageType,
            i = e.show_lox_redesigned_404_page,
            l = n === void 0 ? !1 : n;
        if (o("PolarisIsLoggedIn").isLoggedIn()) {
            var u;
            return t[0] !== l || t[1] !== a ? (u = r("gkx")("19516") === !0 ? s.jsx(r("PolarisHttp404PageBaseV2.react"), {
                pageType: a
            }) : s.jsx(r("PolarisHttp404PageBase.react"), {
                hideFooter: l,
                pageType: a
            }), t[0] = l, t[1] = a, t[2] = u) : u = t[2], u
        } else if (i === !0) {
            var c;
            return t[3] !== a ? (c = s.jsx(r("PolarisHttp404PageBaseV2.react"), {
                pageType: a
            }), t[3] = a, t[4] = c) : c = t[4], c
        } else {
            var d;
            return t[5] !== l || t[6] !== a ? (d = s.jsx(r("PolarisHttp404PageBase.react"), {
                hideFooter: l,
                pageType: a
            }), t[5] = l, t[6] = a, t[7] = d) : d = t[7], d
        }
    }
    l.default = u
}), 98)