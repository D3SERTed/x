__d("StreamGroup", ["DGWConstants", "DGWLoggingContext", "DGWUtils", "StreamGroupWebSocketTransport", "asyncToGeneratorRuntime", "justknobx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            maxRetries: r("justknobx")._("2595"),
            baseRetryInterval: 1e3,
            backoffFactor: Math.sqrt(2)
        },
        s = (function() {
            function t(e, t, n, r, a, i, l, s, u) {
                var c, d, m, p, _, f, g, h, y;
                this.$2 = u, this.$1 = u.getNewStreamGroupId();
                var C = (c = l.overrideUrl) != null ? c : a;
                this.$5 = null, this.$3 = {
                    appId: e,
                    appVersion: t,
                    authType: (d = l.authType) != null ? d : n,
                    deviceId: l.deviceId,
                    dgwVersion: r,
                    headers: l.streamGroupAppHeaders,
                    tier: (m = l.serviceTier) != null ? m : o("DGWConstants").DEFAULT_SERVICE_TIER,
                    connectEndpoint: C,
                    fbId: i,
                    loggingId: l.loggingId,
                    serviceId: l.serviceId,
                    streamGroupCallbacks: s,
                    keepAliveMs: l.keepAliveMs,
                    regionHint: l.regionHint,
                    enableFirstStreamOnWsHandshake: !1,
                    authToken: l.authToken,
                    connectTimeoutMs: l.connectTimeoutMs
                }, this.$4 = l, this.streamGroupLoggingContext = new(o("DGWLoggingContext")).DGWLoggingContext(this.$3.dgwVersion, null, this.$3.serviceId, this.$3.fbId, this.$4.loggingId, !1, (p = l.verboseLoggingEnabled) != null ? p : !1), this.$6 = o("DGWUtils").DGWUtils.constructConnectUrl({
                    appId: this.$3.appId,
                    appVersion: this.$3.appVersion,
                    authType: this.$3.authType,
                    deviceId: (_ = this.$3.deviceId) != null ? _ : void 0,
                    dgwVersion: this.$3.dgwVersion,
                    fbId: this.$3.fbId,
                    headers: babelHelpers.extends({}, this.$3.headers),
                    loggingId: (f = this.$3.loggingId) != null ? f : void 0,
                    tier: this.$3.tier,
                    serviceId: this.$3.serviceId,
                    endpoint: this.$3.connectEndpoint,
                    regionHint: (g = this.$3.regionHint) != null ? g : void 0,
                    trafficTracing: (h = this.$4.trafficTracing) != null ? h : void 0,
                    authToken: (y = this.$4.authToken) != null ? y : void 0
                })
            }
            var r = t.prototype;
            return r.initTransport = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    var e = this,
                        t = {
                            maxRetries: 0,
                            baseRetryInterval: 1e3,
                            backoffFactor: Math.sqrt(2)
                        };
                    this.$5 = this.$5 || o("StreamGroupWebSocketTransport").StreamGroupWebSocketTransport.getTransport_DEPRECATED(this.$6, this.$3, this.streamGroupLoggingContext, function() {
                        e.$2.removeStreamGroupAndTransport(e.$1)
                    }, t);
                    var n;
                    try {
                        n = yield this.$5, this.$5 = null
                    } catch (e) {
                        throw this.$5 = null, e
                    }
                    return this.$2.containsStreamGroup(this.$1) || this.$2.setStreamGroupAndTransport(this.$1, n), n
                });

                function t() {
                    return e.apply(this, arguments)
                }
                return t
            })(), r.establishStream = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, n, r, a, i) {
                    var l = this;
                    if (this.$2.containsStreamGroup(this.$1) === !1)
                        if (this.streamGroupLoggingContext.logEvent(o("DGWLoggingContext").DGWLoggingComponent.STREAM_GROUP_COMPONENT, "createTransportWhenEstablishStream"), this.$3.enableFirstStreamOnWsHandshake) {
                            var u = yield o("StreamGroupWebSocketTransport").StreamGroupWebSocketTransport.getTransportWithInitialStream(t, n, this.$3, this.streamGroupLoggingContext, function() {
                                l.$2.removeStreamGroupAndTransport(l.$1)
                            }, e);
                            return this.$2.setStreamGroupAndTransport(this.$1, u.transport), u.streamPromise
                        } else {
                            this.$5 = this.$5 || o("StreamGroupWebSocketTransport").StreamGroupWebSocketTransport.getTransport_DEPRECATED(this.$6, this.$3, this.streamGroupLoggingContext, function() {
                                l.$2.removeStreamGroupAndTransport(l.$1)
                            }, e);
                            var s;
                            try {
                                s = yield this.$5, this.$5 = null
                            } catch (e) {
                                throw this.$5 = null, e
                            }
                            this.$2.containsStreamGroup(this.$1) || this.$2.setStreamGroupAndTransport(this.$1, s)
                        } return this.establishStreamWithTransport(t, n, r, a, i)
                });

                function r(e, n, r, o, a) {
                    return t.apply(this, arguments)
                }
                return r
            })(), r.establishStreamWithTransport = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, n, r, a) {
                    var i, l = e.loggingId;
                    this.streamGroupLoggingContext.logEvent(o("DGWLoggingContext").DGWLoggingComponent.STREAM_GROUP_COMPONENT, "Establishing Grouped Stream", "initialData:" + String(n != null), !0, l);
                    var s = yield this.$2.getStreamGroupTransport(this.$1).establishGroupedStream(t, e, new(o("DGWLoggingContext")).DGWLoggingContext(this.$3.dgwVersion, l, this.$3.serviceId, this.$3.fbId, this.$3.loggingId, e.disableFalcoLogging, (i = e.verboseLoggingEnabled) != null ? i : !1), n, r, a);
                    return s
                });

                function t(t, n, r, o, a) {
                    return e.apply(this, arguments)
                }
                return t
            })(), r.canCreateGroupedStream = function() {
                var e = !0;
                if (this.$2.containsStreamGroup(this.$1) !== !1) {
                    var t = this.$2.getStreamGroupTransport(this.$1);
                    e = t.canCreateGroupedStream()
                }
                return o("DGWLoggingContext").DGWLoggingContext.bumpODSKey(o("DGWLoggingContext").DGWLoggingComponent.STREAM_GROUP_COMPONENT, e ? "can_create" : "cannot_create"), e
            }, r.close = function() {
                if (this.$2.containsStreamGroup(this.$1)) {
                    var e = this.$2.getStreamGroupTransport(this.$1);
                    e.close()
                }
            }, t
        })();
    l.StreamGroup = s
}), 98)