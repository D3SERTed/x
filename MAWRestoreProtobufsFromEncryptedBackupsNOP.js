__d("MAWRestoreProtobufsFromEncryptedBackupsNOP", ["ExecutionEnvironment", "I64", "LSDataTraceCheckPoint", "LSIntEnum", "LSMEBTaskCreationSource", "MAWBridgeTraceRecordCheckpointHandler", "MAWJobDefinitions", "MAWJobManager", "Promise", "WAJobOrchestratorTypes", "asyncToGeneratorRuntime", "err", "getErrorSafe", "ifRequireable", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c;

    function d(e, t, n, r, o, a, i, l, s, u, c, d, p, _, f, g) {
        return m.apply(this, arguments)
    }

    function m() {
        return m = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, a, i, l, s, d, m, _, f, g, h, y, C, b, v) {
            b === void 0 && (b = o("WAJobOrchestratorTypes").JOB_PRIORITY.UI_ACTION);
            try {
                return p(t, a, y, i, l, d, _, f, g, C == null ? void 0 : C, void 0, b, v)
            } catch (t) {
                if (f != null) {
                    var S = {
                        checkPointId: (c || (c = o("LSIntEnum"))).ofNumber(r("LSDataTraceCheckPoint").FLOW_END_FOR_FAILURE),
                        dataTraceId: f,
                        errorMessage: r("getErrorSafe")(t).message,
                        shouldFlush: !0,
                        syncChannel: -1,
                        tags: void 0
                    };
                    return e != null ? o("MAWBridgeTraceRecordCheckpointHandler").call(e, S).then(function() {
                        return (u || (u = n("Promise"))).reject(r("getErrorSafe")(t))
                    }) : (o("MAWBridgeTraceRecordCheckpointHandler").callWithoutTxn(S), (u || (u = n("Promise"))).reject(r("getErrorSafe")(t)))
                }
            }
            return (u || (u = n("Promise"))).resolve()
        }), m.apply(this, arguments)
    }

    function p(t, a, i, l, d, m, p, _, f, g, h, y, C) {
        y === void 0 && (y = o("WAJobOrchestratorTypes").JOB_PRIORITY.UI_ACTION);
        var b;
        if ((e || (e = r("ExecutionEnvironment"))).isInWorker) b = o("MAWJobManager").getJobManager();
        else {
            var v;
            r("ifRequireable")("MAWTimedJob", function(e) {
                var t = e.TimedUIJobStarters;
                v = t
            }, function() {
                throw r("err")("MAWTimedJob is not requireable in MAWRestoreProtobufsFromEncryptedBackupsNOP")
            }), b = r("nullthrows")(v, "ifRequireable is not sync")
        }
        return _ != null && g != null && (c || (c = o("LSIntEnum"))).unwrapIntEnum(g) === r("LSMEBTaskCreationSource").MESSENGER_MESSAGE_LIST_PAGINATION && !(e || (e = r("ExecutionEnvironment"))).isInWorker ? b.waitUntilCompleted(o("MAWJobDefinitions").jobSerializers.restoreProtobufsFromEncryptedBackups(i, t, a, l, d, m, p, void 0, _ != null ? _ : void 0, f != null ? f : void 0, void 0, {
            priority: y
        }, g, h, void 0, C != null ? C : void 0)) : (c || (c = o("LSIntEnum"))).unwrapIntEnum(g || (s || (s = o("I64"))).zero) === r("LSMEBTaskCreationSource").MEDIA_GALLERY_RESTORE && !(e || (e = r("ExecutionEnvironment"))).isInWorker ? b.waitUntilCompleted(o("MAWJobDefinitions").jobSerializers.restoreProtobufsFromEncryptedBackups(i, t, a, l, d, m, p, void 0, _ != null ? _ : void 0, f != null ? f : void 0, void 0, {
            priority: o("WAJobOrchestratorTypes").JOB_PRIORITY.UI_ACTION
        }, g, h, void 0, C != null ? C : void 0)) : (u || (u = n("Promise"))).resolve(b.fireAndForget(o("MAWJobDefinitions").jobSerializers.restoreProtobufsFromEncryptedBackups(i, t, a, l, d, m, p, void 0, _ != null ? _ : void 0, f != null ? f : void 0, void 0, {
            priority: o("WAJobOrchestratorTypes").JOB_PRIORITY.UI_ACTION
        }, g, h, void 0, C != null ? C : void 0)))
    }
    l.call = d
}), 98)