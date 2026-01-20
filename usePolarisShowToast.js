__d("usePolarisShowToast", ["PolarisReactRedux.react", "PolarisToastActions", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("react-compiler-runtime").c(2),
            t = o("PolarisReactRedux.react").useDispatch(),
            n;
        return e[0] !== t ? (n = function(n) {
            t(o("PolarisToastActions").showToast(n))
        }, e[0] = t, e[1] = n) : n = e[1], n
    }
    l.default = e
}), 98)