__d("ZenonSignalingSharedWorker", ["CurrentWorkerMessagePort", "FBLogger", "SharedWorkerDGWSignalingListener", "ZenonDGWLogger", "ZenonDGWStreamController", "ZenonMWThriftMessageMap", "ZenonSharedWorkerMWThriftMessageSender", "getErrorSafe", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map,
        s = 0,
        u = null,
        c = !1,
        d = !1,
        m = null;

    function p() {
        o("ZenonDGWLogger").setSharedWorkerContext(function(e) {
            b({
                event: {
                    checkpoint: e,
                    name: "sharedWorkerCheckpoint"
                },
                type: "LOGGING_EVENT"
            })
        });
        var e = o("CurrentWorkerMessagePort").getMessagePort();
        e.addEventListener("message", function(t) {
            y(t.data, e)
        })
    }

    function _(e) {
        if (!c) try {
            e != null && (u = new(r("SharedWorkerDGWSignalingListener")));
            var t = u;
            t != null && (t.subscribe(function(e) {
                return h(e)
            }, function(e) {
                return g(e)
            }), t.setLoggingEventHandler(function(e) {
                f(e)
            }), c = !0, f({
                name: "dgwConnectionState",
                pending: !1
            }))
        } catch (e) {
            o("ZenonDGWLogger").logDGWCheckpoint("SUBSCRIBE_ERROR: Failed to initialize signaling subscription from Shared Worker" + String(e)), r("FBLogger")("rpweb").catching(r("getErrorSafe")(e)).warn("Failed to initialize signaling subscription from Shared Worker")
        }
    }

    function f(e) {
        b({
            event: e,
            type: "LOGGING_EVENT"
        })
    }

    function g(e) {
        b({
            rawMessage: e,
            type: "RAW_MW_THRIFT_MESSAGE"
        })
    }

    function h(t) {
        var n = e.size;
        if (n === 0) {
            var r = o("ZenonMWThriftMessageMap").messageTypeToString(t.messageHeader.type);
            o("ZenonDGWLogger").logDGWCheckpoint("MESSAGE_DROPPED: 0_connections type=" + r)
        }
        b({
            message: t,
            type: "SIGNALING_MESSAGE"
        })
    }

    function y(e, t) {
        if (!(typeof e != "object" || e == null || !("type" in e) || typeof e.type != "string")) {
            if (e.type === "INIT_DGW_CONFIG" && "config" in e) {
                var n = e.config;
                if (!d) {
                    var a;
                    try {
                        a = r("ZenonDGWStreamController").getControllerInstance()
                    } catch (e) {
                        o("ZenonDGWLogger").logDGWCheckpoint("INIT_ERROR_STREAM_CONTROLLER: " + String(e)), r("FBLogger")("rpweb").catching(r("getErrorSafe")(e)).mustfix("Failed to initialize ZenonDGWStreamController from Shared Worker");
                        return
                    }
                    a.setWindowContext("SHARED_WORKER"), a.setStreamOptions({
                        deviceId: n.deviceId,
                        loggingId: r("uuidv4")(),
                        serviceId: "rpsignaling"
                    }), a.setDGWConfig(n), d = !0
                }
                _(n);
                return
            } else if (e.type === "register" && "windowType" in e && (e.windowType === "CHILD" || e.windowType === "PARENT")) {
                C(e.windowType, t);
                return
            } else if (e.type === "SEND_SIGNALING_MESSAGE" && "message" in e) {
                v(e.message, t);
                return
            }
        }
    }

    function C(t, n) {
        var r = s++;
        e.set(r, {
            connectionId: r,
            port: n,
            windowType: t
        }), n.postMessage({
            response: {
                from: "zenon_signaling_shared_worker",
                workerID: "zenon_signaling_worker_1"
            },
            type: "connection-ack"
        })
    }

    function b(t) {
        e.forEach(function(e) {
            try {
                e.port.postMessage(t)
            } catch (t) {
                o("ZenonDGWLogger").logDGWCheckpoint("BROADCAST_FAIL: type=" + e.windowType + " Connection Id: " + e.connectionId + " Error: " + String(t)), r("FBLogger")("rpweb").catching(r("getErrorSafe")(t)).warn("Failed to send message from Shared Worker to window: type=%s, connectionId=%s", e.windowType, e.connectionId)
            }
        })
    }

    function v(e, t) {
        try {
            m == null && (m = new(r("ZenonSharedWorkerMWThriftMessageSender")), m.setLoggingEventHandler(function(e) {
                f(e)
            })), m != null && m.sendMessage(e).then(function() {
                t.postMessage({
                    type: "SIGNALING_MESSAGE_SENT"
                })
            }).catch(function(e) {
                o("ZenonDGWLogger").logDGWCheckpoint("SEND_ERROR: " + String(e)), r("FBLogger")("rpweb").catching(r("getErrorSafe")(e)).mustfix("Failed to send outgoing message to DGW from Shared Worker")
            })
        } catch (e) {
            o("ZenonDGWLogger").logDGWCheckpoint("OUTGOING_SENDER_ERROR: " + String(e)), r("FBLogger")("rpweb").catching(r("getErrorSafe")(e)).mustfix("Error processing outgoing message from Shared Worker")
        }
    }
    l.default = p
}), 98)