__d("WebBloksIGStartTTIEvent", ["QuickPerformanceLogger", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = "product";

    function u(t, n, o) {
        var a;
        (e || (e = r("QuickPerformanceLogger"))).markerStart(r("qpl")._(719983200, "2401"), o), e.markerAnnotate(r("qpl")._(719983200, "2401"), {
            string: (a = {}, a[s] = n, a)
        }, {
            instanceKey: o
        })
    }
    l.default = u
}), 98)