__d("usePolarisPostFromRoute", ["CometRouteParams", "PolarisReactRedux.react", "polarisPostSelectors", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e, t, n = o("react-compiler-runtime").c(2),
            r = o("CometRouteParams").useRouteParams(),
            a = String((e = (t = r.media_id) != null ? t : r.post_id) != null ? e : ""),
            i;
        return n[0] !== a ? (i = function(t) {
            return o("polarisPostSelectors").getPostOrNullById(t, a)
        }, n[0] = a, n[1] = i) : i = n[1], o("PolarisReactRedux.react").useSelector(i)
    }
    l.default = e
}), 98)