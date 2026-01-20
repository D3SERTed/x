__d("DGWRequestStreamClient", ["DGWRequestStreamRef", "DGWStreamFactory", "Promise", "cr:2046346", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
        function t(e) {
            this.$1 = e != null ? e : r("DGWStreamFactory").get()
        }
        var o = t.prototype;
        return o.createStream = function(o, a, i, l, s) {
            n("cr:2046346") != null && n("cr:2046346").startPulsarTest();
            var t = i;
            return (e || (e = n("Promise"))).resolve(new(r("DGWRequestStreamRef"))(o, a, l, s, t, this.$1))
        }, t
    })();
    l.default = s
}), 98)