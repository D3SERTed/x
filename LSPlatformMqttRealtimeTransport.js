__d("LSPlatformMqttRealtimeTransport", ["I64", "LSIntEnum", "LSPlatformDefaultUnderlyingApi", "LSPlatformRealtimeTransport", "Promise", "promiseDone", "shouldStubUnderlyingTransport"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;

    function c(e) {
        return [{
            payload: JSON.stringify({
                ls_fdid: "",
                ls_sv: e
            }),
            qos: 1,
            topic: "/ls_app_settings"
        }]
    }

    function d(t) {
        var a = {
                contents: t.getConnectionState()
            },
            i = {
                contents: function() {}
            },
            l = {
                contents: new(u || (u = n("Promise")))(function(e, t) {
                    i.contents = e
                })
            },
            c = {
                onMQTTStateChanged: function(t) {
                    t === "Connected" ? i.contents() : t === "Disconnected" && a.contents === "Connected" && (l.contents = new(u || (u = n("Promise")))(function(e, t) {
                        i.contents = e
                    })), a.contents = t
                }
            };
        return a.contents === "Connected" && i.contents(), t.subscribeChannelEvents(c), [function() {
            t.unsubscribeChannelEvents(c)
        }, function(a, i, c) {
            return l.contents.then(function() {
                return new(u || (u = n("Promise")))(function(n, l) {
                    r("promiseDone")(t.publish("/ls_req", a, {
                        listener: {
                            onEvent: function(t) {
                                if (t === "NOT_CONNECTED") return l({
                                    RE_EXN_ID: o("LSPlatformRealtimeTransport").NotConnected
                                })
                            }
                        },
                        qos: (e || (e = o("I64"))).equal(i, (s || (s = o("LSIntEnum"))).ofNumber(4)) ? 0 : 1,
                        skipBuffer: !1
                    }), function() {
                        return n()
                    }, function(e) {
                        return e.message === "Publish Timed Out" ? l({
                            RE_EXN_ID: o("LSPlatformRealtimeTransport").Timeout
                        }) : l(e)
                    })
                })
            })
        }]
    }
    var m = {
        contents: void 0
    };

    function p(e, t, n) {
        if (r("shouldStubUnderlyingTransport")()) return r("LSPlatformDefaultUnderlyingApi");
        var o = n.getInstance(t),
            a = {
                getPublishMessages: function() {
                    return c(e)
                }
            };
        o.registerExtraConnectPayloadProvider(a);
        var i = {
            onMQTTStateChanged: function(t) {
                var e = m.contents;
                if (e != null) return e(t)
            }
        };
        o.subscribeChannelEvents(i);
        var l = o.subscribe("/ls_foreground_state", function() {}),
            s = d(o),
            u = s[0],
            p = s[1];
        return {
            cleanup: function() {
                o.unregisterExtraConnectPayloadProvider(a), n.shutdownAndClear(), o.unsubscribeChannelEvents(i), l(), u()
            },
            logEvent: function(t) {},
            onConnectionStatusChange: function(t) {
                return m.contents = t,
                    function() {
                        m.contents = void 0
                    }
            },
            onReconnect: function(t) {
                var e = {
                        contents: o.getConnectionState()
                    },
                    n = {
                        contents: e.contents === "Connected"
                    },
                    r = {
                        onMQTTStateChanged: function(o) {
                            o === "Connected" && (n.contents && e.contents !== "Connected" && t(1), n.contents = !0), e.contents = o
                        }
                    };
                return o.subscribeChannelEvents(r),
                    function() {
                        o.unsubscribeChannelEvents(r)
                    }
            },
            publish: p,
            subscribe: function(t) {
                return o.subscribe("/ls_resp", function(e) {
                    return t(e)
                })
            }
        }
    }
    l.default = p
}), 98)