__d("BladeRunnerClient", ["Base64", "BladeRunnerConfig", "BladeRunnerLogger", "BladeRunnerSocket", "BladeRunnerSocketStream", "BladeRunnerTypes", "BladeRunnerTypesInternal", "RequestStreamE2ELogger", "RequestStreamE2ESampling", "RequestStreamTransport", "cr:2046346"], (function(t, n, r, o, a, i, l) {
    var e = (function() {
        function e(e, t) {
            this.$2 = o("RequestStreamTransport").RequestStreamTransport.WEB_BR_MQTT, this.$1 = e != null ? e : r("BladeRunnerSocket").get(), t && (this.$2 = t)
        }
        var t = e.prototype;
        return t.createStream = function(t, n, r, o) {
            return this.$3(t, n, r, o)
        }, t.requestStream = function(t, r, o, a) {
            var e = this.$3(t, r, o, a);
            return e.send(), n("cr:2046346") != null && n("cr:2046346").startPulsarTest(), e
        }, t.logInfo = function(t) {
            r("BladeRunnerLogger").info(t)
        }, t.bumpCounter = function(t) {
            r("BladeRunnerLogger").bumpCounter(t)
        }, t.$3 = function(t, n, a, i) {
            var e = new(o("BladeRunnerTypesInternal")).GatewayStreamRequest;
            return e.streamId = this.$1.getNextStreamId(), e.requestType = o("BladeRunnerTypes").StreamRequestType.BLADE_RUNNER, e.headers = r("BladeRunnerConfig").patchRequestHeaders(t), e.extraHeader = JSON.stringify(e.headers), e.payload = n != null ? r("Base64").encode(n) : null, i != null && (i.transport = "WEB_RS_MQTT"), e.instrumentationData = o("RequestStreamE2ESampling").validateInstrumentationData(e.headers || {}, i), e.e2eLogger = o("RequestStreamE2ELogger").createStreamLogger(e.headers, e.instrumentationData, this.$2), new(r("BladeRunnerSocketStream"))(a, e, this.$1)
        }, e
    })();
    l.default = e
}), 98)