__d("PolarisShellHeader.react", ["PolarisMobileHeaderWrapper.react", "PolarisNavigationLayoutContext", "cr:2696", "cr:7457", "react", "react-compiler-runtime", "useHasLoggedOutMobileTopNav"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(7),
            a = e.mobileHeader,
            i = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            l = i.hideNavigation,
            u = r("useHasLoggedOutMobileTopNav")(),
            c;
        t[0] !== u || t[1] !== a ? (c = n("cr:7457") && u ? s.jsx(n("cr:7457"), {}) : a, t[0] = u, t[1] = a, t[2] = c) : c = t[2];
        var d = c;
        if (n("cr:2696")) {
            var m;
            return t[3] !== l ? (m = l ? null : s.jsx(n("cr:2696"), {}), t[3] = l, t[4] = m) : m = t[4], m
        }
        var p;
        return t[5] !== d ? (p = d != null ? s.jsx(r("PolarisMobileHeaderWrapper.react"), {
            children: d
        }) : null, t[5] = d, t[6] = p) : p = t[6], p
    }
    l.default = u
}), 98)