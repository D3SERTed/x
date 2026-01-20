__d("LSPlatformArmadilloUtils", ["MAWMIC", "MAWMICSchema", "Promise", "cr:6998", "cr:7349", "promiseDone", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = r("requireDeferred")("MAWThreadConsistencyLogger").__setRef("LSPlatformArmadilloUtils"),
        c = (e = n("cr:6998")) != null ? e : n("cr:7349"),
        d = [];

    function m(e) {
        d.push(e)
    }

    function p() {
        if (c == null || c.completeSync(), u.load().then(function(e) {
                return e.startMAWThreadConsistencyLogger()
            }), d.length === 0) {
            c == null || c.maybeEndOccamadilloThreadMapping();
            return
        }
        r("promiseDone")((s || (s = n("Promise"))).allSettled(d.map(function(e) {
            return e()
        })), function() {
            return c == null ? void 0 : c.maybeEndOccamadilloThreadMapping()
        })
    }

    function _() {
        o("MAWMIC").addPoint("ls_init_end")
    }

    function f() {
        o("MAWMIC").addPoint("ls_init_start")
    }

    function g() {
        o("MAWMIC").addPoint("ls_sync_start")
    }

    function h() {
        o("MAWMIC").addPoint(o("MAWMICSchema").POINTS.ls_sync_end)
    }

    function y(e) {
        o("MAWMIC").fail("init_sync_failure", e)
    }
    l.executeOnThreadMappingEnd = m, l.occamadilloInitEnd = p, l.reportInitEnd = _, l.reportInitStart = f, l.reportSyncStart = g, l.reportSyncEnd = h, l.reportInitSyncFailure = y
}), 98)