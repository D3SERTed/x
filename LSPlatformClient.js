__d("LSPlatformClient", ["ExecutionEnvironment", "FBLogger", "LSDatabaseProviderType", "LSPlatformClientInit", "LSPlatformDeviceId", "LSPlatformLsInitLog", "MAWMIC", "MAWMICSchema", "Promise", "asyncToGeneratorRuntime", "cr:10018", "cr:7305", "emptyFunction", "err", "getErrorSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = r("emptyFunction").thatReturns((s || (s = n("Promise"))).resolve());

    function c(e, t, a) {
        var i, l = (function() {
            var l = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                var n = o("LSPlatformDeviceId").getDeviceIdForProviderType("ephemeral");
                i = yield o("LSPlatformClientInit").init(e, t, n, r("emptyFunction"), r("emptyFunction"), a)
            });
            return function() {
                return l.apply(this, arguments)
            }
        })();
        return {
            cleanup: function() {
                var e;
                (e = i) == null || e.cleanup()
            },
            db: e,
            start: l
        }
    }

    function d(e, t, n) {
        return m.apply(this, arguments)
    }

    function m() {
        return m = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t, a) {
            if (n("cr:10018") == null) throw r("FBLogger")("messenger_web").mustfixThrow("LSPlatformClientWithLock is null for PDB enabled");
            var i = yield n("cr:10018").make(e, t, a);
            return i.isTabWithoutClient() === !0 && (o("MAWMIC").addPoint("ls_init_end"), o("MAWMIC").addPoint(o("MAWMICSchema").POINTS.thread_mapping_end), o("MAWMIC").addBoolAnnotation("LsInitSkipped", !0), o("LSPlatformLsInitLog").addPoint("no_ls_sync"), o("LSPlatformLsInitLog").endSuccess()), {
                cleanup: r("emptyFunction"),
                db: e,
                start: u
            }
        }), m.apply(this, arguments)
    }

    function p(e, t) {
        return _.apply(this, arguments)
    }

    function _() {
        return _ = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a) {
            if (o("LSPlatformLsInitLog").addPoint("make_client"), (e || (e = r("ExecutionEnvironment"))).canUseDOM) {
                o("LSPlatformLsInitLog").addPoint("create_client_get_db");
                var i = yield t.getDb();
                if (o("LSPlatformLsInitLog").addPoint("create_client_start"), o("LSDatabaseProviderType").isProviderPersisted(i) && n("cr:10018") !== null) try {
                    return d(i, t, a)
                } catch (e) {
                    throw o("LSPlatformLsInitLog").addAnnotations({
                        string: {
                            client_for_pdb_error: r("getErrorSafe")(e).message
                        }
                    }), o("LSPlatformLsInitLog").fail("client_for_pdb_error"), e
                }
                return c(i, t, a)
            }
            if (o("LSPlatformLsInitLog").addPoint("make_client_ssr_mode"), n("cr:7305") == null) throw r("err")("LSCometSSRDatabase null, unexpected");
            return {
                cleanup: r("emptyFunction"),
                db: n("cr:7305"),
                start: u
            }
        }), _.apply(this, arguments)
    }
    l.make = p
}), 98)