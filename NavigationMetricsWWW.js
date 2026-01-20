__d("NavigationMetricsWWW", ["Arbiter", "BigPipeInstance", "NavigationMetricsCore", "PageEvents", "performance"], (function(t, n, r, o, a, i, l) {
    var e, s = "0";
    r("NavigationMetricsCore").getFullPageLoadLid = function() {
        return s
    }, r("NavigationMetricsCore").siteInit(function(t) {
        var n = new t,
            a = !0;
        r("Arbiter").subscribe(o("BigPipeInstance").Events.init, function(e, i) {
            var l = a ? n : new t;
            a && (s = i.lid), a = !1, l.setServerLID(i.lid);
            var u = i.arbiter;
            u.subscribe(o("BigPipeInstance").Events.tti, function(e, t) {
                var n = t.ts;
                l.setTTI(n)
            }), u.subscribe(r("PageEvents").AJAXPIPE_SEND, function(e, t) {
                var n = t.ts;
                l.setRequestStart(n)
            }), u.subscribe(r("PageEvents").AJAXPIPE_ONLOAD, function(e, t) {
                var n = t.ts;
                l.setE2E(n).doneNavigation()
            }), u.subscribe(o("BigPipeInstance").Events.displayed, function(e, t) {
                var n = t.ts;
                l.setDisplayDone(n)
            }), u.subscribe(o("BigPipeInstance").Events.loaded, function(e, t) {
                var n = t.ts;
                l.setAllPageletsLoaded(n)
            })
        }), r("Arbiter").subscribe(r("PageEvents").BIGPIPE_ONLOAD, function(t, o) {
            var i = o.ts;
            a = !1, n.setRequestStart((e || (e = r("performance"))).timing && (e || (e = r("performance"))).timing.navigationStart).setE2E(i).doneNavigation()
        })
    }), l.default = r("NavigationMetricsCore")
}), 98)