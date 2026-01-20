__d("PolarisFeedActionLoadFeedPageExtras", ["CometRelay", "FBLogger", "PolarisFeedLogger", "PolarisFeedVariants", "PolarisInstajax", "PolarisQueryParams", "PolarisRelayEnvironment", "PolarisStoryAPIActions", "Promise", "QuickPerformanceLogger", "asyncToGeneratorRuntime", "getErrorSafe", "polarisGetXDTMaterialTray", "polarisLogAction", "qpl", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s;

    function u() {
        var e, t = o("PolarisQueryParams").parseQueryParams(),
            n = t.variant;
        return (e = r("PolarisFeedVariants").cast(String(n))) != null ? e : "home"
    }

    function c() {
        return (function() {
            var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
                t({
                    type: "FEED_PAGE_EXTRAS_LOADING"
                });
                var a = Date.now(),
                    i = u();
                r("polarisLogAction")("loadFeedPageExtrasAttempt"), (s || (s = r("QuickPerformanceLogger"))).markerPoint(r("qpl")._(27459585, "2172"), "stories_network_request");
                var l = new(e || (e = n("Promise")))((function() {
                    var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
                        try {
                            r("polarisLogAction")("fetchStoriesDataAttempt");
                            var n = yield o("PolarisStoryAPIActions").loadStoryTray(i);
                            r("polarisLogAction")("fetchStoriesDataSuccess"), e(n)
                        } catch (e) {
                            r("polarisLogAction")("fetchStoriesDataFailure"), o("PolarisFeedLogger").logStoriesLoadFailure(r("getErrorSafe")(e)), t(r("getErrorSafe")(e))
                        }
                    });
                    return function(t, n) {
                        return e.apply(this, arguments)
                    }
                })());
                try {
                    var c = yield l;
                    c != null && t(c), r("polarisLogAction")("loadFeedPageExtrasSuccess"), (s || (s = r("QuickPerformanceLogger"))).markerPoint(r("qpl")._(27459585, "2172"), "stories_network_response"), o("CometRelay").commitLocalUpdate(r("PolarisRelayEnvironment"), function(e) {
                        var t, n = r("polarisGetXDTMaterialTray")(e, i === "following");
                        n == null || (t = n.setValue(r("uuidv4")(), "tray_session_id")) == null || (t = t.setValue(Date.now(), "refresh_key")) == null || t.setValue(Date.now() - a, "refresh_latency")
                    })
                } catch (e) {
                    var d = r("getErrorSafe")(e);
                    r("polarisLogAction")("loadFeedPageExtrasFailure", {
                        errorMessage: d.name + " " + d.message
                    }), o("PolarisFeedLogger").logFeedPageExtrasLoadFailure(d), (s || (s = r("QuickPerformanceLogger"))).markerPoint(r("qpl")._(27459585, "2172"), "stories_network_response_failure"), t({
                        type: "FEED_PAGE_EXTRAS_FAILED"
                    }), d instanceof o("PolarisInstajax").AjaxError || r("FBLogger")("ig_web").catching(d).mustfix("unexpected")
                }
                e.resolve()
            });
            return function(e) {
                return t.apply(this, arguments)
            }
        })()
    }
    l.loadFeedPageExtras = c
}), 98)