__d("PolarisQueryPreloaderCache", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = new Map,
        l = new Map;

    function s(t) {
        var n = t.data,
            r = t.preloaderID;
        e.set(r, n), u(r)
    }

    function u(e) {
        var t;
        (t = l.get(e)) == null || t.forEach(function(e) {
            return e()
        })
    }

    function c(e, t) {
        var n;
        return l.has(e) || l.set(e, new Set), (n = l.get(e)) == null || n.add(t),
            function() {
                var n;
                (n = l.get(e)) == null || n.delete(t)
            }
    }

    function d(t) {
        return e.get(t)
    }

    function m(t) {
        return e.has(t)
    }

    function p(t) {
        e.set(t, null)
    }
    i.cache = e, i.add = s, i.subscribe = c, i.getPreloadedQuery = d, i.hasPreloadedQuery = m, i.removePreloadedQuery = p
}), 66)