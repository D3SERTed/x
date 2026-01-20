__d("LSPlatformClientInstances", ["ExecutionEnvironment", "FBLogger", "LSLocalize", "LSPlatformArmadilloUtils", "LSPlatformClientSingleton", "LSPlatformEvaluateInitSyncEagerly", "LSPlatformLsInitLog", "LSSuspense", "MAWLoggerUtils", "MAWMIC", "MessengerLogHistory", "PromiseAnnotate", "asyncToGeneratorRuntime", "getErrorSafe", "maybeSetupMAWMainThreadLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    n("LSLocalize"), o("MAWLoggerUtils").initMessengerWebLogging();
    var c = o("MessengerLogHistory").getInstance("client_init"),
        d = (u || (u = r("LSSuspense"))).makeCollection(),
        m = !1;

    function p(t, a, i) {
        o("MAWMIC").startMAWMICFlow(), m || (c.debug("[Occamadillo] Beginning hardcoded init sync"), m = !0, o("maybeSetupMAWMainThreadLogger").maybeSetupMAWMainThreadLogger()), o("LSPlatformArmadilloUtils").reportInitStart();
        var l = function(t) {
            var e = r("getErrorSafe")(t);
            throw c.debug("Initializing LSPlatformClient failed"), o("LSPlatformLsInitLog").fail("client_setup_failure", e), o("MAWMIC").fail("client_setup_failure", e), r("FBLogger")("messenger_web").catching(e).warn("[LS] LSPlatformClient initialization failure"), e
        };
        return (u || (u = r("LSSuspense"))).getFromCollection(d, t, function() {
            return (e || (e = o("PromiseAnnotate"))).setDisplayName(n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                o("LSPlatformLsInitLog").addAnnotations({
                    bool: {
                        canUseDOM: (s || (s = r("ExecutionEnvironment"))).canUseDOM,
                        fromReact: i == null ? void 0 : i.fromReact
                    },
                    string: {
                        configAppId: t.appId,
                        configPlatformName: t.platformName
                    }
                }), c.debug("Messenger loading UI suspending");
                try {
                    var e = yield o("LSPlatformEvaluateInitSyncEagerly").maybeEvaluateInitSyncEagerly(t);
                    if (!(s || (s = r("ExecutionEnvironment"))).isInBrowser) return yield t.getDb();
                    var n = a(t, {
                        didEvaluateInitSyncEagerly: e
                    }).then(function(e) {
                        return o("LSPlatformLsInitLog").addPoint("start_client"), e.start().then(function() {
                            return c.debug("Initializing LSPlatformClient success"), o("LSPlatformClientSingleton").saveInstance(e), o("LSPlatformArmadilloUtils").reportInitEnd(), e.db
                        })
                    });
                    return yield n
                } catch (e) {
                    l(e)
                } finally {
                    c.debug("Messenger loading UI unsuspending")
                }
            })(), "InitLSPlatformClient")
        })
    }
    var _ = {
        getOrInit: p
    };
    l.default = _
}), 98)