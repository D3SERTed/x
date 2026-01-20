__d("polarisReduxDeprecationMiddleware", ["FBLogger", "QuickPerformanceLogger", "getErrorSafe", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t) {
        return function(t) {
            return function(n) {
                try {
                    var o = typeof n == "function" ? n.name : n.type;
                    (e || (e = r("QuickPerformanceLogger"))).markerStart(r("qpl")._(706682078, "1388")), e.markerAnnotate(r("qpl")._(706682078, "1388"), {
                        string: {
                            action_type: o
                        }
                    });
                    var a;
                    try {
                        a = t(n), (e || (e = r("QuickPerformanceLogger"))).markerEnd(r("qpl")._(706682078, "1388"), 2)
                    } catch (t) {
                        throw (e || (e = r("QuickPerformanceLogger"))).markerEnd(r("qpl")._(706682078, "1388"), 3), t
                    }
                    return a
                } catch (e) {
                    return r("FBLogger")("ig_web").catching(r("getErrorSafe")(e)).mustfix("Error in Redux deprecation middleware"), t(n)
                }
            }
        }
    }
    l.default = s
}), 98)