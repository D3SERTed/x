__d("sdk.Time", ["Log", "sdk.Impressions", "sdk.Runtime", "sdk.URI", "sdk.feature"], function(u, d, n, r, o, a, i) {
    "use strict";
    var e = window.performance,
        t = e && "now" in e && "getEntriesByName" in e,
        l, s = {};

    function u() {
        function o(e, t) {
            var o = !1;
            try {
                e = new(n("sdk.URI"))(e.name);
                var a = e.getDomain();
                e = e.getPath(), o = a === t.getDomain() && c(e, "includes", !0, "/rsrc.php/")
            } catch (e) {
                r("Log").error("Malformed URL was passed to the URL constructor: Error %s occured", e.message)
            }
            return o
        }

        function a(t) {
            var r = e.getEntriesByType("resource").filter(function(e) {
                    return o(e, new(n("sdk.URI"))(t))
                }),
                a = r.length >= 1;
            return a || (r = e.getEntriesByType("resource").filter(function(e) {
                return c(e.name, "startsWith", !0, t)
            })), r
        }
        if (t) {
            var i = n("sdk.Runtime").getSDKUrl(),
                u = null;
            if (a = a(i), a.length > 1)
                if (a > 2) a = null;
                else {
                    var d = c(a, "findIndex", !0, function(e) {
                        return c(e.name, "startsWith", !0, i + "?hash=")
                    });
                    d ? (u = a.splice(d)[0], a = a[0]) : a = null
                }
            else a.length === 1 ? (d = document.getElementById("facebook-jssdk-iframe"), d && d instanceof HTMLIFrameElement && (u = d.contentWindow.performance.getEntriesByType("resource").find(function(e) {
                return c(e.name, "startsWith", !0, i)
            })), a = a[0]) : a = null;
            a && (s.fetchTime = Math.round(a.duration), u && (s.fetchTime += Math.round(u.duration)), "transferSize" in a && (s.transferSize = a.transferSize, u && (s.transferSize += u.transferSize)), r("Log").debug("sdkperf: it took %s ms and %s bytes to load %s", s.fetchTime, s.transferSize, i), l = a.startTime, s.ns = n("sdk.Runtime").getSDKNS(), l && window.setTimeout(function() {
                var e = n("sdk.feature")("log_perf", !1),
                    t = n("sdk.Runtime").getSDKAB();
                t && (s.ab = t, e = !0), e && r("sdk.Impressions").log(116, s)
            }, 1e4))
        }
    }

    function d(n) {
        !t || !l || (s[n] = Math.round(e.now() - l), r("Log").debug("sdkperf: %s logged after %s ms", n, s[n]))
    }
    i.recordBootload = u, i.log = d
}, 98)