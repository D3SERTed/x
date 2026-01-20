__d("PolarisErrorRoot.react", ["PolarisHttp404Page.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.props.routeProps,
            a = n.page_type,
            i = n.show_lox_redesigned_404_page,
            l;
        return t[0] !== a || t[1] !== i ? (l = s.jsx(r("PolarisHttp404Page.react"), {
            pageType: a,
            show_lox_redesigned_404_page: i
        }), t[0] = a, t[1] = i, t[2] = l) : l = t[2], l
    }
    l.default = u
}), 98)