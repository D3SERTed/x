__d("getRouteInfoForCometProductAttributionDispatch", ["FBLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["depth", "key"];

    function s(t, n) {
        if (n != null) switch (n) {
            case "rootView":
                return t.main;
            case "hostedView": {
                var o = t.hosted;
                if (o) return o;
                r("FBLogger")("comet_infra").mustfix("Navigation was dispatched from hostedView, but no hosted route in previous state");
                break
            }
            case "pushView": {
                var a = t.pushViewStack;
                if (a && a.length > 0) {
                    var i = a[a.length - 1],
                        l = i.depth,
                        s = i.key,
                        u = babelHelpers.objectWithoutPropertiesLoose(i, e);
                    return u
                }
                r("FBLogger")("comet_infra").mustfix("Navigation was dispatched from pushView, but no push view route in previous state");
                break
            }
        }
        return t.main
    }
    l.default = s
}), 98)