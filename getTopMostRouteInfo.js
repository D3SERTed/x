__d("getTopMostRouteInfo", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = ["depth", "key"];

    function l(t) {
        var n = t.hosted,
            r = t.main,
            o = t.pushViewStack;
        if (o && o.length > 0) {
            var a = o[o.length - 1],
                i = a.depth,
                l = a.key,
                s = babelHelpers.objectWithoutPropertiesLoose(a, e);
            return s
        }
        return n || r
    }
    i.default = l
}), 66)