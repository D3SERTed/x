__d("DGWStreamFactory", ["DGWClient", "DGWStreamGroupHandler", "Promise", "gkx", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = "realtime",
        u = 1e4,
        c = null,
        d = (function() {
            function t() {
                this.$1 = {}
            }
            t.get = function() {
                return c == null && (c = new t), c
            };
            var o = t.prototype;
            return o.$2 = function(t) {
                this.$1[t] = {
                    dgwStreamGroup: null,
                    multiStreamGroupLoggingId: null,
                    multiStreamGroupPriorStreamCountGuess: 0,
                    authType: null
                }
            }, o.getStreamGroupLoggingId = function(t) {
                var e;
                return t === void 0 && (t = null), (e = this.$1[t != null ? t : s]) == null ? void 0 : e.multiStreamGroupLoggingId
            }, o.guessStreamGroupPriorStreamCount = function(t) {
                var e;
                return t === void 0 && (t = null), ((e = this.$1[t != null ? t : s]) == null ? void 0 : e.multiStreamGroupPriorStreamCountGuess) || 0
            }, o.establishStream = function(o, a, i) {
                var t = this,
                    l = i.serviceId == null ? s : i.serviceId,
                    c = this.$1[l],
                    d = c == null ? void 0 : c.dgwStreamGroup,
                    m = c == null ? void 0 : c.authType,
                    p = i.authType,
                    _ = d != null && m !== p;
                if (d == null || !d.canCreateGroupedStream() || _) {
                    var f = {
                        deviceId: i.deviceId,
                        serviceId: l,
                        disableFalcoLogging: i.disableFalcoLogging,
                        streamGroupAppHeaders: {
                            "stream-group": "group1"
                        },
                        authToken: i.authToken,
                        authType: i.authType
                    };
                    i.overrideUrl != null && (f.overrideUrl = i.overrideUrl), f.keepAliveMs = u, r("gkx")("20920") && (f.loggingId = r("uuidv4")());
                    try {
                        d = r("DGWClient")().createStreamGroup(new(r("DGWStreamGroupHandler"))(function() {
                            t.$2(l)
                        }, function() {
                            t.$2(l)
                        }, function() {
                            t.$2(l)
                        }), f), this.$1[l] = {
                            dgwStreamGroup: d,
                            multiStreamGroupLoggingId: f.loggingId,
                            multiStreamGroupPriorStreamCountGuess: 0,
                            authType: i.authType
                        }
                    } catch (t) {
                        return (e || (e = n("Promise"))).reject(t)
                    }
                }
                return this.$1[l].multiStreamGroupPriorStreamCountGuess++, d.establishStream({
                    loggingId: i.loggingId,
                    disableFalcoLogging: i.disableFalcoLogging,
                    groupedStreamHeaders: o
                }, a)
            }, t
        })();
    l.default = d
}), 98)