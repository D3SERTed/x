__d("LSPlatformRealtimeTransport", ["I64", "LSDynamicDependencies", "LSIntEnum", "LSJson", "LSMailboxInitialSyncCursor", "LSShape", "LSStreamGroupRef", "MessengerPWAVersionForUserAgent", "NetworkStatus", "Promise", "QuickPerformanceLogger", "Random", "clearTimeout", "promiseDone", "qpl", "setTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = r("qpl")._(701246226, "1285"),
        m = "LSPlatformRealtimeTransport.NotConnected",
        p = "LSPlatformRealtimeTransport.Timeout";

    function _(e) {
        var t = new Map;
        return {
            getAll: function() {
                return Array.from(t.values())
            },
            getOrStart: function(r) {
                var n = r.toString(),
                    o = t.get(n);
                return o == null && (o = e(r), t.set(n, o)), o
            }
        }
    }

    function f(e) {}

    function g(t, a, i) {
        var l = new Map,
            m = {
                contents: f
            },
            g = new Set,
            h = new Map,
            y = [],
            C = _(function(e) {
                var n = t(e, i);
                return y.push(n.subscribe(function(e) {
                    var t = JSON.parse(e),
                        n = o("LSDynamicDependencies").downloadBootloaderDependencies(t.sp, t.nop, t.ntop),
                        a = t.request_id,
                        i;
                    if (a != null) {
                        var s = l.get(a);
                        if (s == null) i = !1;
                        else {
                            r("clearTimeout")(s.timeoutId), s.resolve({
                                downloadTask: n,
                                payload: t,
                                type: "taskresponse"
                            }), l.delete(a);
                            var u = s.instanceKey;
                            (c || (c = r("QuickPerformanceLogger"))).markerPoint(d, "response", {
                                instanceKey: u
                            }), c.markerEnd(d, 2, u), i = !0
                        }
                    } else i = !1;
                    if (!i) {
                        Array.from(h.entries()).forEach(function(e) {
                            return e[1](n, t)
                        });
                        return
                    }
                })), y.push(n.onReconnect(function(e) {
                    return m.contents(e)
                })), y.push(n.onConnectionStatusChange(function(e) {
                    g.forEach(function(t) {
                        return t(e)
                    })
                })), n
            });
        return C.getOrStart((u || (u = o("LSIntEnum"))).unwrapIntEnum(o("LSMailboxInitialSyncCursor").syncChannel)), {
            cleanup: function() {
                y.forEach(function(e) {
                    return e()
                }), C.getAll().forEach(function(e) {
                    return e.cleanup()
                })
            },
            logEvent: function(t) {
                C.getAll().forEach(function(e) {
                    return e.logEvent(t)
                })
            },
            onConnectionStatusChange: function(t) {
                return g.add(t),
                    function() {
                        g.delete(t)
                    }
            },
            onReconnect: function(t) {
                return m.contents = t,
                    function() {
                        m.contents = f
                    }
            },
            publish: function(i) {
                var t = i.databaseType,
                    m = i.payload,
                    _ = i.queueName,
                    f = i.requestId,
                    g = i.syncChannel,
                    h = i.type_;
                return new(e || (e = n("Promise")))(function(e, n) {
                    var i = C.getOrStart((u || (u = o("LSIntEnum"))).unwrapIntEnum(g)),
                        y = Date.now() + (Math.round(o("Random").random() * 1e4) + 1e4);
                    if ((s || (s = o("I64"))).equal(h, (u || (u = o("LSIntEnum"))).ofNumber(3))) {
                        var b = r("setTimeout")(function() {
                            i.logEvent("Timeout");
                            var e = l.get(f);
                            return (c || (c = r("QuickPerformanceLogger"))).markerPoint(d, "timeout", {
                                instanceKey: y
                            }), c.markerEnd(d, 3, y), e != null && (l.delete(f), e.reject({
                                RE_EXN_ID: p
                            })), n({
                                RE_EXN_ID: p
                            })
                        }, 3e4);
                        l.set(f, {
                            instanceKey: y,
                            queueName: _,
                            reject: n,
                            resolve: e,
                            timeoutId: b,
                            timestamp: Date.now()
                        })
                    }(c || (c = r("QuickPerformanceLogger"))).markerStart(d, y), c.markerPoint(d, "publish", {
                        instanceKey: y
                    }), c.markerAnnotate(d, {
                        string: {
                            networkStatus: String(r("NetworkStatus").isOnline()),
                            streamGroupId: o("LSStreamGroupRef").getTransportId(),
                            streamGroupStatus: o("LSStreamGroupRef").getTransportStatus()
                        }
                    }, {
                        instanceKey: y
                    }), c.markerAnnotate(d, {
                        int: {
                            databaseType: t,
                            requestType: u.toNumber(h)
                        }
                    }, {
                        instanceKey: y
                    });
                    var v = r("MessengerPWAVersionForUserAgent")();
                    r("promiseDone")(i.publish(o("LSJson").stringify(o("LSShape").ofRecord(babelHelpers.extends({
                        app_id: a,
                        payload: m
                    }, v != null ? {
                        pwa_version: v
                    } : {}, {
                        request_id: f,
                        type: h
                    }))), h, t), function() {
                        if (!(s || (s = o("I64"))).equal(h, (u || (u = o("LSIntEnum"))).ofNumber(3))) return (c || (c = r("QuickPerformanceLogger"))).markerPoint(d, "response", {
                            instanceKey: y
                        }), c.markerEnd(d, 2, y), e({
                            type: "noresponseexpected"
                        })
                    }, function(e) {
                        (c || (c = r("QuickPerformanceLogger"))).markerPoint(d, "fail", {
                            instanceKey: y
                        }), c.markerEnd(d, 3, y), n(e)
                    })
                })
            },
            subscribeToNonTaskResponses: function(t) {
                var e = {};
                return h.set(e, t),
                    function() {
                        h.delete(e)
                    }
            }
        }
    }
    l.NotConnected = m, l.Timeout = p, l.LSPlatformRealtimeTransport = g
}), 98)