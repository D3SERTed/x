__d("WebBloksIGEndTTIEvent", ["QuickPerformanceLogger", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, n, o) {
        var a;
        n === "success" ? a = 2 : n === "failure" ? a = 3 : n === "cancel" && (a = 4), a != null && (e || (e = r("QuickPerformanceLogger"))).markerEnd(r("qpl")._(719983200, "2401"), a, o)
    }
    l.default = s
}), 98)