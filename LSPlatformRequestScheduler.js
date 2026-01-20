__d("LSPlatformRequestScheduler", ["clearTimeout", "setTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = Math.pow(2, 31) - 1,
        s = (function() {
            function t() {
                this.requests = new Map
            }
            var n = t.prototype;
            return n.schedule = function(n, o, a) {
                var t = this.requests.get(o);
                t != null && r("clearTimeout")(t);
                var i = Math.min(a, e);
                this.requests.set(o, r("setTimeout")(n, i))
            }, n.cleanup = function() {
                this.requests.forEach(function(e) {
                    return r("clearTimeout")(e)
                })
            }, t
        })();
    l.default = s
}), 98)