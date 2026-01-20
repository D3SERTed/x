__d("LSPlatformClientInit", ["FBLogger", "LSClearEpochBeforeResumeSync", "LSDataTraceFlushDeferred", "LSDatabaseAfterInitSyncSingleton", "LSDeleteAllAndInsertConnectivityStatusStoredProcedure", "LSFactory", "LSIntEnum", "LSInternetConnectionState", "LSPlatformHardcodedInitSync", "LSPlatformLsInitLog", "LSPlatformSyncSystemMaybeEagerly", "MessengerLogHistory", "Promise", "asyncToGeneratorRuntime", "cr:3411", "cr:5083", "cr:6044", "cr:7528", "cr:8131", "emptyFunction", "getErrorSafe", "gkx", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = o("MessengerLogHistory").getInstance("client_init");

    function c(e) {
        var t = r("emptyFunction");
        return n("cr:8131") != null && r("gkx")("23914") && (t = n("cr:8131").listenForChangesToBackupState(e)),
            function() {
                t && t()
            }
    }

    function d(e, t) {
        var n = t === "Connected" ? (s || (s = o("LSIntEnum"))).ofNumber(r("LSInternetConnectionState").CONNECTED) : (s || (s = o("LSIntEnum"))).ofNumber(r("LSInternetConnectionState").NOT_CONNECTED);
        u.debug("Platform client sync connection status: ", t), r("promiseDone")(e.runInTransaction(function(e) {
            return r("LSDeleteAllAndInsertConnectivityStatusStoredProcedure")(r("LSFactory")(e), {
                internetConnectionState: n
            })
        }, "readwrite", void 0, void 0, i.id + ":77"), function() {
            u.debug("Platform client sync connection status set successfully")
        }, function(e) {
            throw u.error("Platform client sync connection status set failed: " + (e == null ? void 0 : e.message)), e
        })
    }

    function m(e, t, n, r, o, a) {
        return p.apply(this, arguments)
    }

    function p() {
        return p = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a, i, l, s, m) {
            var p;
            u.debug("Platform client sync starting..."), (p = o("LSPlatformLsInitLog")).addPoint("onstart_callback"), l(), p.addPoint("onstart_callback_end"), u.debug("Getting datascript evaluator..."), p.addPoint("ds_eval_registration");
            var _ = yield a.getEval();
            u.debug("Getting datascript evaluator success");
            var f;
            try {
                f = n("cr:3411") != null ? n("cr:3411").registerEval(_)()(t) : _()(t)
            } catch (e) {
                r("FBLogger")("ls_web_init").catching(r("getErrorSafe")(e)).mustfix("fail to register datascriptEvaluator"), f = _()(t)
            }
            o("LSPlatformLsInitLog").addPoint("ds_eval_registration_end"), u.debug("Clearing epoch before resume sync..."), m.didEvaluateInitSyncEagerly || (o("LSPlatformLsInitLog").addPoint("ls_clear_epoch"), yield o("LSClearEpochBeforeResumeSync").call(t), o("LSPlatformLsInitLog").addPoint("ls_clear_epoch_end"), u.debug("Clearing epoch before resume sync success"), o("LSPlatformLsInitLog").addPoint("create_client_end"), a.sendHardcodedInitSync && (u.debug("Starting hard-coded init sync..."), yield o("LSPlatformHardcodedInitSync").sendHardcodedInitSync(a, f, t, i), u.debug("Starting hard-coded init sync success"))), o("LSDatabaseAfterInitSyncSingleton").resolveInitSync((e || (e = n("Promise"))).resolve(t)), u.debug("Starting realtime transport"), o("LSPlatformLsInitLog").addPoint("realtime_underlying_transport_start");
            var g = yield a.realtimeUnderylingTransport();
            o("LSPlatformLsInitLog").addPoint("realtime_underlying_transport_end");
            var h = yield e.all([n("cr:5083").load().then(function(e) {
                return e.LSPlatformRealtimeTransport
            }), n("cr:7528").load(), n("cr:6044").load()]).catch(function(e) {
                throw r("FBLogger")("ls_web_init").catching(e).mustfix("Error loading transport modules"), e
            }), y = h[0], C = h[1], b = h[2], v = y(g, a.appId, i);
            o("LSPlatformLsInitLog").addPoint("platform_realtime_transport_end"), u.debug("Starting task system");
            var S = new C(t, new b(t, v, f, a.schemaVersion));
            o("LSPlatformLsInitLog").addPoint("platform_task_system_end"), u.debug("Starting sync system");
            var R = null;
            r("promiseDone")(r("LSPlatformSyncSystemMaybeEagerly")(), function(e) {
                R = e(t, v, f, a.schemaVersion, i, a.executeGraphQLLightSpeedRequest)
            }), u.debug("Starting backup state listeners");
            var L = c(t);
            o("LSPlatformLsInitLog").addPoint("init_listeners_backup_state_end");
            var E;
            return u.debug("Watching for expired traces"), r("promiseDone")(o("LSDataTraceFlushDeferred").watchForExpiredTraces(t).then(function(e) {
                E = e
            })), u.debug("Subscribing to mqtt sync status change events"), v.onConnectionStatusChange(function(e) {
                d(t, e)
            }), u.debug("Platform client sync starting sucess"), o("LSPlatformLsInitLog").endSuccess(), {
                cleanup: function() {
                    var e;
                    u.debug("Platform client sync cleaning up"), s(t), S == null || S.cleanup(), (e = R) == null || e.cleanup(), v.cleanup(), L(), E == null || E()
                },
                db: t
            }
        }), p.apply(this, arguments)
    }
    l.init = m
}), 98)