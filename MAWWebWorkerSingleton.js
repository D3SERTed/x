__d("MAWWebWorkerSingleton", ["Deferred", "MAWInit", "MAWMIC", "MAWStartupLoggingUtils", "MAWWaitForBackendSetup", "MAWWorkerWatchdogRecovery", "Promise", "SharedWorkerBundleResource", "SharedWorkerMigrationUtils", "SharedWorkerV2ResourceExperimental", "WAResolvable", "WebWorkerV2Resource", "clearTimeout", "cr:6600", "err", "gkx", "promiseDone", "setTimeout", "shouldUseMAWSharedWorker"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = null,
        u = function(t) {
            s = t
        },
        c = function() {
            return s
        },
        d = g,
        m = new(o("WAResolvable")).Resolvable,
        p = null;

    function _() {
        return o("shouldUseMAWSharedWorker").shouldUseMAWSharedWorker() ? o("SharedWorkerMigrationUtils").isStatusLockHeld(n("cr:6600").name) : (e || (e = n("Promise"))).resolve(p !== null)
    }

    function f() {
        var t = {
            isSharedWorker: o("shouldUseMAWSharedWorker").shouldUseMAWSharedWorker(),
            nativeLocksSupported: o("SharedWorkerMigrationUtils").supportsNativeWebLocks(),
            workerCreationPromiseExists: p !== null
        };
        if (t.isSharedWorker !== !0) return (e || (e = n("Promise"))).resolve(t.workerCreationPromiseExists === !0 ? {
            data: t,
            tag: "dedicated_exists"
        } : {
            data: t,
            tag: "dedicated_not_exists"
        });
        if (t.nativeLocksSupported !== !0) return (e || (e = n("Promise"))).resolve({
            data: t,
            tag: "shared_unknown_locks_not_supported"
        });
        var r = o("MAWWaitForBackendSetup").getCurrentWorkerID();
        return (e || (e = n("Promise"))).all([o("SharedWorkerMigrationUtils").isStatusLockHeld(n("cr:6600").name), r != null ? o("SharedWorkerMigrationUtils").isWorkerIdStatusLockHeld(n("cr:6600").name, r) : (e || (e = n("Promise"))).resolve(!1)]).then(function(e) {
            var n = e[0],
                r = e[1];
            return t.sharedLockHeld = n, t.workerIdLockHeld = r, n && r ? {
                data: t,
                tag: "shared_exists_and_connected"
            } : n ? {
                data: t,
                tag: "shared_exists_not_connected"
            } : r ? {
                data: t,
                tag: "shared_only_unique_lock_held"
            } : {
                data: t,
                tag: "shared_not_exists"
            }
        })
    }

    function g() {
        p = null
    }

    function h(e) {
        return p ? (o("MAWMIC").addPoint(e + "_wait_on_worker_creation"), o("MAWInit").MAWInit.logPoint(e + "_wait_on_worker_creation"), p) : (o("MAWInit").MAWInit.logPoint(e + "_create_worker_start"), o("MAWMIC").addPoint(e + "_create_worker_start"), p = (o("shouldUseMAWSharedWorker").shouldUseMAWSharedWorker() ? y(e) : C().then(function(e) {
            return {
                worker: e,
                workerID: "dedicated"
            }
        })).then(function(t) {
            var n = t.worker,
                r = t.workerID;
            return o("MAWMIC").addPoint(e + "_create_worker_end"), o("MAWInit").MAWInit.logPoint(e + "_create_worker_end"), {
                worker: n,
                workerID: r
            }
        }, function(e) {
            throw p = null, e
        }), p)
    }

    function y(e) {
        var t = function(t, n, o) {
            r("promiseDone")(m.promise.then(function() {
                return d(t, n, o)
            }))
        };
        o("MAWWorkerWatchdogRecovery").setRecoveryForWatchdog(t);
        var a = new(r("Deferred")),
            i = r("gkx")("7313");
        o("MAWMIC").addBoolAnnotation("migrationEnabled", i);
        var l = i ? o("SharedWorkerV2ResourceExperimental").createPushSafeSharedWebWorkerV2Async(n("cr:6600"), t, {
            migratedWorker: !0,
            onQPLEvent: o("MAWStartupLoggingUtils").logSharedWorkerQPLEvents,
            reason: e
        }) : o("SharedWorkerBundleResource").createPushSafeSharedWebWorkerV2Async(n("cr:6600"), t, {
            onQPLEvent: o("MAWStartupLoggingUtils").logSharedWorkerQPLEvents,
            reason: e,
            useDynamicStringInit: r("gkx")("8737")
        });
        return l.then(function(e) {
            u(e), o("MAWMIC").addPoint("shared_worker_bundle_created");
            var t = r("setTimeout")(function() {
                    o("MAWMIC").addPoint("shared_worker_connection_ack_timeout"), a.reject(r("err")("Worker connection ack timeout"))
                }, 1e4),
                n = function(n) {
                    var e, i, l;
                    if (typeof n.data == "object" && ((e = n.data) == null ? void 0 : e.type) === "connection-ack" && typeof((i = n.data) == null ? void 0 : i.response) == "object" && typeof((l = n.data) == null || (l = l.response) == null ? void 0 : l.from) == "string") {
                        var s, u, c = typeof((s = n.data) == null || (s = s.response) == null ? void 0 : s.workerID) == "string" ? (u = n.data) == null || (u = u.response) == null ? void 0 : u.workerID : void 0;
                        c != null ? (o("MAWMIC").addPoint("shared_worker_workerID_received"), o("MAWMIC").addStringAnnotation("workerID", c), t != null && r("clearTimeout")(t), a.resolve(c)) : (o("MAWMIC").addPoint("shared_worker_null_workerID_received"), o("MAWMIC").addStringAnnotation("workerID", "unknown"))
                    }
                };
            return e.port.addEventListener("message", n), e.port.postMessage({
                type: "ww-connection-ack"
            }), e.addEventListener("error", function(e) {
                o("MAWStartupLoggingUtils").logWorkerError("Shared Worker", e, "")
            }), a.getPromise().then(function(t) {
                return {
                    worker: e.port,
                    workerID: t
                }
            })
        })
    }

    function C() {
        return (e || (e = n("Promise"))).resolve(o("WebWorkerV2Resource").createDedicatedV2WebWorker(n("cr:6600"))).then(function(e) {
            var t = e.url,
                n = e.worker;
            return n.onerror = function(e) {
                return o("MAWStartupLoggingUtils").logWorkerError("Dedicated Worker", e, t)
            }, o("MAWStartupLoggingUtils").setImportScriptsErrorListener(n), n
        })
    }

    function b(e) {
        d = e, m.resolve()
    }
    l.getSharedWorkerInstance__TEST_ONLY = c, l.doesWorkerExist = _, l.getWorkerHealthStatus = f, l.resetWorkerCreation = g, l.createWorkerIfNone = h, l.setOnCloseForWorkerInstance = b
}), 98)