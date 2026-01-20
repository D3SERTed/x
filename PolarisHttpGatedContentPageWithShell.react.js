__d("PolarisHttpGatedContentPageWithShell.react", ["PolarisHttpGatedContentPage.react", "PolarisPageTitle.react", "PolarisShell.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e) {
        if (e == null) throw new TypeError("Cannot destructure " + e)
    }
    var u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(11),
            n;
        t[0] !== e ? (n = babelHelpers.extends({}, (s(e), e)), t[0] = e, t[1] = n) : n = t[1];
        var a = n,
            i = a.gatedContentInfo,
            l = i.title,
            c;
        t[2] !== l ? (c = Array.isArray(l) ? l.join("") : l, t[2] = l, t[3] = c) : c = t[3];
        var d = c,
            m;
        t[4] !== d ? (m = u.jsx(r("PolarisPageTitle.react"), {
            title: d
        }), t[4] = d, t[5] = m) : m = t[5];
        var p;
        t[6] !== n ? (p = u.jsx(r("PolarisHttpGatedContentPage.react"), babelHelpers.extends({}, n)), t[6] = n, t[7] = p) : p = t[7];
        var _;
        return t[8] !== m || t[9] !== p ? (_ = u.jsxs(r("PolarisShell.react"), {
            pageIdentifier: "httpGatedContentPage",
            children: [m, p]
        }), t[8] = m, t[9] = p, t[10] = _) : _ = t[10], _
    }
    l.default = c
}), 98)