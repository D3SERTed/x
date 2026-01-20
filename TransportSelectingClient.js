__d("TransportSelectingClient", ["BladeRunnerDeferredClient", "DGWEnvUtil", "DGWRequestStreamDeferredClient", "ODS", "RequestStreamHandler", "SCIsolationRollout", "ThrottlingClient", "TransportSelectingClientUtils", "asyncToGeneratorRuntime", "uuidv4"], (function(t, n, r, o, a, i, l) {
    var e, s = "streamcontroller",
        u = (function() {
            function t() {
                this.$1 = new(r("ThrottlingClient"))(r("DGWRequestStreamDeferredClient"))
            }
            var a = t.prototype;
            return a.requestStream = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, a, i, l) {
                    var u, c = new(r("RequestStreamHandler"))(a),
                        d = this.$1;
                    if (r("DGWEnvUtil").isDGWEnvCompatible()) {
                        t.method != null && (e || (e = o("ODS"))).bumpEntityKey(110, "TransportSelectingClient", t.method + ".dgw_client.request_stream");
                        var m = yield d.createStream(t, n, i, c, {
                            deviceId: r("uuidv4")(),
                            serviceId: o("SCIsolationRollout").shouldUseSCIsolation(t.method) ? s : null,
                            authType: l == null ? void 0 : l.authType,
                            authToken: l == null ? void 0 : l.authToken
                        });
                        return yield m.start(), m
                    }
                    t.method != null && (e || (e = o("ODS"))).bumpEntityKey(110, "TransportSelectingClient", t.method + ".bladerunner_client.request_stream");
                    var p = yield r("BladeRunnerDeferredClient").requestStream(t, n, o("TransportSelectingClientUtils").BRHandlerConverter(c, (u = t.method) != null ? u : "unknown"), i);
                    return p
                });

                function a(e, n, r, o, a) {
                    return t.apply(this, arguments)
                }
                return a
            })(), t
        })();
    l.default = u
}), 98)