__d("CurrentSharedWorker", ["HasteSupportData", "QPLUserFlow", "SharedWorkerStatusLock", "WorkerBootstrap", "emptyFunction", "err", "qpl", "structuredClone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = null,
        s = [],
        u = new Set,
        c = [],
        d = !1,
        m = !1,
        p = null,
        _ = !1,
        f = r("qpl")._(931609794, "2369");
    r("QPLUserFlow").start(f);
    var g = o("SharedWorkerStatusLock").getStatusLock();
    r("QPLUserFlow").addPoint(f, "status_lock"), r("QPLUserFlow").addAnnotations(f, {
        string: {
            id: self.worker_id
        }
    }), self.setTimeout(function() {
        if (!_) {
            try {
                var e;
                (e = u.values().next().value) == null || e.postMessage({
                    type: "self-terminate",
                    response: {
                        from: "bundle",
                        workerID: self.worker_id
                    }
                })
            } catch (e) {
                r("QPLUserFlow").endFailure(f, "timeout_termination_error"), E(e)
            }
            self.close()
        }
    }, 3e5);

    function h() {
        m = !0, p = null, e !== null && (r("QPLUserFlow").addPoint(f, "process_message_buffer"), r("QPLUserFlow").addAnnotations(f, {
            int: {
                message_buffer_size: s.length
            }
        }), s.forEach(function(e) {
            return e()
        }), s = []), r("QPLUserFlow").endSuccess(f)
    }

    function y(t, i) {
        var l = t.data;
        if (typeof l == "object" && (l == null ? void 0 : l.type) === "execute-worker") {
            var c = !d;
            try {
                if (!d && l.args instanceof Array) {
                    var C, b = l.args[0],
                        v = b.hsdp,
                        S = b.jsmods,
                        R = b.dynamicModules,
                        L = b.rds;
                    r("QPLUserFlow").addPoint(f, "first_init"), v != null && o("HasteSupportData").handle(v), o("WorkerBootstrap").initDynamicModules((C = S != null ? S : R) != null ? C : {}), L != null && L.length > 0 && a.call(null, L, function() {}), g.init({
                        requestWorkerIdStatusLockToo: !0
                    }), r("QPLUserFlow").addPoint(f, "status_lock_init"), d = !0, p != null && (p(), h())
                }
                var E = n.call(n, "SiteData");
                u.size > 1 && i.postMessage({
                    type: "execute-worker-imports",
                    response: {}
                }), i.postMessage({
                    type: "execute-worker-ack",
                    response: {
                        firstInit: c,
                        workerRevision: E.client_revision,
                        spinMode: E.spin,
                        spinTime: E.__spin_t
                    }
                }), _ = !0
            } catch (e) {
                r("QPLUserFlow").endFailure(f, "worker_init_error"), g.release(), i.postMessage({
                    type: "execute-worker-ack",
                    response: {
                        firstInit: c,
                        error: e.message
                    }
                }), self.close()
            }
        } else if (typeof l == "object" && (l == null ? void 0 : l.type) === "sw-get-rev") try {
            var I = n.call(n, "SiteData");
            i.postMessage({
                type: "sw-get-rev",
                response: {
                    workerRevision: I.client_revision,
                    spinMode: I.spin,
                    spinTime: I.__spin_t
                }
            })
        } catch (e) {
            i.postMessage({
                type: "sw-get-rev",
                response: {
                    error: e.message
                }
            })
        } else if (typeof l == "object" && (l == null ? void 0 : l.type) === "sw-shutdown") {
            var T = Array.isArray(l.args) ? l.args[0] : null;
            typeof T == "object" && (T == null ? void 0 : T.upgrade) === !0 ? k("requested-upgrade") : typeof T == "object" && typeof(T == null ? void 0 : T.reason) == "string" ? k(T == null ? void 0 : T.reason) : k()
        } else if (typeof l == "object" && (l == null ? void 0 : l.type) === "sw-uptime-tracking") {
            var D, x = typeof(l == null ? void 0 : l.args) == "object" ? (D = l.args) == null ? void 0 : D.trackerID : null;
            i.postMessage({
                type: "sw-uptime-tracking",
                response: {
                    trackerID: x
                }
            })
        } else typeof l == "object" && (l == null ? void 0 : l.type) === "ww-hrp-init" ? i.postMessage({
            type: "ww-hrp-init",
            response: {}
        }) : typeof l == "object" && (l == null ? void 0 : l.type) === "ww-connection-ack" ? i.postMessage({
            type: "connection-ack",
            response: {
                from: "bundle",
                workerID: self.worker_id,
                hrpStatus: "processed"
            }
        }) : e !== null && m ? e(l) : s.push(function() {
            return y(t, i)
        })
    }

    function C(t) {
        var n = e == null;
        e = t != null ? t : r("emptyFunction"), n && m && (s.forEach(function(e) {
            return e()
        }), s = [])
    }

    function b(e, t) {
        u.forEach(function(n) {
            try {
                n.postMessage(e, t)
            } catch (t) {
                n.postMessage(e)
            }
        })
    }

    function v(e) {
        if (d) {
            r("QPLUserFlow").addPoint(f, "init_complete_handler_ran"), e(), h();
            return
        }
        r("QPLUserFlow").addPoint(f, "init_complete_handler_attached"), p = e
    } ["log", "error", "info", "debug", "warn"].forEach(function(e) {
        if (self.console[e] == null) throw r("err")('"' + e + '" is not a valid console method.');
        var t = self.console[e];
        self.console[e] = function() {
            for (var n = arguments.length, o = new Array(n), a = 0; a < n; a++) o[a] = arguments[a];
            t.apply(void 0, o);
            var i = !1;
            try {
                r("structuredClone") != null && r("structuredClone")(o), i = !0
            } catch (e) {}
            if (!i) {
                b({
                    type: "console",
                    response: {
                        method: "error",
                        args: ["DataCloneError: Failed to forward console message from web worker due to args not being serializable."]
                    }
                });
                return
            }
            b({
                type: "console",
                response: {
                    method: e,
                    args: o
                }
            })
        }
    });
    try {
        r("QPLUserFlow").addPoint(f, "bootstrap_start");
        var S = self.shared_worker_bootstrap_buffer == null ? void 0 : self.shared_worker_bootstrap_buffer(k);
        if (S != null) {
            var R = S.ports,
                L = S.messages;
            r("QPLUserFlow").addAnnotations(f, {
                int: {
                    bootstrap_ports_num: R.length
                }
            }), R == null || R.forEach(function(e) {
                try {
                    e.postMessage({
                        type: "connection-ack",
                        response: {
                            from: "bundle",
                            workerID: self.worker_id,
                            hrpStatus: "processed"
                        }
                    }), e.addEventListener("message", function(t) {
                        return y(t, e)
                    }), u.add(e)
                } catch (e) {
                    r("QPLUserFlow").addPoint(f, "connection_fail"), E(e)
                }
            }), L == null || L.forEach(function(e) {
                try {
                    y(e.e, e.port)
                } catch (o) {
                    var t, n;
                    r("QPLUserFlow").addPoint(f, "message_processing_fail"), r("QPLUserFlow").addAnnotations(f, {
                        string: {
                            failed_msg_type: (t = (n = e.e.data) == null ? void 0 : n.type) != null ? t : "unknown"
                        }
                    }), E(o)
                }
                r("QPLUserFlow").addAnnotations(f, {
                    int: {
                        msg_num: L.length
                    },
                    string_array: {
                        msgs: L.map(function(e) {
                            var t;
                            return (t = e.e.data) == null ? void 0 : t.type
                        })
                    }
                })
            })
        } else r("QPLUserFlow").addPoint(f, "bootstrap_buffer_empty")
    } catch (e) {
        E(e), r("QPLUserFlow").endFailure(f, "uncaught_bootstrap_error")
    }

    function E(e) {
        try {
            b({
                type: "sw-uncaught-error",
                e: {
                    message: e.message,
                    lineno: e.lineno,
                    colno: e.colno,
                    filename: e.filename,
                    error: e.error
                }
            })
        } catch (e) {
            var t;
            r("QPLUserFlow").addPoint(f, "sending_error_failed"), r("QPLUserFlow").addAnnotations(f, {
                string: {
                    error: String((t = e.message) != null ? t : e)
                }
            })
        }
    }
    self.addEventListener("error", function(e) {
        if (u.size === 0) {
            c.push(e);
            return
        }
        E(e)
    }), self.addEventListener("connect", function(e) {
        var t = e.ports[0];
        t.postMessage({
            type: "connection-ack",
            response: {
                from: "bundle",
                workerID: self.worker_id,
                hrpStatus: "processed"
            }
        }), t.addEventListener("message", function(e) {
            return y(e, t)
        }), t.start(), u.add(t), c.length > 0 && (c.forEach(E), c.splice(0, c.length))
    });

    function k(e) {
        g.release(), b({
            type: "sw-shutdown",
            response: {
                reason: e,
                workerID: self.worker_id,
                isInitialized: _
            }
        }), self.close()
    }
    l.setMessageHandler = C, l.postMessage = b, l.onInitComplete = v, l.shutdownWorker = k
}), 98)