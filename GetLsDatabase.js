__d("GetLsDatabase", ["ExecutionEnvironment", "LSDefaultSyncGroups", "LSPlatformErrorChannel", "LSPlatformLsInitLog", "MAWDropCutoverThreadsTable", "MessengerLogHistory", "MultipleTabsLogger", "Promise", "ReStoreDecryptionFailure", "ReStoreEARSetupFailure", "ReStoreIndexedDbClosedEvent", "ReStoreIndexedDbFailToOpenEvent", "ReStoreIndexedDbUpgradedEvent", "ReStoreUnexpectedlyClosed", "UserTimingUtils", "asyncToGeneratorRuntime", "cr:10099", "cr:10200", "cr:10755", "cr:4489", "cr:6218", "cr:665", "cr:7000", "cr:7351", "cr:8915", "justknobx", "promiseDone", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d = (e = n("cr:6218")) != null ? e : n("cr:10755"),
        m = (s = n("cr:7000")) != null ? s : n("cr:7351");

    function p(e) {
        if (e instanceof r("ReStoreIndexedDbUpgradedEvent") && d != null && r("justknobx")._("1410")) r("promiseDone")(d.killSharedWorker(!0, "ls_upgrade"));
        else if (e instanceof r("ReStoreIndexedDbClosedEvent")) {
            var t = e.getError();
            n("cr:8915") != null && t instanceof(n("cr:8915") == null ? void 0 : n("cr:8915").ReStoreDbVersionChange) || t instanceof o("ReStoreDecryptionFailure").ReStoreDecryptionFailure || t instanceof o("ReStoreEARSetupFailure").ReStoreEARSetupFailure ? r("LSPlatformErrorChannel").emit(t) : t instanceof o("ReStoreUnexpectedlyClosed").ReStoreUnexpectedlyClosed && n("cr:10099") != null ? (n("cr:10099") == null || n("cr:10099").releaseIfExist(), r("LSPlatformErrorChannel").emit(t)) : t instanceof r("ReStoreIndexedDbFailToOpenEvent") && n("cr:10099") != null && (n("cr:10099") == null || n("cr:10099").releaseIfExist())
        }
    }
    var _ = (function() {
            var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                var e = o("MessengerLogHistory").getInstance("db_init");
                r("promiseDone")(o("MultipleTabsLogger").getMultipleTabsAnnotation().then(function(t) {
                    e.debug("Has multiple tabs: " + t), o("MultipleTabsLogger").addAnnotationToQPLEvent(r("qpl")._(25305590, "1127"))
                })), e.debug("====Creating DB===="), o("LSPlatformLsInitLog").addPoint("vaulting_setup_start"), n("cr:4489") != null && n("cr:665") != null && (c || (c = r("ExecutionEnvironment"))).isInBrowser && (e.debug("Vaulting setup started"), n("cr:665").setupMainWaLogger(), yield o("UserTimingUtils").asyncMeasure("Setup Vaulting Materials", n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    yield n("cr:4489").setupVaultMaterials()
                })), e.debug("Vaulting setup finished")), o("LSPlatformLsInitLog").addPoint("vaulting_setup_end"), e.debug("Connecting to DB");
                var t = yield n("cr:10200").createDB(p);
                return e.debug("Connection established"), yield t.runInTransaction((function() {
                    var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
                        var r = m == null ? [(u || (u = n("Promise"))).resolve(), (u || (u = n("Promise"))).resolve()] : [m.call(t), o("MAWDropCutoverThreadsTable").call(t)],
                            a = r[0],
                            i = r[1];
                        yield(u || (u = n("Promise"))).all([a, i]), o("LSPlatformLsInitLog").addPoint("success_maw_data_deletion"), e.debug("Seeding DB"), yield o("LSDefaultSyncGroups").seedDb(t, void 0), e.debug("DB seeded")
                    });
                    return function(e) {
                        return t.apply(this, arguments)
                    }
                })(), "readwrite", "ui", void 0, i.id + ":113"), e.debug("====DB created===="), t
            });
            return function() {
                return e.apply(this, arguments)
            }
        })(),
        f;

    function g() {
        return f == null && (f = (c || (c = r("ExecutionEnvironment"))).isInBrowser ? _() : new(u || (u = n("Promise")))(function() {})), f
    }
    l.get = g
}), 98)