__d("PolarisLoginForceAuthentication.react", ["PolarisConfig", "PolarisLogoutActions", "PolarisReactRedux.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u() {
        var e = o("react-compiler-runtime").c(3),
            t = o("PolarisReactRedux.react").useDispatch(),
            n, r;
        return e[0] !== t ? (n = function() {
            t(o("PolarisLogoutActions").logout({
                redirectRoute: window.location.href,
                source: "force_authentication",
                viewerId: o("PolarisConfig").getViewerId()
            }))
        }, r = [t], e[0] = t, e[1] = n, e[2] = r) : (n = e[1], r = e[2]), s(n, r), null
    }
    l.default = u
}), 98)