__d("usePolarisPageTitle.react", ["useCometRouterState"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        var e = r("useCometRouterState")(),
            t;
        if (e != null) {
            var n, o = e.main,
                a = e.pushViewStack;
            if (t = (n = o.route.meta) == null ? void 0 : n.title, a != null && a.length > 0) {
                var i;
                t = (i = a[a.length - 1].route.meta) == null ? void 0 : i.title
            }
        }
        return t
    }
    l.default = e
}), 98)