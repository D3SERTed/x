__d("ThrottlingClient", ["EmptyStream", "Promise", "RtiWebRequestStreamClient", "TransportSelectingClientUtils"], (function(t, n, r, o, a, i, l) {
    var e, s = (function() {
        function t(e) {
            this.$2 = r("RtiWebRequestStreamClient").ThrottledMethods, this.$1 = e
        }
        var a = t.prototype;
        return a.createStream = function(a, i, l, s, u) {
            var t = o("TransportSelectingClientUtils").getMethodContextForCC(a.method, a.topic);
            return this.$2[t] ? (s.onTermination("RequestStream method " + t + " has been throttled on this client"), (e || (e = n("Promise"))).resolve(r("EmptyStream"))) : this.$1.createStream(a, i, l, s, u)
        }, t
    })();
    l.default = s
}), 98)