__d("LSPlatformEvaluateInitSyncEagerly", ["ExecutionEnvironment", "FBLogger", "LSClearEpochBeforeResumeSync", "LSDatabaseProviderType", "LSPlatformDeviceId", "LSPlatformHardcodedInitSync", "LSPlatformLsInitLog", "asyncToGeneratorRuntime", "cr:3411", "getErrorSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
            o("LSPlatformLsInitLog").addPoint("ds_eval_registration");
            var a = yield t(), i;
            try {
                i = n("cr:3411") != null ? n("cr:3411").registerEval(a)()(e) : a()(e)
            } catch (t) {
                var l = r("getErrorSafe")(t);
                r("FBLogger")("ls_web_init").catching(l).mustfix("fail to register datascriptEvaluator"), i = a()(e)
            }
            return o("LSPlatformLsInitLog").addPoint("ds_eval_registration_end"), i
        });
        return function(n, r) {
            return e.apply(this, arguments)
        }
    })();

    function u(e) {
        return c.apply(this, arguments)
    }

    function c() {
        return c = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
            if (!(e || (e = r("ExecutionEnvironment"))).canUseDOM || !t.sendHardcodedInitSync) return !1;
            var n = t.eagerEvaluatorForInitSync;
            if (n == null) return !1;
            var a = yield t.getDb();
            if (o("LSDatabaseProviderType").isProviderPersisted(a)) return !1;
            o("LSPlatformLsInitLog").addPoint("evaluate_init_sync_start");
            var i = o("LSPlatformDeviceId").getDeviceIdForProviderType("ephemeral"),
                l = yield s(a, n);
            return yield o("LSClearEpochBeforeResumeSync").call(a), yield o("LSPlatformHardcodedInitSync").sendHardcodedInitSync(t, l, a, i), o("LSPlatformLsInitLog").addPoint("evaluate_init_sync_end"), !0
        }), c.apply(this, arguments)
    }
    l.getDatascriptEvaluator = s, l.maybeEvaluateInitSyncEagerly = u
}), 98)