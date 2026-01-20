__d("usePolarisOneTapLoginInfo", ["PolarisOneTapLogin", "PolarisOneTapLoginStorage", "PolarisReactRedux.react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = o("react-compiler-runtime").c(1),
            t = o("PolarisReactRedux.react").useSelector(s),
            n;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = o("PolarisOneTapLoginStorage").getLoginNonces(), e[0] = n) : n = e[0];
        var r = n,
            a = t == null && o("PolarisOneTapLogin").isOneTapLoginEligible() && Object.values(r).length > 0;
        if (a) {
            var i = Object.keys(r)[0];
            return r[i]
        }
        return null
    }

    function s(e) {
        return e.fb.igProfile
    }
    l.default = e
}), 98)