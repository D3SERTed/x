__d("ZenonSignalingSharedWorkerPortSingleton", ["Deferred", "JSResourceForInteraction", "WAResolvable", "ZenonDGWLogger", "ZenonSignalingSharedWorkerBundle", "err", "promiseDone", "promiseWithTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("JSResourceForInteraction")("SharedWorkerBundleResource").__setRef("ZenonSignalingSharedWorkerPortSingleton"),
        s = p,
        u = new(o("WAResolvable")).Resolvable,
        c = null;

    function d(e, t) {
        return c === null && (c = m(e, t)), c
    }

    function m(t, n) {
        var a = function(t, n, a) {
                o("ZenonDGWLogger").logDGWCheckpoint("[SW] SW_TERMINATED: workerID=" + String(n) + " reason=" + String(t) + " msgType=" + String(a)), r("promiseDone")(r("promiseWithTimeout")(u.promise, {
                    rejectOnTimeout: !1,
                    timeout: 5e3
                }).then(function() {
                    return s(t, n, a)
                }))
            },
            i = new(r("Deferred")),
            l = e.load().then(function(e) {
                return e.createPushSafeSharedWebWorkerV2Async(r("ZenonSignalingSharedWorkerBundle"), a, {
                    reason: "zenon_signaling_" + t + "_" + n
                })
            });
        return l.then(function(e) {
            var n = window.setTimeout(function() {
                    i.reject(r("err")("Worker connection ack timeout")), o("ZenonDGWLogger").logDGWCheckpoint("[SW] SW_CONNECT_TIMEOUT: " + t + " reason=ack_timeout_10s")
                }, 1e4),
                a = function(t) {
                    var e, r, o;
                    if (typeof t.data == "object" && ((e = t.data) == null ? void 0 : e.type) === "connection-ack" && typeof((r = t.data) == null ? void 0 : r.response) == "object" && typeof((o = t.data) == null || (o = o.response) == null ? void 0 : o.from) == "string") {
                        var a, l, s = typeof((a = t.data) == null || (a = a.response) == null ? void 0 : a.workerID) == "string" ? (l = t.data) == null || (l = l.response) == null ? void 0 : l.workerID : void 0;
                        s != null && (n != null && window.clearTimeout(n), i.resolve(s))
                    }
                };
            return e.port.addEventListener("message", a), e.port.postMessage({
                type: "register",
                windowType: t
            }), i.getPromise().then(function(t) {
                return {
                    port: e.port,
                    workerID: t
                }
            })
        })
    }

    function p() {
        c = null
    }

    function _(e) {
        s = e, u.resolve()
    }
    l.createOrGetSharedWorkerPort = d, l.resetSharedWorkerPortSingleton = p, l.setOnCloseForWorkerInstance = _
}), 98)