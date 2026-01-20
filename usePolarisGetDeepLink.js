__d("usePolarisGetDeepLink", ["PolarisReactRedux.react", "polarisNavigationSelectors", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useMemo;

    function u(e) {
        var t = o("react-compiler-runtime").c(4),
            n = o("PolarisReactRedux.react").useSelector(m),
            r = o("PolarisReactRedux.react").useSelector(d),
            a = o("PolarisReactRedux.react").useSelector(c),
            i = e != null ? e : a,
            l;
        return t[0] !== r || t[1] !== i || t[2] !== n ? (l = o("polarisNavigationSelectors").resolvePathToDeepLink(n, r, i), t[0] = r, t[1] = i, t[2] = n, t[3] = l) : l = t[3], l
    }

    function c(e) {
        return e.navigation.postID
    }

    function d(e) {
        return e.navigation.displayedRoute
    }

    function m(e) {
        return e.posts.byId
    }
    l.default = u
}), 98)