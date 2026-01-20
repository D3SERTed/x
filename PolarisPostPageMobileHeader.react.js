__d("PolarisPostPageMobileHeader.react", ["fbt", "CometRouteParams", "PolarisGenericMobileHeader.react", "PolarisNavBackButton.react", "react", "react-compiler-runtime", "usePolarisPageID", "usePolarisPostFromRoute"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c() {
        var e = o("react-compiler-runtime").c(8),
            t = o("CometRouteParams").useRouteParams(),
            n = t.q,
            a = r("usePolarisPostFromRoute")(),
            i = r("usePolarisPageID")(),
            l;
        e[0] !== a || e[1] !== n ? (l = typeof n == "string" ? n : a == null || a.isSidecar === !0 ? s._( /*BTDS*/ "Post") : a.isVideo === !0 ? s._( /*BTDS*/ "Video") : s._( /*BTDS*/ "Photo"), e[0] = a, e[1] = n, e[2] = l) : l = e[2];
        var c = l,
            d;
        e[3] !== i ? (d = u.jsx(r("PolarisNavBackButton.react"), {
            analyticsContext: i
        }), e[3] = i, e[4] = d) : d = e[4];
        var m;
        return e[5] !== c || e[6] !== d ? (m = u.jsx(r("PolarisGenericMobileHeader.react"), {
            leftActions: d,
            title: c
        }), e[5] = c, e[6] = d, e[7] = m) : m = e[7], m
    }
    l.default = c
}), 226)