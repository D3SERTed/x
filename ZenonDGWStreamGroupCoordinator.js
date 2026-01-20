__d("ZenonDGWStreamGroupCoordinator", ["DGWAuth", "DGWClient", "DGWConstants", "DGWStreamGroupHandler", "FBLogger", "RawDGWClient", "ZenonDGWLogger", "err", "justknobx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("justknobx")._("5209"),
        s = r("justknobx")._("5210"),
        u = (function() {
            function t(e) {
                this.$1 = null, this.$3 = e
            }
            var n = t.prototype;
            return n.$5 = function() {
                var e = this;
                return new(r("DGWStreamGroupHandler"))(function(t) {
                    e.killStreamGroup(), o("ZenonDGWLogger").logDGWStreamGroupError(t), e.$3()
                }, function(t) {
                    e.killStreamGroup(), o("ZenonDGWLogger").logDGWStreamGroupMustDrain(t), e.$3()
                }, function() {
                    e.killStreamGroup(), e.$3()
                })
            }, n.setDGWConfig = function(t) {
                this.$4 = t, this.$1 = this.getOrCreateRawDGWClientInstance()
            }, n.establishStream = function(n, o, a) {
                if (this.$2 == null) {
                    var t, i = {
                        authToken: a.authToken,
                        authType: a.authType,
                        connectTimeoutMs: s,
                        deviceId: a.deviceId,
                        disableFalcoLogging: a.disableFalcoLogging,
                        keepAliveMs: e,
                        loggingId: a.loggingId,
                        serviceId: (t = a.serviceId) != null ? t : "rpsignaling",
                        streamGroupAppHeaders: {
                            "stream-group": "group1"
                        }
                    };
                    a.overrideUrl != null && (i.overrideUrl = a.overrideUrl);
                    var l = this.$1 ? this.$1 : r("DGWClient")();
                    this.$2 = l.createStreamGroup(this.$5(), i)
                }
                return this.$2.establishStream({
                    disableFalcoLogging: a.disableFalcoLogging,
                    groupedStreamHeaders: n,
                    loggingId: a.loggingId
                }, o)
            }, n.getOrCreateRawDGWClientInstance = function() {
                if (this.$1 != null) return this.$1;
                if (this.$4 == null) {
                    var e = r("err")("dgwConfig is required but was not provided");
                    throw r("FBLogger")("zenon").catching(e).mustfix("Failed to create RawDGWClient: missing dgwConfig"), e
                }
                var t = this.$4;
                return new(o("RawDGWClient")).RawDGWClient({
                    appId: t.appId,
                    appVersion: t.appVersion,
                    authToken: t.authToken,
                    authType: o("DGWAuth").fromStringToDGWAuth(t.authType),
                    dgwVersion: o("DGWConstants").DgwVersion.DGWVER_BIG_IDS,
                    endpoint: t.endpoint,
                    fbId: t.fbId,
                    isUserLoggedIn: t.isUserLoggedIn
                })
            }, n.killStreamGroup = function() {
                var e;
                (e = this.$2) == null || e.close(), this.$2 = null
            }, t
        })();
    l.default = u
}), 98)