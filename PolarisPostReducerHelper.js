__d("PolarisPostReducerHelper", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t) {
        var n = t.src;
        n != null && (e.src = n);
        var r = t.displayResources;
        if (r != null && (e.displayResources = [].concat(r)), e.isSidecar === !0) {
            var o = new Map;
            (t.sidecarChildren || []).forEach(function(e) {
                var t = null,
                    n = null;
                e.src != null && (t = e.src), e.displayResources != null && e.displayResources.length > 0 && (n = [].concat(e.displayResources)), o.set(e.id, [t, n])
            });
            var a = e.sidecarChildren;
            a != null && a.forEach(function(e, t) {
                var n = e.id;
                if (o.has(n)) {
                    var r = o.get(n) || [],
                        i = r[0],
                        l = r[1];
                    i != null && (a == null ? void 0 : a[t]) != null && (a[t].src = i), l != null && (a == null ? void 0 : a[t]) != null && (a[t].displayResources = [].concat(l))
                }
            })
        }
    }
    i.preservePostImageSources = e
}), 66)