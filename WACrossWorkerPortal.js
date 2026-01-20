__d("WACrossWorkerPortal", ["FBLogger", "Promise", "WABridgeBatcher", "WALogger", "WALruCache", "WAPromiseManagement", "err", "getErrorSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d, m, p, _, f, g, h = (function() {
        function t(e, t, n, r, a) {
            var i = this,
                l;
            if (this.port = null, this.$2 = 1, this.openRequests = new Map, this.listeners = new Set, (a == null ? void 0 : a.useLRUCache) === !0) {
                var s, u = new(o("WALruCache")).LruCache({
                    sizeLimit: (s = a.portalCacheSize) != null ? s : 100,
                    getSize: function() {
                        return 1
                    }
                });
                this.processedRequests = {
                    has: function(t) {
                        return u.has(t)
                    },
                    add: function(t) {
                        u.put(t, !0)
                    }
                }
            } else {
                var c = new Set;
                this.processedRequests = {
                    has: function(t) {
                        return c.has(t)
                    },
                    add: function(t) {
                        c.add(t)
                    }
                }
            }
            this.$1 = e, this.clientId = r, this.config = a, this.sendStream = new(o("WABridgeBatcher")).BridgeBatcher(t, function(e) {
                i.$3(e)
            }, (l = this.config) == null ? void 0 : l.bridgeBatcherMaxTokens), n.forEach(function(t) {
                e.setNamespaceHandler(t, i.$4(t))
            })
        }
        var a = t.prototype;
        return a.$5 = function() {
            var e = this.clientId != null ? this.clientId + "_" : "";
            return "" + e + this.$2++
        }, a.$6 = function(t) {
            var e = t.split("_");
            return e.length !== 2 ? null : e[0]
        }, a.addListener = function(t) {
            var e = this;
            return this.listeners.add(t),
                function() {
                    return e.listeners.delete(t)
                }
        }, a.setPort = function(n) {
            var t = this;
            o("WALogger").LOG(e || (e = babelHelpers.taggedTemplateLiteralLoose(["Bridge updating port"]))), this.port = n, this.sendStream.cancel(), n.onmessage = function(e) {
                if (t.port !== n) {
                    o("WALogger").WARN(s || (s = babelHelpers.taggedTemplateLiteralLoose(["Bridge received msg on old port"])));
                    return
                }
                var r = e.data;
                !r || !Array.isArray(r) || r.forEach(function(e) {
                    t.$7(e, "incoming"), t.$8(n, e)
                })
            }, this.openRequests.forEach(function(e) {
                var n = e.request;
                t.sendStream.addEvent({
                    type: "request",
                    content: n
                })
            })
        }, a.getBridge = function() {
            return this.$1
        }, a.$4 = function(t) {
            var e = this;
            return function(n, r, o, a, i, l) {
                e.$9(t, n, r, o, a, i, l)
            }
        }, a.$9 = function(t, n, o, a, i, l, s) {
            var e, c, d = this.$5(),
                m = babelHelpers.extends({
                    fromClientId: (e = this.clientId) != null ? e : void 0
                }, s),
                p = {
                    requestId: d,
                    expectsResponse: !!a,
                    namespace: t,
                    name: n,
                    arg: o,
                    silentLog: i,
                    opts: m
                };
            if (((c = this.config) == null ? void 0 : c.onSendAcross) != null) try {
                this.config.onSendAcross(t, n, p.expectsResponse, o)
            } catch (e) {
                var _ = r("getErrorSafe")(e);
                r("FBLogger")("wmi").catching(_).MUSTFIX(u || (u = babelHelpers.taggedTemplateLiteralLoose(["Failed to execute onSendAcross"])))
            }
            this.openRequests.set(d, {
                request: p,
                resolver: a,
                eventCallbacks: l
            }), this.sendStream.addEvent({
                type: "request",
                content: p
            })
        }, a.$10 = function(t, n) {
            t === this.port && this.sendStream.addEvent({
                type: "result",
                content: n
            })
        }, a.$3 = function(t) {
            var e = this,
                n = this.port;
            if (n) {
                n.postMessage(t);
                var r = t.map(function(e) {
                    var t, n, r, o = (t = (n = e.content.arg) == null ? void 0 : n.type) != null ? t : "";
                    return "" + ((r = e.content.name) != null ? r : "") + (o ? ":" + o : "")
                }).filter(Boolean);
                t.forEach(function(n) {
                    var o;
                    e.$7(n, "outgoing");
                    var a = e.openRequests.get(n.content.requestId);
                    (a == null || (o = a.eventCallbacks) == null ? void 0 : o.onSend) != null && a.eventCallbacks.onSend({
                        queueSize: t.length,
                        queueMsgs: r
                    })
                })
            }
        }, a.$7 = function(t, n) {
            this.listeners.forEach(function(e) {
                return e(t, n)
            })
        }, a.$8 = function(t, a) {
            var e = this;
            if (a.type === "request") {
                var i = a.content,
                    l = i.namespace,
                    s = i.name,
                    u = i.requestId,
                    f = i.arg,
                    h = i.expectsResponse,
                    y = i.silentLog,
                    C = i.opts;
                if (y || o("WALogger").LOG(c || (c = babelHelpers.taggedTemplateLiteralLoose(["Bridge ", " request for ", ""])), u, s), (C == null ? void 0 : C.toClientId) != null && C.toClientId !== this.clientId) {
                    y || o("WALogger").LOG(d || (d = babelHelpers.taggedTemplateLiteralLoose(["Bridge ", " not intended for client ", ""])), u, this.clientId);
                    return
                }
                var b = this.$1,
                    v = {
                        type: "result",
                        content: {
                            requestId: u,
                            type: "handled",
                            result: {
                                payload: b.getAckPayoad(),
                                timestamp: Date.now()
                            },
                            silentLog: y,
                            opts: C
                        }
                    };
                if (this.$7(v, "outgoing"), t.postMessage([v]), h) {
                    var S = b.sendAndReceive(l, s, f, y, void 0, C).then(function(n) {
                        e.$10(t, {
                            requestId: u,
                            type: "success",
                            result: n,
                            silentLog: y,
                            opts: C
                        })
                    }, function(n) {
                        e.$10(t, {
                            requestId: u,
                            type: "error",
                            result: String(n),
                            silentLog: y,
                            opts: C
                        })
                    });
                    o("WAPromiseManagement").preventGarbageCollection(S)
                } else b.fireAndForget(l, s, f, y, void 0, C)
            } else {
                a.type;
                var R = a.content,
                    L = R.requestId,
                    E = R.type,
                    k = R.result,
                    I = R.silentLog,
                    T = this.$6(L);
                if (T !== this.clientId || this.processedRequests.has(L)) return;
                var D = this.openRequests.get(L);
                if (!D) {
                    o("WALogger").WARN(m || (m = babelHelpers.taggedTemplateLiteralLoose(["Bridge unrecognized result ", ""])), L);
                    return
                }
                switch (E) {
                    case "success":
                    case "error": {
                        this.openRequests.delete(L), this.processedRequests.add(L);
                        var x = D.resolver;
                        x ? x(E === "success" ? k : (g || (g = n("Promise"))).reject(r("err")(k != null ? k : ""))) : o("WALogger").ERROR(p || (p = babelHelpers.taggedTemplateLiteralLoose(["Bridge unexpected result to cast: ", ""])), k);
                        break
                    }
                    case "handled":
                        try {
                            var $;
                            ($ = D.eventCallbacks) == null || $.onAck == null || $.onAck(k)
                        } catch (e) {
                            var P = r("getErrorSafe")(e);
                            o("WALogger").ERROR(_ || (_ = babelHelpers.taggedTemplateLiteralLoose(["Failed to execute onAck: ", ""])), P.message)
                        }
                        D.resolver || (this.openRequests.delete(L), this.processedRequests.add(L));
                        break
                }
            }
        }, t
    })();

    function y(e, t, n, r, o) {
        return new h(e, n, t, r, o)
    }

    function C(e) {
        var t;
        (t = e.port) == null || t.close(), e.port = null, e.sendStream.cancel();
        var n = e.openRequests;
        e.openRequests = new Map;
        var r = e.getBridge();
        n.forEach(function(e) {
            var t = e.request,
                n = e.resolver,
                a = t.namespace,
                i = t.name,
                l = t.arg,
                s = t.silentLog;
            o("WALogger").LOG(f || (f = babelHelpers.taggedTemplateLiteralLoose(["absorbPortal: transferring request #", ""])), t.requestId), n ? n(r.sendAndReceive(a, i, l, s)) : r.fireAndForget(a, i, l, s)
        })
    }
    l.CrossWorkerPortal = h, l.attachPortal = y, l.killPortalAndSendPendingToBridge = C
}), 98)