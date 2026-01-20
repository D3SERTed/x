__d("PolarisFastLink.react", ["BaseLink.react", "react", "react-compiler-runtime", "usePolarisFastLinkProps"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(4),
            n;
        t[0] !== e ? (n = babelHelpers.extends({}, e), t[0] = e, t[1] = n) : n = t[1];
        var a = r("usePolarisFastLinkProps")(n),
            i;
        return t[2] !== a ? (i = s.jsx(r("BaseLink.react"), babelHelpers.extends({}, a)), t[2] = a, t[3] = i) : i = t[3], i
    }
    l.default = u
}), 98)