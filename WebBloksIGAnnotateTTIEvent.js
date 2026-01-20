__d("WebBloksIGAnnotateTTIEvent", ["QuickPerformanceLogger", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(t, n, o) {
        Object.entries(n).forEach(function(t) {
            var n, a = t[0],
                i = t[1];
            (e || (e = r("QuickPerformanceLogger"))).markerAnnotate(r("qpl")._(719983200, "2401"), {
                string: (n = {}, n[a] = String(i), n)
            }, {
                instanceKey: o
            })
        })
    }
    l.default = s
}), 98)